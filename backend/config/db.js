const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

// Gérer les erreurs de connexion
pool.on('error', (err) => {
  console.error(' Erreur pool MySQL:', err);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.error('Connexion MySQL perdue. Redémarre XAMPP/WAMP.');
  }
});

const db = pool.promise();

const testConnection = async () => {
  try {
    const [result] = await db.query('SELECT 1');
    console.log('MySQL connecté avec succès');
    return true;
  } catch (error) {
    console.error('Erreur de connexion MySQL:', error.message);
    console.error('👉 Vérifie que XAMPP/WAMP est démarré');
    return false;
  }
};

module.exports = { db, testConnection };