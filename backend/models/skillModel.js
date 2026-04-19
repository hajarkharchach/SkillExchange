const { db } = require('../config/db');

const addSkill = async (userId, skillName, type) => {
  const [result] = await db.query(
    'INSERT INTO skills (user_id, skill_name, type) VALUES (?, ?, ?)',
    [userId, skillName.toLowerCase(), type]
  );
  return result.insertId;
};

const getSkillsByUser = async (userId) => {
  const [rows] = await db.query(
    'SELECT skill_name, type FROM skills WHERE user_id = ?',
    [userId]
  );
  return rows;
};

const getUsersBySkill = async (skillName, type) => {
  const [rows] = await db.query(
    `SELECT u.id, u.name, u.email, u.bio, u.location, s.skill_name, s.type
     FROM users u 
     INNER JOIN skills s ON u.id = s.user_id 
     WHERE s.skill_name LIKE ? AND s.type = ?`,
    [`%${skillName.toLowerCase()}%`, type]
  );
  return rows;
};

module.exports = { addSkill, getSkillsByUser, getUsersBySkill };