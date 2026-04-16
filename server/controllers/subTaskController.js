exports.createSubtask = async (req, res) => {
  try {
    const { task_id, title } = req.body;

    const result = await db.query(
      `INSERT INTO subtasks(task_id, title, done)
       VALUES($1,$2,false) RETURNING *`,
      [task_id, title]
    );

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.toggleSubtask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      `UPDATE subtasks 
       SET done = NOT done 
       WHERE id=$1 
       RETURNING *`,
      [id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Subtask not found" });

    return res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.deleteSubtask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      "DELETE FROM subtasks WHERE id=$1 RETURNING *",
      [id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Subtask not found" });

    return res.status(200).json({ message: "Subtask deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};