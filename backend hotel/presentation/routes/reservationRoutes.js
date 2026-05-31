const express = require('express')

const router = express.Router()

// ==========================
// USE CASES
// ==========================

const GetReservations =
require('../../application/usecases/getReservations')

const CreateReservation =
require('../../application/usecases/createReservation')

const UpdateReservation =
require('../../application/usecases/updateReservation')

const CancelReservation =
require('../../application/usecases/cancelReservation')

const GetAvailableRooms =
require('../../application/usecases/getAvailableRooms')

// ==========================
// REPOSITORIES
// ==========================

const ClientRepository =
require('../../infrastructure/repositories/ClientRepository')

const ReservationRepository =
require('../../infrastructure/repositories/reservationRepository')

// ==========================
// GET CLIENTS
// ==========================

router.get('/clients', async (req, res) => {

    try {

        const clients =
        await ClientRepository.getAll()

        res.json(clients)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// CREATE CLIENT
// ==========================

router.post('/clients', async (req, res) => {

    try {

        await ClientRepository.create(req.body)

        res.status(201).json({

            message: 'Client créé avec succès'

        })

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// GET ALL RESERVATIONS
// ==========================

router.get('/', async (req, res) => {

    try {

        const useCase =
        new GetReservations()

        const reservations =
        await useCase.execute()

        res.json(reservations)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// CREATE RESERVATION
// ==========================

router.post('/', async (req, res) => {

    try {

        const useCase =
        new CreateReservation()

        const result =
        await useCase.execute(req.body)

        res.status(201).json(result)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// UPDATE RESERVATION
// ==========================

router.put('/:id', async (req, res) => {

    try {

        const useCase =
        new UpdateReservation()

        await useCase.execute(

            req.params.id,
            req.body

        )

        res.json({

            message: 'Réservation modifiée'

        })

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// CANCEL RESERVATION
// ==========================

router.put('/cancel/:id', async (req, res) => {

    try {

        const useCase =
        new CancelReservation()

        await useCase.execute(

            req.params.id

        )

        res.json({

            message: 'Réservation annulée'

        })

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// GET AVAILABLE ROOMS
// ==========================

router.get('/available/rooms', async (req, res) => {

    try {

        const {

            type,
            nb_personnes,
            date_arrivee,
            date_depart

        } = req.query

        const useCase =
        new GetAvailableRooms()

        const rooms =
        await useCase.execute(

            type,
            nb_personnes,
            date_arrivee,
            date_depart

        )

        res.json(rooms)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// GET CHECK-IN RESERVATIONS
// ==========================

router.get('/checkin', async (req, res) => {

    try {

        const reservations =
        await ReservationRepository.getReservationsForCheckIn()

        res.json(reservations)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// CONFIRM CHECK-IN
// ==========================

router.put('/checkin/:id', async (req, res) => {

    try {

        await ReservationRepository.confirmCheckIn(

            req.params.id

        )

        res.json({

            message:
            'Check-in confirmé avec succès'

        })

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// GET CHECK-OUT RESERVATIONS
// ==========================

router.get('/checkout', async (req, res) => {

    try {

        const reservations =
        await ReservationRepository.getReservationsForCheckout()

        res.json(reservations)

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

// ==========================
// CONFIRM CHECK-OUT
// ==========================

router.put('/checkout/:id', async (req, res) => {

    try {

        await ReservationRepository.confirmCheckout(

            req.params.id

        )

        res.json({

            message:
            'Check-out confirmé et facture créée'

        })

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        })

    }

})

module.exports = router