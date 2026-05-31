const express = require('express');

const router = express.Router();


// ==========================
// IMPORT USECASES
// ==========================

const addUser = require('../../application/usecases/addUser');

const getUsers = require('../../application/usecases/getUsers');

const removeUser = require('../../application/usecases/deleteUser');

const db = require('../../infrastructure/database/db');


// ==========================
// AJOUTER USER
// ==========================

router.post('/add', async (req, res) => {

    try {

        await addUser(req.body);

        res.status(201).json({

            message: 'Utilisateur ajouté avec succès'

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

});


// ==========================
// RECUPERER TOUS LES USERS
// ==========================

router.get('/', async (req, res) => {

    try {

        const users = await getUsers();

        res.status(200).json(users);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: 'Erreur serveur'

        });

    }

});


// ==========================
// DETAILS USER
// ==========================

router.get('/:id/:role', async (req, res) => {

    try {

        const { id, role } = req.params;

        let table = '';

        // CHOISIR TABLE

        if (role === 'admin') {

            table = 'admins';

        }

        else if (role === 'receptionniste') {

            table = 'receptionnistes';

        }

        else {

            return res.status(400).json({

                message: 'Role invalide'

            });

        }

        // SQL

        const sql = `SELECT * FROM ${table} WHERE id = ?`;

        db.query(sql, [id], (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({

                    message: 'Erreur serveur'

                });

            }

            if (result.length === 0) {

                return res.status(404).json({

                    message: 'Utilisateur introuvable'

                });

            }

            // RETOUR USER

            res.status(200).json(result[0]);

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: 'Erreur serveur'

        });

    }

});


// ==========================
// SUPPRIMER USER
// ==========================

router.delete('/:id/:role', async (req, res) => {

    try {

        const { id, role } = req.params;

        await removeUser(id, role);

        res.status(200).json({

            message: 'Utilisateur supprimé avec succès'

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

});


module.exports = router;