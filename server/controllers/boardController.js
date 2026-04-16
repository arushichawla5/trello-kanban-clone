const db = require("../db");

// CREATE BOARD
exports.createBoard = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name)
      return res.status(400).json({ message: "Board name is required" });

    const result = await db.query(
      "INSERT INTO boards(name) VALUES($1) RETURNING *",
      [name]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET BOARD (NESTED)
exports.getBoard = async (req, res) => {
  try {
    const { id } = req.params;

    const boardRes = await db.query(
      "SELECT * FROM boards WHERE id=$1",
      [id]
    );

    if (!boardRes.rows.length) {
      return res.status(404).json({ message: "Board not found" });
    }

    const columnsRes = await db.query(
      "SELECT * FROM columns WHERE board_id=$1 ORDER BY position",
      [id]
    );

    const columns = [];

    for (const col of columnsRes.rows) {

      const tasksRes = await db.query(
        "SELECT * FROM tasks WHERE column_id=$1 ORDER BY position",
        [col.id]
      );

      const tasks = [];

      for (const task of tasksRes.rows) {

        const subRes = await db.query(
          "SELECT * FROM subtasks WHERE task_id=$1",
          [task.id]
        );

        tasks.push({
          ...task,
          subtasks: subRes.rows
        });
      }

      columns.push({
        ...col,
        tasks
      });
    }

    return res.status(200).json({
      ...boardRes.rows[0],
      columns
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// DELETE BOARD
exports.deleteBoard = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      "DELETE FROM boards WHERE id=$1 RETURNING *",
      [id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Board not found" });

    return res.status(200).json({ message: "Board deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getAllBoard = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM boards ORDER BY id");

    return res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};