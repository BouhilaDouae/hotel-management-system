const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class ReceptionLogin {

    constructor(receptionRepository) {
        this.receptionRepository = receptionRepository;
    }

    async execute(email, password) {

        // CHERCHER LE RECEPTIONNISTE
        const user = await this.receptionRepository.findByEmail(email);

        if (!user) {
            throw new Error("Réceptionniste introuvable");
        }

        // COMPARER LE MOT DE PASSE AVEC BCRYPT
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            throw new Error("Mot de passe incorrect");
        }

        // GENERER LE TOKEN JWT
        const token = jwt.sign(
            {
                id: user.id,
                role: "receptionniste"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                role: "receptionniste"
            }
        };

    }

}

module.exports = ReceptionLogin;