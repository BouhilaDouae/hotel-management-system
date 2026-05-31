const db = require('../database/db');

class ChambreRepository {

    // =========================
    // AJOUTER CHAMBRE
    // =========================

    addChambre(chambre) {

        return new Promise((resolve, reject) => {

            const sql = `
                INSERT INTO chambres
                (
                    numero,
                    etage,
                    type,
                    capacite,
                    description,
                    disponibilite,
                    prix_par_nuit
                )
                VALUES (?, ?, ?, ?, ?, ?,?)
            `;

            db.query(
                sql,
                [
                    chambre.numero,
                    chambre.etage,
                    chambre.type,
                    chambre.capacite,
                    chambre.description,
                    chambre.disponibilite,
                    chambre.prix_par_nuit
                ],
                (err, result) => {

                    if (err) {

                        reject(err);

                    } else {

                        resolve(result);
                    }
                }
            );
        });
    }


    // =========================
    // GET ALL CHAMBRES
    // =========================

    getAllChambres() {

        return new Promise((resolve, reject) => {

            const sql = `
                SELECT * FROM chambres
                ORDER BY id DESC
            `;

            db.query(sql, (err, results) => {

                if (err) {

                    reject(err);

                } else {

                    resolve(results);
                }
            });
        });
    }


    // =========================
    // DELETE CHAMBRE
    // =========================

    deleteChambre(id) {

        return new Promise((resolve, reject) => {

            const sql = `
                DELETE FROM chambres
                WHERE id = ?
            `;

            db.query(
                sql,
                [id],
                (err, result) => {

                    if (err) {

                        reject(err);

                    } else {

                        resolve(result);
                    }
                }
            );
        });
    }


    // =========================
    // UPDATE CHAMBRE
    // =========================

    updateChambre(id, chambre) {

        return new Promise((resolve, reject) => {

            const sql = `
                UPDATE chambres
                SET
                    numero = ?,
                    etage = ?,
                    type = ?,
                    capacite = ?,
                    description = ?
                WHERE id = ?
            `;

            db.query(
                sql,
                [
                    chambre.numero,
                    chambre.etage,
                    chambre.type,
                    chambre.capacite,
                    chambre.description,
                    id
                ],
                (err, result) => {

                    if (err) {

                        reject(err);

                    } else {

                        resolve(result);
                    }
                }
            );
        });
    }

}

module.exports = ChambreRepository;