const db = require("../db");

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { column_id, title, description, position } = req.body;

    if (!column_id || !title)
      return res.status(400).json({ message: "Missing required fields" });

    const column = await db.query(
      "SELECT name FROM columns WHERE id=$1",
      [column_id]
    );

    if (!column.rows.length)
      return res.status(404).json({ message: "Column not found" });

    const status = column.rows[0].name;

    const result = await db.query(
      `INSERT INTO tasks(column_id, title, description, status, position)
       VALUES($1,$2,$3,$4,$5) RETURNING *`,
      [column_id, title, description || "", status, position ?? 0]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// MOVE TASK (DRAG & DROP)
exports.moveTask = async (req, res) => {
  const client = await db.connect();

  try {
    const { id } = req.params;
    const { column_id, position } = req.body;

    if (position < 0)
      return res.status(400).json({ message: "Invalid position" });

    await client.query("BEGIN");

    const taskRes = await client.query(
      "SELECT * FROM tasks WHERE id=$1",
      [id]
    );

    if (!taskRes.rows.length) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Task not found" });
    }

    const task = taskRes.rows[0];

    const columnRes = await client.query(
      "SELECT name FROM columns WHERE id=$1",
      [column_id]
    );

    if (!columnRes.rows.length) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Column not found" });
    }

    const newStatus = columnRes.rows[0].name;

    if (task.column_id === column_id) {
      // reorder same column
      await client.query(
        `UPDATE tasks
         SET position = position + 1
         WHERE column_id=$1 AND position >= $2 AND id != $3`,
        [column_id, position, id]
      );
    } else {
      // fix old column
      await client.query(
        `UPDATE tasks
         SET position = position - 1
         WHERE column_id=$1 AND position > $2`,
        [task.column_id, task.position]
      );

      // shift new column
      await client.query(
        `UPDATE tasks
         SET position = position + 1
         WHERE column_id=$1 AND position >= $2`,
        [column_id, position]
      );
    }

    const updated = await client.query(
      `UPDATE tasks
       SET column_id=$1, status=$2, position=$3
       WHERE id=$4 RETURNING *`,
      [column_id, newStatus, position, id]
    );

    await client.query("COMMIT");

    return res.status(200).json(updated.rows[0]);

  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  } finally {
    client.release();
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      "DELETE FROM tasks WHERE id=$1 RETURNING *",
      [id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Task not found" });

    return res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};