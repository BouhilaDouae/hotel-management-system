const express = require('express');

const router = express.Router();

const loginAdmin = require('../../application/usecases/adminLogin');

const verifyToken = require('../../infrastructure/middleware/authMiddleware');

router.post('/login', async (req, res) => {

    try {

        const { email, password } = req.body;

        const result = await loginAdmin(email, password);

        res.status(200).json(result);

    } catch (error) {

        res.status(401).json({
            message: error.message
        });
    }
});

router.get('/dashboard', verifyToken, (req, res) => {

    res.json({
        message: 'Bienvenue Admin',
        user: req.user
    });
});

module.exports = router;