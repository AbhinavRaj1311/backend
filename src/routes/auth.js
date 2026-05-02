const express = require('express');
const { signup, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Helpful method guards (avoid confusing 404s when clients accidentally GET these endpoints)
router.all('/signup', (req, res, next) => {
	if (req.method === 'POST') return next();
	return res.status(405).json({ message: 'Method Not Allowed', allowed: ['POST'] });
});

router.all('/login', (req, res, next) => {
	if (req.method === 'POST') return next();
	return res.status(405).json({ message: 'Method Not Allowed', allowed: ['POST'] });
});

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', protect, getMe);

module.exports = router;
