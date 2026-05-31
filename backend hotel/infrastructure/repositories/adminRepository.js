const db = require('../database/db');

const findAdminByEmail = (email) => {
    return new Promise((resolve, reject) => {

        const sql = 'SELECT * FROM admins WHERE email = ?';

        db.query(sql, [email], (err, result) => {

            if (err) reject(err);

            resolve(result[0]);
        });
    });
};

module.exports = {
    findAdminByEmail
};