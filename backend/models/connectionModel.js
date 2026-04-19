const { db } = require("../config/db");

const createConnection = async (data) => {
  const { fromUserId, toUserId, skillOffered, skillRequested, message } = data;
  const [result] = await db.query(
    `INSERT INTO connections (from_user_id, to_user_id, skill_offered, skill_requested, message, status) 
     VALUES (?, ?, ?, ?, ?, 'pending')`,
    [
      fromUserId,
      toUserId,
      skillOffered || null,
      skillRequested || null,
      message || null,
    ],
  );
  return result.insertId;
};

const checkExistingConnection = async (userId1, userId2) => {
  const [rows] = await db.query(
    `SELECT * FROM connections 
     WHERE (from_user_id = ? AND to_user_id = ?) 
     OR (from_user_id = ? AND to_user_id = ?)`,
    [userId1, userId2, userId2, userId1],
  );
  return rows[0];
};

const getConnectionsByUser = async (userId, type = "all") => {
  let query = "";
  let params = [userId];

  if (type === "sent") {
    query = `SELECT c.*, u.name as user_name, u.email as user_email 
             FROM connections c 
             INNER JOIN users u ON c.to_user_id = u.id 
             WHERE c.from_user_id = ?`;
  } else if (type === "received") {
    query = `SELECT c.*, u.name as user_name, u.email as user_email 
             FROM connections c 
             INNER JOIN users u ON c.from_user_id = u.id 
             WHERE c.to_user_id = ? AND c.status = 'pending'`;
  } else if (type === "received-all") {
    query = `SELECT c.*, u.name as user_name, u.email as user_email 
             FROM connections c 
             INNER JOIN users u ON c.from_user_id = u.id 
             WHERE c.to_user_id = ?`;
  } else {
    query = `SELECT c.*, 
             (SELECT name FROM users WHERE id = c.from_user_id) as from_user_name,
             (SELECT name FROM users WHERE id = c.to_user_id) as to_user_name
             FROM connections c 
             WHERE c.from_user_id = ? OR c.to_user_id = ?`;
    params = [userId, userId];
  }

  const [rows] = await db.query(query, params);
  return rows;
};

const updateConnectionStatus = async (connectionId, toUserId, status) => {
  try {
    console.log("=== updateConnectionStatus ===");
    console.log("connectionId:", connectionId);
    console.log("toUserId:", toUserId);
    console.log("status:", status);

    const [result] = await db.query(
      "UPDATE connections SET status = ? WHERE id = ? AND to_user_id = ?",
      [status, connectionId, toUserId],
    );

    console.log("Résultat MySQL:", result);
    return result.affectedRows;
  } catch (error) {
    console.error("❌ ERREUR MySQL:", error);
    throw error;
  }
};

module.exports = {
  createConnection,
  checkExistingConnection,
  getConnectionsByUser,
  updateConnectionStatus,
};
