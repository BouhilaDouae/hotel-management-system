const express = require('express')

const router = express.Router()

const FactureRepository =
require('../../infrastructure/repositories/factureRepository')

// ==========================
// GET ALL FACTURES
// ==========================

router.get('/', async (req, res) => {

    try {

        const factures =
        await FactureRepository.getAllFactures()

        res.json(factures)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})
// ==========================
// GET FACTURES BY CLIENT CIN
// ==========================

router.get('/client/:cin', async (req, res) => {

    try {

        const factures =
        await FactureRepository.getFacturesByCin(
            req.params.cin
        )

        res.json(factures)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})
// ==========================
// GET FACTURE DETAILS
// ==========================

router.get('/:id', async (req, res) => {

    try {

        const facture =
        await FactureRepository.getFactureById(

            req.params.id

        )

        res.json(facture)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

module.exports = router