const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const xssClean = require('xss-clean');
require('dotenv').config();

const { testConnection } = require('./config/db');
const keepAlive = require('./config/keepAlive');
const loggerMiddleware = require('./middleware/loggerMiddleware');

// Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const connectionRoutes = require('./routes/connectionRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();

// Middlewares globaux
app.use(helmet());
app.use(xssClean());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/connections', connectionRoutes);
app.use('/api/reviews', reviewRoutes);


// Route de test
app.get('/', (req, res) => {
  res.json({
    message: '🚀 SkillSwap API est en ligne !',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      connections: '/api/connections'
    }
  });
});

// Gestion des erreurs 404
app.use('*', (req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} non trouvée` });
});

// Gestion des erreurs globale
app.use((err, req, res, next) => {
  console.error('❌ Erreur:', err.stack);
  res.status(500).json({
    message: 'Erreur interne du serveur',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  const isConnected = await testConnection();
  if (!isConnected) {
    console.error('Impossible de démarrer: connexion DB échouée');
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Serveur actif sur http://localhost:${PORT}`);
  });
};

startServer();