const express = require('express');
const { sendRequest, getMyRequests, updateRequest } = require('../controllers/connectionController');
const authMiddleware = require('../middleware/authMiddleware');
const { validate, connectionSchema } = require('../utils/validator');

const router = express.Router();

router.post('/', authMiddleware, validate(connectionSchema), sendRequest);
router.get('/my-requests', authMiddleware, getMyRequests);
router.put('/:id/status', authMiddleware, updateRequest);

module.exports = router;