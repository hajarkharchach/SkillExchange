const { db } = require("../config/db");

const createReview = async (reviewerId, revieweeId, rating, comment) => {
  const [result] = await db.query(
    "INSERT INTO reviews (reviewer_id, reviewee_id, rating, comment) VALUES (?, ?, ?, ?)",
    [reviewerId, revieweeId, rating, comment],
  );
  return result.insertId;
};

const getReviewsByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT r.*, u.name as reviewer_name 
     FROM reviews r 
     JOIN users u ON r.reviewer_id = u.id 
     WHERE r.reviewee_id = ?`,
    [userId],
  );
  return rows;
};

const getAverageRating = async (userId) => {
  const [rows] = await db.query(
    "SELECT AVG(rating) as average, COUNT(*) as count FROM reviews WHERE reviewee_id = ?",
    [userId],
  );
  return {
    average: rows[0].average || 0,
    count: rows[0].count || 0
  };
};
      
const hasUserReviewed = async (reviewerId, revieweeId) => {
  const [rows] = await db.query(
    "SELECT * FROM reviews WHERE reviewer_id = ? AND reviewee_id = ?",
    [reviewerId, revieweeId],
  );
  return rows.length > 0;
};

module.exports = { createReview, getReviewsByUser, getAverageRating , hasUserReviewed };
