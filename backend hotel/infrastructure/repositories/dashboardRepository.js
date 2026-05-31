const db = require('../database/db');

// ==========================
// GET DASHBOARD STATS
// ==========================

const getDashboardStats = () => {

    return new Promise((resolve, reject) => {

        // ==========================
        // TOTAL RESERVATIONS
        // ==========================

        db.query(

            `
            SELECT COUNT(*) AS total_reservations
            FROM reservations
            `,

            (reservationError, reservationResults) => {

                if (reservationError) {

                    reject(reservationError);

                }

                else {

                    // ==========================
                    // TOTAL CLIENTS
                    // ==========================

                    db.query(

                        `
                        SELECT COUNT(*) AS total_clients
                        FROM clients
                        `,

                        (clientError, clientResults) => {

                            if (clientError) {

                                reject(clientError);

                            }

                            else {

                                // ==========================
                                // CHAMBRES DISPONIBLES
                                // ==========================

                                db.query(

                                    `
                                    SELECT COUNT(*) AS chambres_disponibles
                                    FROM chambres
                                    WHERE disponibilite = 'Disponible'
                                    `,

                                    (roomError, roomResults) => {

                                        if (roomError) {

                                            reject(roomError);

                                        }

                                        else {

                                            // ==========================
                                            // CHAMBRES OCCUPÉES
                                            // ==========================

                                            db.query(

                                                `
                                                SELECT COUNT(*) AS chambres_occupees
                                                FROM chambres
                                                WHERE disponibilite = 'Occupée'
                                                `,

                                                (occupiedError, occupiedResults) => {

                                                    if (occupiedError) {

                                                        reject(occupiedError);

                                                    }

                                                    else {

                                                        // ==========================
                                                        // TOTAL REVENUS
                                                        // ==========================

                                                        db.query(

                                                            `
                                                            SELECT
                                                            IFNULL(SUM(montant), 0)
                                                            AS revenus_total
                                                            FROM factures
                                                            `,

                                                            (revenuError, revenuResults) => {

                                                                if (revenuError) {

                                                                    reject(revenuError);

                                                                }

                                                                else {

                                                                    // ==========================
                                                                    // ACTIVITÉS
                                                                    // ==========================

                                                                    db.query(

                                                                        `
                                                                        SELECT

                                                                            COUNT(CASE WHEN spa = 1 THEN 1 END) AS total_spa,

                                                                            COUNT(CASE WHEN yoga = 1 THEN 1 END) AS total_yoga,

                                                                            COUNT(CASE WHEN night_club = 1 THEN 1 END) AS total_night_club,

                                                                            COUNT(CASE WHEN baby_sitting = 1 THEN 1 END) AS total_baby_sitting

                                                                        FROM reservations
                                                                        WHERE statut != 'annulée'
                                                                        `,

                                                                        (activityError, activityResults) => {

                                                                            if (activityError) {

                                                                                reject(activityError);

                                                                            }

                                                                            else {

                                                                                // ==========================
                                                                                // RÉSERVATIONS PAR MOIS
                                                                                // ==========================

                                                                                db.query(

                                                                                    `
                                                                                    SELECT

                                                                                        MONTH(date_arrivee) AS mois,
                                                                                        COUNT(*) AS total

                                                                                    FROM reservations

                                                                                    WHERE statut != 'annulée'

                                                                                    GROUP BY MONTH(date_arrivee)

                                                                                    ORDER BY mois
                                                                                    `,

                                                                                    (chartError, chartResults) => {

                                                                                        if (chartError) {

                                                                                            reject(chartError);

                                                                                        }

                                                                                        else {

                                                                                            resolve({

                                                                                                total_reservations:
                                                                                                reservationResults[0].total_reservations,

                                                                                                total_clients:
                                                                                                clientResults[0].total_clients,

                                                                                                chambres_disponibles:
                                                                                                roomResults[0].chambres_disponibles,

                                                                                                chambres_occupees:
                                                                                                occupiedResults[0].chambres_occupees,

                                                                                                revenus_total:
                                                                                                revenuResults[0].revenus_total,

                                                                                                total_spa:
                                                                                                activityResults[0].total_spa || 0,

                                                                                                total_yoga:
                                                                                                activityResults[0].total_yoga || 0,

                                                                                                total_night_club:
                                                                                                activityResults[0].total_night_club || 0,

                                                                                                total_baby_sitting:
                                                                                                activityResults[0].total_baby_sitting || 0,

                                                                                                reservations_par_mois:
                                                                                                chartResults

                                                                                            });

                                                                                        }

                                                                                    }

                                                                                );

                                                                            }

                                                                        }

                                                                    );

                                                                }

                                                            }

                                                        );

                                                    }

                                                }

                                            );

                                        }

                                    }

                                );

                            }

                        }

                    );

                }

            }

        );

    });

};

module.exports = {

    getDashboardStats

};