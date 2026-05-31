const express = require('express');

const router = express.Router();

const DashboardRepository =
require('../../infrastructure/repositories/dashboardRepository');

// ==========================
// GET DASHBOARD STATS
// ==========================

router.get('/stats', async (req, res) => {

    try {

        const stats =
        await DashboardRepository.getDashboardStats();

        res.status(200).json(stats);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

});

module.exports = router;