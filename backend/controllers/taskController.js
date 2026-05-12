const { pool } = require("../config/db");

function parseId(value) {
  const n = Number(value);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
}

// ================= ADD TASK =================
async function addTask(req, res) {
  try {
    const userId = req.user?.id;
    const { title, status } = req.body || {};

    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "title is required" });
    }

    const taskStatus = status || "pending";

    if (!["pending", "completed"].includes(taskStatus)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const [result] = await pool.execute(
      "INSERT INTO tasks (user_id, title, status) VALUES (?, ?, ?)",
      [userId, title.trim(), taskStatus]
    );

    return res.status(201).json({
      message: "Task created",
      task: {
        id: result.insertId,
        user_id: userId,
        title: title.trim(),
        status: taskStatus,
      },
    });
  } catch (err) {
    console.error("Add task error:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

// ================= GET TASKS =================
async function getTasks(req, res) {
  try {
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const [rows] = await pool.execute(
      "SELECT id, user_id, title, status, created_at FROM tasks WHERE user_id = ? ORDER BY id DESC",
      [userId]
    );

    return res.json({ tasks: rows });
  } catch (err) {
    console.error("Get tasks error:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

// ================= UPDATE TASK (FIXED) =================
async function updateTask(req, res) {
  try {
    const userId = req.user?.id;
    const taskId = parseId(req.params.id);

    const { title, status, done } = req.body || {};

    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    if (!taskId) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const updates = [];
    const params = [];

    // TITLE
    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ message: "title cannot be empty" });
      }

      updates.push("title = ?");
      params.push(title.trim());
    }

    // STATUS / DONE (FIXED)
    let finalStatus;

    if (done !== undefined) {
      finalStatus =
        done === true || done === "true" ? "completed" : "pending";
    } else if (status !== undefined) {
      if (!["pending", "completed"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      finalStatus = status;
    }

    if (finalStatus !== undefined) {
      updates.push("status = ?");
      params.push(finalStatus);
    }

    if (updates.length === 0) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    params.push(userId, taskId);

    const [result] = await pool.execute(
      `UPDATE tasks SET ${updates.join(", ")} WHERE user_id = ? AND id = ?`,
      params
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Task not found" });
    }

    const [rows] = await pool.execute(
      "SELECT id, user_id, title, status, created_at FROM tasks WHERE user_id = ? AND id = ? LIMIT 1",
      [userId, taskId]
    );

    return res.json({
      message: "Task updated",
      task: rows[0],
    });
  } catch (err) {
    console.error("Update task error:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

// ================= DELETE TASK =================
async function deleteTask(req, res) {
  try {
    const userId = req.user?.id;
    const taskId = parseId(req.params.id);

    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    if (!taskId) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const [result] = await pool.execute(
      "DELETE FROM tasks WHERE user_id = ? AND id = ?",
      [userId, taskId]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Delete task error:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  addTask,
  getTasks,
  updateTask,
  deleteTask,
};