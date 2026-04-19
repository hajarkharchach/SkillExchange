const express = require('express');
const { getAllUsers, getUserById, addSkill, searchBySkill, updateMe } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const { validate, skillSchema } = require('../utils/validator');

const router = express.Router();

router.get('/', getAllUsers);
router.get('/search', searchBySkill);
router.get('/:id', getUserById);
router.post('/skills', authMiddleware, validate(skillSchema), addSkill);
router.put('/me', authMiddleware, updateMe);

module.exports = router;