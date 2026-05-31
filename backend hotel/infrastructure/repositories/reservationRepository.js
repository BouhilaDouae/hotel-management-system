const db = require('../database/db')

// ==========================
// GET ALL RESERVATIONS
// ==========================

const getAllReservations = () => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                reservations.id,
                reservations.client_id,
                reservations.chambre_id,

                clients.nom,
                clients.prenom,

                chambres.numero AS chambre,
                chambres.type,
                chambres.prix_par_nuit,

                reservations.nb_personnes,
                reservations.date_arrivee,
                reservations.date_depart,

                reservations.statut,
                reservations.checkin_status,
                reservations.checkout_status,

                reservations.spa,
                reservations.night_club,
                reservations.yoga,
                reservations.baby_sitting,

                reservations.remise

            FROM reservations

            JOIN clients
            ON reservations.client_id = clients.id

            JOIN chambres
            ON reservations.chambre_id = chambres.id

            ORDER BY reservations.id DESC
            `,

            (error, results) => {

                if (error) {

                    reject(error)

                }

                else {

                    resolve(results)

                }

            }

        )

    })

}

// ==========================
// CREATE RESERVATION
// ==========================

const createReservation = (reservation) => {

    return new Promise((resolve, reject) => {

        const {

            client_id,
            chambre_id,
            nb_personnes,
            date_arrivee,
            date_depart,
            spa,
            night_club,
            yoga,
            baby_sitting,
            remise

        } = reservation

        db.query(

            `
            INSERT INTO reservations (

                client_id,
                chambre_id,
                nb_personnes,
                date_arrivee,
                date_depart,

                spa,
                night_club,
                yoga,
                baby_sitting,

                remise,

                statut,
                checkin_status,
                checkout_status

            )

            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,

            [

                client_id,
                chambre_id,
                nb_personnes,
                date_arrivee,
                date_depart,

                spa,
                night_club,
                yoga,
                baby_sitting,

                remise || 0,

                'confirmée',
                'en_attente',
                'en_attente'

            ],

            (error, results) => {

                if (error) {

                    reject(error)

                }

                else {

                    db.query(

                        `
                        UPDATE chambres

                        SET disponibilite = 'Occupée'

                        WHERE id = ?
                        `,

                        [chambre_id],

                        (updateError) => {

                            if (updateError) {

                                reject(updateError)

                            }

                            else {

                                resolve(results)

                            }

                        }

                    )

                }

            }

        )

    })

}

// ==========================
// UPDATE RESERVATION
// ==========================

const updateReservation = (id, data) => {

    return new Promise((resolve, reject) => {

        const {

            chambre_id,
            nb_personnes,
            date_arrivee,
            date_depart,
            spa,
            night_club,
            yoga,
            baby_sitting,
            remise

        } = data

        db.query(

            `
            UPDATE reservations

            SET

                chambre_id = ?,
                nb_personnes = ?,
                date_arrivee = ?,
                date_depart = ?,

                spa = ?,
                night_club = ?,
                yoga = ?,
                baby_sitting = ?,

                remise = ?

            WHERE id = ?
            `,

            [

                chambre_id,
                nb_personnes,
                date_arrivee,
                date_depart,

                spa,
                night_club,
                yoga,
                baby_sitting,

                remise || 0,

                id

            ],

            (error, results) => {

                if (error) {

                    reject(error)

                }

                else {

    // Recalculer la facture si elle existe déjà

    db.query(
        `
        SELECT
            reservations.*,
            chambres.prix_par_nuit
        FROM reservations
        JOIN chambres
        ON reservations.chambre_id = chambres.id
        WHERE reservations.id = ?
        `,
        [id],
        (selectError, reservationResults) => {

            if (selectError) {

                reject(selectError)
                return

            }

            const reservation =
            reservationResults[0]

            if (!reservation) {

                resolve(results)
                return

            }

            const dateArrivee =
            new Date(reservation.date_arrivee)

            const dateDepart =
            new Date(reservation.date_depart)

            const differenceTemps =
            Math.abs(dateDepart - dateArrivee)

            const nombreJours =
            Math.ceil(
                differenceTemps /
                (1000 * 60 * 60 * 24)
            )

            let montant =
            nombreJours *
            reservation.prix_par_nuit

            let description =
            `Séjour hôtel (${nombreJours} jours)`

            if (reservation.spa) {

                montant += 200
                description += ', Spa'

            }

            if (reservation.yoga) {

                montant += 100
                description += ', Yoga'

            }

            if (reservation.night_club) {

                montant += 300
                description += ', Night Club'

            }

            if (reservation.baby_sitting) {

                montant += 150
                description += ', Baby Sitting'

            }

            montant =
            montant - (reservation.remise || 0)

            description +=
            `, Remise: ${reservation.remise || 0} DH`

            db.query(
                `
                UPDATE factures
                SET
                    montant = ?,
                    description = ?
                WHERE reservation_id = ?
                `,
                [
                    montant,
                    description,
                    id
                ],
                (factureError) => {

                    if (factureError) {

                        reject(factureError)

                    } else {

                        resolve(results)

                    }

                }
            )

        }
    )

}

            }

        )

    })

}

