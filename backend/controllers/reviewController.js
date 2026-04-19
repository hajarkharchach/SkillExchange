const { db } = require('../config/db');
const reviewModel = require('../models/reviewModel');
const connectionModel = require('../models/connectionModel');

const addReview = async (req, res) => {
  try {
    const { revieweeId, rating, comment } = req.body;
    const reviewerId = req.userId;

    if (reviewerId === revieweeId) {
      return res.status(400).json({ message: 'Vous ne pouvez pas vous noter vous-même' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'La note doit être entre 1 et 5' });
    }

    const cleanComment = comment && comment.trim() !== '' ? comment.trim() : null;

    const connection = await connectionModel.checkExistingConnection(reviewerId, revieweeId);
    if (!connection || connection.status !== 'accepted') {
      return res.status(400).json({ 
        message: 'Vous ne pouvez noter qu\'un utilisateur avec qui vous avez eu un échange accepté' 
      });
    }

    const alreadyReviewed = await reviewModel.hasUserReviewed(reviewerId, revieweeId);
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Vous avez déjà noté cet utilisateur' });
    }

    await reviewModel.createReview(reviewerId, revieweeId, rating, cleanComment);
    
    res.status(201).json({ 
      success: true,
      message: 'Avis ajouté avec succès' 
    });
  } catch (error) {
    console.error('❌ Erreur dans addReview:', error);
    res.status(500).json({ 
      message: 'Erreur serveur', 
      error: error.message 
    });
  }
};

const getUserReviews = async (req, res) => {
  try {
    const userId = req.params.id;
    
    const userModel = require('../models/userModel');
    const user = await userModel.findUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    
    const reviews = await reviewModel.getReviewsByUser(userId);
    const rating = await reviewModel.getAverageRating(userId);
    
    res.json({ 
      reviews, 
      averageRating: parseFloat(rating.average).toFixed(1),
      totalReviews: rating.count
    });
  } catch (error) {
    console.error('❌ Erreur dans getUserReviews:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;
    const userId = req.userId;

    // Vérifier que l'avis existe
    const [review] = await db.query(
      'SELECT * FROM reviews WHERE id = ?',
      [id]
    );

    if (!review || review.length === 0) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }

    // Vérifier que l'utilisateur est le propriétaire
    if (review[0].reviewer_id !== userId) {
      return res.status(403).json({ message: 'Vous ne pouvez modifier que vos propres avis' });
    }

    // Vérifier la note
    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({ message: 'La note doit être entre 1 et 5' });
    }

    const cleanComment = comment && comment.trim() !== '' ? comment.trim() : null;
    
    await db.query(
      'UPDATE reviews SET rating = ?, comment = ? WHERE id = ?',
      [rating || review[0].rating, cleanComment || review[0].comment, id]
    );

    res.json({ message: 'Avis modifié avec succès' });
  } catch (error) {
    console.error('Erreur updateReview:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    // Vérifier que l'avis existe
    const [review] = await db.query(
      'SELECT * FROM reviews WHERE id = ?',
      [id]
    );

    if (!review || review.length === 0) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }

    // Vérifier que l'utilisateur est le propriétaire
    if (review[0].reviewer_id !== userId) {
      return res.status(403).json({ message: 'Vous ne pouvez supprimer que vos propres avis' });
    }

    await db.query('DELETE FROM reviews WHERE id = ?', [id]);

    res.json({ message: 'Avis supprimé avec succès' });
  } catch (error) {
    console.error('Erreur deleteReview:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { addReview, getUserReviews, updateReview, deleteReview };