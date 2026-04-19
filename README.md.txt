# SkillExchange - Plateforme d'échange de compétences

## Description
SkillExchange est une plateforme qui permet aux utilisateurs d'échanger leurs compétences gratuitement.  
Chaque utilisateur peut :
- S'inscrire et se connecter
- Ajouter des compétences (j'enseigne / j'apprends)
- Rechercher des utilisateurs par compétence
- Envoyer et accepter des demandes d'échange
- Donner des avis (notes et commentaires)

## Technologies utilisées
- **Backend** : Node.js, Express.js, JWT, bcryptjs, MySQL
- **Frontend** : HTML, CSS, JavaScript
- **Sécurité** : Helmet, XSS-clean, validation Joi

## Structure du projet
SkillExchange/
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── utils/
│ └── database/
└── frontend/
├── index.html
├── dashboard.html
├── users.html
├── requests.html
├── profile.html
└── style.css

text

## Installation

### Backend
```bash
cd backend
npm install
npm run dev
Frontend
bash
cd frontend
python -m http.server 5500
Configuration (.env)
env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=skillswap
JWT_SECRET=votre_secret
JWT_EXPIRE=7d
API Endpoints
Méthode	Endpoint	Description
POST	/api/auth/register	Inscription
POST	/api/auth/login	Connexion
GET	/api/auth/me	Mon profil
GET	/api/users	Liste utilisateurs
GET	/api/users/:id	Détail utilisateur
POST	/api/users/skills	Ajouter compétence
GET	/api/users/search?skill=node	Recherche
POST	/api/connections	Envoyer demande
GET	/api/connections/my-requests	Mes demandes
PUT	/api/connections/:id/status	Accepter/Refuser
POST	/api/reviews	Ajouter avis
GET	/api/reviews/user/:id	Voir avis
Auteur
Hajar Kharchach