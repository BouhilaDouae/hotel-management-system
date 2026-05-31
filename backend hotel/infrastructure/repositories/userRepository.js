const db = require('../database/db');


// ==========================
// AJOUTER ADMIN
// ==========================

const addAdmin = (user) => {

    return new Promise((resolve, reject) => {

        const sql = `

            INSERT INTO admins
            (nom, prenom, email, password, active)

            VALUES (?, ?, ?, ?, ?)

        `;

        db.query(

            sql,

            [

                user.nom,
                user.prenom,
                user.email,
                user.password,
                user.active

            ],

            (error, result) => {

                if (error) {

                    reject(error);

                }

                else {

                    resolve(result);

                }

            }

        );

    });

};


// ==========================
// AJOUTER RECEPTIONNISTE
// ==========================

const addReceptionniste = (user) => {

    return new Promise((resolve, reject) => {

        const sql = `

            INSERT INTO receptionnistes
            (nom, prenom, email, password, active)

            VALUES (?, ?, ?, ?, ?)

        `;

        db.query(

            sql,

            [

                user.nom,
                user.prenom,
                user.email,
                user.password,
                user.active

            ],

            (error, result) => {

                if (error) {

                    reject(error);

                }

                else {

                    resolve(result);

                }

            }

        );

    });

};


// ==========================
// RECUPERER TOUS LES USERS
// ==========================

const getAllUsers = () => {

    return new Promise((resolve, reject) => {

        const adminsSql = `

            SELECT
                id,
                nom,
                prenom,
                email,
                active,
                'admin' AS role

            FROM admins

        `;

        const receptionsSql = `

            SELECT
                id,
                nom,
                prenom,
                email,
                active,
                'receptionniste' AS role

            FROM receptionnistes

        `;


        db.query(adminsSql, (error, admins) => {

            if (error) {

                reject(error);

            }

            else {

                db.query(receptionsSql, (error, receptions) => {

                    if (error) {

                        reject(error);

                    }

                    else {

                        resolve([

                            ...admins,
                            ...receptions

                        ]);

                    }

                });

            }

        });

    });

};


// ==========================
// SUPPRIMER USER
// ==========================

const deleteUser = (id, role) => {

    return new Promise((resolve, reject) => {

        let sql = '';


        // SI ADMIN

        if (role === 'admin') {

            sql = 'DELETE FROM admins WHERE id = ?';

        }


        // SI RECEPTIONNISTE

        else if (role === 'receptionniste') {

            sql = 'DELETE FROM receptionnistes WHERE id = ?';

        }


        // ROLE INVALIDE

        else {

            reject(new Error('Role invalide'));

            return;

        }


        db.query(sql, [id], (error, result) => {

            if (error) {

                reject(error);

            }

            else {

                resolve(result);

            }

        });

    });

};
// ==========================
// RECUPERER users by id
// ==========================

const getUserById = (id) => {
  return new Promise((resolve, reject) => {

    const sql = 'SELECT * FROM users WHERE id = ?';

    db.query(sql, [id], (err, result) => {

      if (err) reject(err);

      resolve(result[0]);

    });

  });
};




module.exports = {

    addAdmin,
    addReceptionniste,
    getAllUsers,
    deleteUser,
    getUserById

};