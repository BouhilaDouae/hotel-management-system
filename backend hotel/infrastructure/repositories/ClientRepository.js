const db = require('../database/db')

// ==========================
// GET ALL CLIENTS
// ==========================
const getAllClients = () => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT * FROM clients ORDER BY id DESC`,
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
// CREATE CLIENT
// ==========================
const createClient = (client) => {
    return new Promise((resolve, reject) => {
        const {
            nom,
            prenom,
            cin,
            adresse,
            email,
            telephone
        } = client

        db.query(
            `
            INSERT INTO clients (
                nom,
                prenom,
                cin,
                adresse,
                email,
                telephone
            )
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
                nom,
                prenom,
                cin,
                adresse,
                email,
                telephone
            ],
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
// GET CLIENT SPACE BY CIN
// ==========================
const getClientSpaceByCin = (cin) => {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT
                cl.id,
                cl.nom,
                cl.prenom,
                cl.cin,
                cl.email,
                cl.telephone,
                cl.adresse,
                ch.numero AS numero_chambre,
                ch.type AS type_chambre,
                r.date_arrivee,
                r.date_depart,
                r.statut,
                r.prix_total
            FROM clients cl
            LEFT JOIN reservations r ON cl.id = r.client_id
            LEFT JOIN chambres ch ON r.chambre_id = ch.id
            WHERE cl.cin = ?
            ORDER BY r.id DESC
            LIMIT 1
        `

        db.query(query, [cin], (error, results) => {
            if (error) {
                reject(error)
            } else {
                resolve(results[0])
            }
        })
    })
}

// ==========================
// SEARCH CLIENTS BY NOM, CIN, OR TELEPHONE
// ==========================
const searchClients = (query) => {
    return new Promise((resolve, reject) => {
        const searchPattern = `%${query}%`
        const sql = `
            SELECT * FROM clients 
            WHERE nom LIKE ? 
               OR prenom LIKE ? 
               OR cin LIKE ? 
               OR telephone LIKE ? 
            ORDER BY id DESC
        `

        db.query(
            sql,
            [searchPattern, searchPattern, searchPattern, searchPattern],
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
    getAllClients,
    createClient,
    getClientSpaceByCin,
    searchClients
}