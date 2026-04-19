const { db } = require('./db');

// Garder la connexion active
const keepAlive = async () => {
  try {
    await db.query('SELECT 1');
    console.log('💓 MySQL keep-alive exécuté');
  } catch (error) {
    console.error('❌ Keep-alive échoué:', error.message);
  }
};

// Exécuter keep-alive toutes les 5 minutes
setInterval(keepAlive, 5 * 60 * 1000);

module.exports = keepAlive;