const connectionModel = require('../models/connectionModel');
const userModel = require('../models/userModel');

const sendRequest = async (req, res) => {
  try {
    console.log("=== sendRequest ===");
    console.log("Body reçu:", req.body);
    console.log("User ID:", req.userId);
    
    const { toUserId, skillOffered, skillRequested, message } = req.body;
    const fromUserId = req.userId;

    if (fromUserId === toUserId) {
      return res.status(400).json({ message: 'Vous ne pouvez pas vous envoyer une demande à vous-même' });
    }

    const toUser = await userModel.findUserById(toUserId);
    if (!toUser) {
      return res.status(404).json({ message: 'Utilisateur destinataire non trouvé' });
    }

    const existing = await connectionModel.checkExistingConnection(fromUserId, toUserId);
    if (existing) {
      return res.status(400).json({ message: 'Une demande existe déjà entre vous et cet utilisateur' });
    }

    await connectionModel.createConnection({ fromUserId, toUserId, skillOffered, skillRequested, message });
    res.status(201).json({ message: 'Demande envoyée avec succès' });
  } catch (error) {
    console.error("❌ ERREUR dans sendRequest:", error);
    console.error("Message:", error.message);
    res.status(500).json({ message: 'Erreur serveur', details: error.message });
  }
};

const getMyRequests = async (req, res) => {
  try {
    console.log("=== getMyRequests ===");
    console.log("User ID:", req.userId);
    
    const sent = await connectionModel.getConnectionsByUser(req.userId, 'sent');
    const received = await connectionModel.getConnectionsByUser(req.userId, 'received-all');
    
    console.log("Sent:", sent.length);
    console.log("Received:", received.length);
    
    res.json({ sent, received });
  } catch (error) {
    console.error("❌ ERREUR dans getMyRequests:", error);
    res.status(500).json({ message: 'Erreur serveur', details: error.message });
  }
};

const updateRequest = async (req, res) => {
  try {
    console.log("=== updateRequest ===");
    console.log("ID reçu (params):", req.params.id);
    console.log("Body reçu:", req.body);
    console.log("User ID (connecté):", req.userId);
    
    const { id } = req.params;
    const { status } = req.body;

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Statut invalide. Utilisez "accepted" ou "rejected"' });
    }

    const result = await connectionModel.updateConnectionStatus(id, req.userId, status);
    
    console.log("Résultat de updateConnectionStatus:", result);

    if (result === 0) {
      return res.status(404).json({ message: 'Demande non trouvée ou vous n\'êtes pas le destinataire' });
    }

    res.json({ message: `Demande ${status === 'accepted' ? 'acceptée' : 'refusée'} avec succès` });
  } catch (error) {
    console.error("❌ ERREUR dans updateRequest:", error);
    console.error("Message complet:", error.message);
    console.error("Stack:", error.stack);
    res.status(500).json({ message: 'Erreur serveur', details: error.message });
  }
};

module.exports = { sendRequest, getMyRequests, updateRequest };