// ==========================
// CANCEL RESERVATION
// ==========================

const cancelReservation = (id) => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                reservations.*,

                chambres.prix_par_nuit

            FROM reservations

            JOIN chambres
            ON reservations.chambre_id = chambres.id

            WHERE reservations.id = ?
            `,

            [id],

            (selectError, results) => {

                if (selectError) {

                    reject(selectError)

                }

                else {

                    const reservation =
results[0]

if (!reservation) {

    reject(
        new Error(
            'Réservation introuvable'
        )
    )

    return

}

if (reservation.statut === 'annulée') {

    resolve({

        message:
        'Réservation déjà annulée'

    })

    return

}
// Empêcher l'annulation après check-in

if (
    reservation.checkin_status === 'checked_in'
) {

    reject(
        new Error(
            'Impossible d’annuler une réservation déjà check-in'
        )
    )

    return

}

// Empêcher l'annulation après check-out

if (
    reservation.checkout_status === 'checked_out'
) {

    reject(
        new Error(
            'Impossible d’annuler une réservation déjà check-out'
        )
    )

    return

}

// Empêcher l'annulation d'une réservation terminée

if (
    reservation.statut === 'terminée'
) {

    reject(
        new Error(
            'Impossible d’annuler une réservation terminée'
        )
    )

    return

}
                    

                    const dateArrivee =
                    new Date(
                        reservation.date_arrivee
                    )

                    const dateDepart =
                    new Date(
                        reservation.date_depart
                    )

                    const differenceTemps =
                    Math.abs(
                        dateDepart - dateArrivee
                    )

                    const nombreJours =
                    Math.ceil(

                        differenceTemps /
                        (1000 * 60 * 60 * 24)

                    )

                    let montant =

                        nombreJours *
                        reservation.prix_par_nuit

                    if (reservation.spa) {

                        montant += 200

                    }

                    if (reservation.yoga) {

                        montant += 100

                    }

                    if (reservation.night_club) {

                        montant += 300

                    }

                    if (reservation.baby_sitting) {

                        montant += 150

                    }

                    // ==========================
                    // APPLIQUER REMISE
                    // ==========================

                    montant =
                    montant - (reservation.remise || 0)

                    const penalite =
                    montant * 0.10

                    db.query(

                        `
                        UPDATE reservations

                        SET statut = 'annulée'

                        WHERE id = ?
                        `,

                        [id],

                        (updateError) => {

                            if (updateError) {

                                reject(updateError)

                            }

                            else {

                                db.query(

                                    `
                                    UPDATE chambres

                                    SET disponibilite =
                                    'Disponible'

                                    WHERE id = ?
                                    `,

                                    [

                                        reservation.chambre_id

                                    ],

                                    (roomError) => {

                                        if (roomError) {

                                            reject(roomError)

                                        }

                                        else {

                                           db.query(

    `
    SELECT id
    FROM factures
    WHERE reservation_id = ?
    AND type = 'penalite'
    `,

    [id],

    (checkError, existingFactures) => {

        if (checkError) {

            reject(checkError)

        }

        else if (existingFactures.length > 0) {

            resolve({

                message:
                'Facture de pénalité déjà créée'

            })

        }

        else {

            db.query(

                `
                INSERT INTO factures (

                    reservation_id,
                    type,
                    montant,
                    description

                )

                VALUES (?, ?, ?, ?)
                `,

                [

                    id,
                    'penalite',
                    penalite,

                    'Pénalité annulation réservation (10%)'

                ],

                (
                    factureError,
                    factureResults
                ) => {

                    if (
                        factureError
                    ) {

                        reject(
                            factureError
                        )

                    }

                    else {

                        resolve(
                            factureResults
                        )

                    }

                }

            )

        }

    }

)

                                        }

                                    }

                                )

                            }

                        }

                    )

                }

            }

        )

    })

}

// ==========================
// GET AVAILABLE ROOMS
// ==========================

const getAvailableRooms = (

    type,
    nb_personnes,
    date_arrivee,
    date_depart

) => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT *

            FROM chambres

            WHERE type = ?
            AND capacite >= ?
            AND disponibilite = 'Disponible'

            AND id NOT IN (

                SELECT chambre_id

                FROM reservations

                WHERE statut = 'confirmée'

                AND (

                    date_arrivee <= ?
                    AND date_depart >= ?

                )

            )
            `,

            [

                type,
                nb_personnes,
                date_depart,
                date_arrivee

            ],

            (error, results) => {

                if (error) {

                    reject(error)

                }

                else {

                    resolve(results)

                }

            }

        )

    })

}

// ==========================
// GET RESERVATIONS FOR CHECK-IN
// ==========================

