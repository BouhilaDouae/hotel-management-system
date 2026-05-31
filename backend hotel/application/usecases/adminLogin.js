const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const adminRepository = require('../../infrastructure/repositories/adminRepository');

const loginAdmin = async (email, password) => {

    const admin = await adminRepository.findAdminByEmail(email);

    if (!admin) {
        throw new Error('Admin not found');
    }

    const validPassword = await bcrypt.compare(password, admin.password);

    if (!validPassword) {
        throw new Error('Incorrect password');
    }

    const token = jwt.sign(
        {
            id: admin.id,
            role: admin.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d'
        }
    );

    return {
        token,
        admin: {
            id: admin.id,
            nom: admin.nom,
            email: admin.email
        }
    };
};

module.exports = loginAdmin;