const express = require("express");
const router = express.Router();

const db = require("../../infrastructure/database/db");
const ReceptionRepository = require("../../infrastructure/repositories/receptionRepository");
const ReceptionLogin = require("../../application/usecases/receptionLogin");

// init
const repo = new ReceptionRepository(db);
const loginUseCase = new ReceptionLogin(repo);

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await loginUseCase.execute(email, password);

        res.json({
            token: "fake-reception-token",
            user
        });

    } catch (error) {

        res.status(401).json({
            message: error.message
        });

    }

});

module.exports = router;