const db = require("../db");

// CREATE COLUMN
exports.createColumn = async (req, res) => {
  try {
    const { board_id, name, position } = req.body;

    if (!board_id || !name)
      return res.status(400).json({ message: "Missing required fields" });

    const result = await db.query(
      `INSERT INTO columns(board_id, name, position)
       VALUES($1,$2,$3) RETURNING *`,
      [board_id, name, position ?? 0]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// UPDATE COLUMN NAME (SYNC TASK STATUS)
exports.updateColumn = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name)
      return res.status(400).json({ message: "Name is required" });

    const column = await db.query(
      "UPDATE columns SET name=$1 WHERE id=$2 RETURNING *",
      [name, id]
    );

    if (!column.rows.length)
      return res.status(404).json({ message: "Column not found" });

    // sync tasks
    await db.query(
      "UPDATE tasks SET status=$1 WHERE column_id=$2",
      [name, id]
    );

    return res.status(200).json(column.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// DELETE COLUMN
exports.deleteColumn = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      "DELETE FROM columns WHERE id=$1 RETURNING *",
      [id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Column not found" });

    return res.status(200).json({ message: "Column deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};