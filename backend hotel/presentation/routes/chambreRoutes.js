const express = require('express');

const router = express.Router();


// =========================
// IMPORT USECASES
// =========================

const addChambre = require('../../application/usecases/addChambre');

const getChambres = require('../../application/usecases/getChambres');

const deleteChambre = require('../../application/usecases/deleteChambre');

const updateChambre = require('../../application/usecases/updateChambre');


// =========================
// AJOUTER CHAMBRE
// =========================

router.post('/add', async (req, res) => {

    try {

        await addChambre(req.body);

        res.status(201).json({
            message: 'Chambre ajoutée avec succès'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Erreur serveur'
        });
    }
});


// =========================
// GET ALL CHAMBRES
// =========================

router.get('/', async (req, res) => {

    try {

        const chambres = await getChambres();

        res.status(200).json(chambres);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Erreur serveur'
        });
    }
});


// =========================
// DELETE CHAMBRE
// =========================

router.delete('/:id', async (req, res) => {

    try {

        await deleteChambre(req.params.id);

        res.status(200).json({
            message: 'Chambre supprimée avec succès'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Erreur serveur'
        });
    }
});


// =========================
// UPDATE CHAMBRE
// =========================

router.put('/:id', async (req, res) => {

    try {

        await updateChambre(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message: 'Chambre modifiée avec succès'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Erreur serveur'
        });
    }
});


module.exports = router;