const getReservationsForCheckIn = () => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                reservations.id,

                clients.nom,
                clients.prenom,

                chambres.numero AS chambre,

                reservations.date_arrivee,
                reservations.date_depart,

                reservations.statut,
                reservations.checkin_status

            FROM reservations

            JOIN clients
            ON reservations.client_id = clients.id

            JOIN chambres
            ON reservations.chambre_id = chambres.id

            WHERE reservations.statut = 'confirmée'

            ORDER BY reservations.date_arrivee ASC
            `,

            (error, results) => {

                if (error) {

                    reject(error)

                }

                else {

                    resolve(results)

                }

            }

        )

    })

}

// ==========================
// CONFIRM CHECK-IN
// ==========================

const confirmCheckIn = (id) => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            UPDATE reservations

            SET checkin_status = 'checked_in'

            WHERE id = ?
            `,

            [id],

            (error, results) => {

                if (error) {

                    reject(error)

                }

                else {

                    resolve(results)

                }

            }

        )

    })

}

// ==========================
// GET RESERVATIONS FOR CHECK-OUT
// ==========================

const getReservationsForCheckout = () => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                reservations.id,

                clients.nom,
                clients.prenom,

                chambres.numero AS chambre,

                reservations.date_arrivee,
                reservations.date_depart,

                reservations.statut,
                reservations.checkin_status,
                reservations.checkout_status

            FROM reservations

            JOIN clients
            ON reservations.client_id = clients.id

            JOIN chambres
            ON reservations.chambre_id = chambres.id

            WHERE reservations.checkin_status = 'checked_in'

            AND reservations.checkout_status = 'en_attente'

            ORDER BY reservations.date_depart ASC
            `,

            (error, results) => {

                if (error) {

                    reject(error)

                }

                else {

                    resolve(results)

                }

            }

        )

    })

}

// ==========================
// CONFIRM CHECK-OUT
// ==========================

const confirmCheckout = (id) => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                reservations.*,

                clients.nom,
                clients.prenom,

                chambres.numero,
                chambres.type,
                chambres.prix_par_nuit

            FROM reservations

            JOIN clients
            ON reservations.client_id = clients.id

            JOIN chambres
            ON reservations.chambre_id = chambres.id

            WHERE reservations.id = ?
            `,

            [id],

            (selectError, results) => {

                if (selectError) {

                    reject(selectError)

                }

                else {

                    const reservation =
                    results[0]

                    if (!reservation) {

                        reject(

                            new Error(
                                'Réservation introuvable'
                            )

                        )

                        return

                    }

                    const dateArrivee =
                    new Date(reservation.date_arrivee)

                    const dateDepart =
                    new Date(reservation.date_depart)

                    const differenceTemps =
                    Math.abs(
                        dateDepart - dateArrivee
                    )

                    const nombreJours =
                    Math.ceil(

                        differenceTemps /
                        (1000 * 60 * 60 * 24)

                    )

                    let montant =

                        nombreJours *
                        reservation.prix_par_nuit

                    let description =
                    `Séjour hôtel (${nombreJours} jours)`

                    if (reservation.spa) {

                        montant += 200

                        description += ', Spa'

                    }

                    if (reservation.yoga) {

                        montant += 100

                        description += ', Yoga'

                    }

                    if (reservation.night_club) {

                        montant += 300

                        description += ', Night Club'

                    }

                    if (reservation.baby_sitting) {

                        montant += 150

                        description += ', Baby Sitting'

                    }

                    // ==========================
                    // APPLIQUER REMISE
                    // ==========================

                    montant =
                    montant - (reservation.remise || 0)

                    description +=
                    `, Remise: ${reservation.remise || 0} DH`

                    let typeFacture =
                    'reservation'

                    if (

                        reservation.checkin_status
                        !== 'checked_in'

                    ) {

                        typeFacture =
                        'penalite'

                        montant =
                        montant * 0.10

                        description =
                        'Pénalité absence client (10%)'

                    }

                    db.query(

                        `
                        UPDATE reservations

                        SET

                            checkout_status =
                            'checked_out',

                            statut =
                            'terminée'

                        WHERE id = ?
                        `,

                        [id],

                        (updateError) => {

                            if (updateError) {

                                reject(updateError)

                            }

                            else {

                                db.query(

                                    `
                                    UPDATE chambres

                                    SET disponibilite =
                                    'Disponible'

                                    WHERE id = ?
                                    `,

                                    [

                                        reservation.chambre_id

                                    ],

                                    (roomError) => {

                                        if (roomError) {

                                            reject(roomError)

                                        }

                                        else {

                                            db.query(

                                                `
                                                INSERT INTO factures (

                                                    reservation_id,
                                                    type,
                                                    montant,
                                                    description

                                                )

                                                VALUES (?, ?, ?, ?)
                                                `,

                                                [

                                                    id,
                                                    typeFacture,
                                                    montant,
                                                    description

                                                ],

                                                (
                                                    factureError,
                                                    factureResults
                                                ) => {

                                                    if (
                                                        factureError
                                                    ) {

                                                        reject(
                                                            factureError
                                                        )

                                                    }

                                                    else {

                                                        resolve(

                                                            factureResults

                                                        )

                                                    }

                                                }

                                            )

                                        }

                                    }

                                )

                            }

                        }

                    )

                }

            }

        )

    })

}

module.exports = {

    getAllReservations,
    createReservation,
    updateReservation,
    cancelReservation,
    getAvailableRooms,

    getReservationsForCheckIn,
    confirmCheckIn,

    getReservationsForCheckout,
    confirmCheckout

}