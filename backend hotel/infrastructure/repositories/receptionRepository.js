class ReceptionRepository {

    constructor(db) {
        this.db = db;
    }

    findByEmail(email) {

        return new Promise((resolve, reject) => {

            this.db.query(
                "SELECT * FROM receptionnistes WHERE email = ?",
                [email],
                (err, result) => {

                    if (err) return reject(err);

                    resolve(result[0]);

                }
            );

        });

    }

}

module.exports = ReceptionRepository;