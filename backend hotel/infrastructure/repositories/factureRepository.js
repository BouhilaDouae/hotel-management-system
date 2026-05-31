const db = require('../database/db')

// ==========================
// GET ALL FACTURES
// ==========================

const getAllFactures = () => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                factures.id,
                factures.type,
                factures.montant,
                factures.description,
                factures.created_at,

                clients.nom,
                clients.prenom,

                chambres.numero AS chambre,
                chambres.type AS type_chambre,

                reservations.date_arrivee,
                reservations.date_depart,

                reservations.remise,

                reservations.checkin_status,
                reservations.checkout_status

            FROM factures

            JOIN reservations
            ON factures.reservation_id = reservations.id

            JOIN clients
            ON reservations.client_id = clients.id

            JOIN chambres
            ON reservations.chambre_id = chambres.id

            ORDER BY factures.created_at DESC
            `,

            (error, results) => {

                if (error) {

                    reject(error)

                } else {

                    resolve(results)

                }

            }

        )

    })

}

// ==========================
// GET FACTURE BY ID
// ==========================

const getFactureById = (id) => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                factures.id,
                factures.type,
                factures.montant,
                factures.description,
                factures.created_at,

                clients.nom,
                clients.prenom,

                chambres.numero AS chambre,
                chambres.type AS type_chambre,
                chambres.prix_par_nuit,

                reservations.date_arrivee,
                reservations.date_depart,
                reservations.nb_personnes,

                reservations.spa,
                reservations.yoga,
                reservations.night_club,
                reservations.baby_sitting,

                reservations.prix_total,

                reservations.remise,

                reservations.checkin_status,
                reservations.checkout_status,

                DATEDIFF(
                    reservations.date_depart,
                    reservations.date_arrivee
                ) AS nb_jours

            FROM factures

            JOIN reservations
            ON factures.reservation_id = reservations.id

            JOIN clients
            ON reservations.client_id = clients.id

            JOIN chambres
            ON reservations.chambre_id = chambres.id

            WHERE factures.id = ?
            `,

            [id],

            (error, results) => {

                if (error) {

                    reject(error)

                } else {

                    resolve(results[0])

                }

            }

        )

    })

}
// ==========================
// GET FACTURES BY CIN
// ==========================

const getFacturesByCin = (cin) => {

    return new Promise((resolve, reject) => {

        db.query(

            `
            SELECT

                factures.id,
                factures.type,
                factures.montant,
                factures.description,
                factures.created_at

            FROM factures

            JOIN reservations
            ON factures.reservation_id = reservations.id

            JOIN clients
            ON reservations.client_id = clients.id

            WHERE clients.cin = ?

            ORDER BY factures.created_at DESC
            `,

            [cin],

            (error, results) => {

                if (error) {

                    reject(error)

                } else {

                    resolve(results)

                }

            }

        )

    })

}
module.exports = {

    getAllFactures,
    getFactureById,
    getFacturesByCin

}