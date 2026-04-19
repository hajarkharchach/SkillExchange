const { db } = require('../config/db');
const userModel = require('../models/userModel');
const skillModel = require('../models/skillModel');

const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.getAllUsers();

    const usersWithSkills = await Promise.all(users.map(async (user) => {
      const skills = await skillModel.getSkillsByUser(user.id);
      const teachSkills = skills.filter(s => s.type === 'teach').map(s => s.skill_name);
      const learnSkills = skills.filter(s => s.type === 'learn').map(s => s.skill_name);
      return { ...user, teachSkills, learnSkills };
    }));

    res.json({
      count: usersWithSkills.length,
      users: usersWithSkills
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userModel.findUserById(id);

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const skills = await skillModel.getSkillsByUser(id);
    const teachSkills = skills.filter(s => s.type === 'teach').map(s => s.skill_name);
    const learnSkills = skills.filter(s => s.type === 'learn').map(s => s.skill_name);

    res.json({ ...user, teachSkills, learnSkills });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const addSkill = async (req, res) => {
  try {
    const { skillName, type } = req.body;
    const userId = req.userId;

    await skillModel.addSkill(userId, skillName, type);
    res.status(201).json({ message: 'Compétence ajoutée avec succès' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Cette compétence existe déjà' });
    }
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const searchBySkill = async (req, res) => {
  try {
    const { skill, type = 'teach' } = req.query;

    if (!skill) {
      return res.status(400).json({ message: 'Le paramètre "skill" est requis' });
    }

    const users = await skillModel.getUsersBySkill(skill, type);
    res.json({
      count: users.length,
      skill: skill,
      type: type,
      users
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
const updateMe = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, bio, location } = req.body;
    
    // Validation simple
    if (!name || name.trim() === '') {
      return res.status(400).json({ message: 'Le nom est requis' });
    }
    
    // Mettre à jour l'utilisateur
    const [result] = await db.query(
      'UPDATE users SET name = ?, bio = ?, location = ? WHERE id = ?',
      [name, bio || null, location || null, userId]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    
    // Récupérer l'utilisateur mis à jour
    const [rows] = await db.query(
      'SELECT id, name, email, bio, location, created_at FROM users WHERE id = ?',
      [userId]
    );
    
    res.json({ 
      message: 'Profil mis à jour avec succès',
      user: rows[0]
    });
  } catch (error) {
    console.error('Erreur updateMe:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { getAllUsers, getUserById, addSkill, searchBySkill, updateMe };