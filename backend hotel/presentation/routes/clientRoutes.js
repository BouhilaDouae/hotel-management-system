const express = require('express')
const router = express.Router()
const ClientRepository = require('../../infrastructure/repositories/ClientRepository')

// ==========================
// GET ALL CLIENTS / SEARCH CLIENTS
// ==========================
router.get('/', async (req, res) => {
    try {
        const { q } = req.query // ex: /api/clients?q=Dupont
        
        let clients
        if (q) {
            // Si le paramètre de recherche 'q' est spécifié
            clients = await ClientRepository.searchClients(q)
        } else {
            // Sinon, on renvoie la liste complète des clients
            clients = await ClientRepository.getAllClients()
        }
        res.json(clients)
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message
        })
    }
})

// ==========================
// CLIENT SPACE BY CIN
// ==========================
router.get('/espace/:cin', async (req, res) => {
    try {
        const data = await ClientRepository.getClientSpaceByCin(
            req.params.cin
        )

        if (!data) {
            return res.status(404).json({
                message: 'Client introuvable'
            })
        }

        res.json(data)
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message
        })
    }
})

// ==========================
// GET CLIENT BY ID
// ==========================
router.get('/:id', async (req, res) => {
    try {
        const clients = await ClientRepository.getAllClients()
        const client = clients.find(
            c => c.id == req.params.id
        )

        if (!client) {
            return res.status(404).json({
                message: 'Client introuvable'
            })
        }

        res.json(client)
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message
        })
    }
})

// ==========================
// CREATE CLIENT
// ==========================
router.post('/', async (req, res) => {
    try {
        const result = await ClientRepository.createClient(req.body)
        res.status(201).json(result)
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message
        })
    }
})

module.exports = router