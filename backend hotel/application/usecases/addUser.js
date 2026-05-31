const bcrypt = require('bcryptjs');

const {

    addAdmin,
    addReceptionniste

} = require('../../infrastructure/repositories/userRepository');


// ==========================
// AJOUTER USER
// ==========================

const addUser = async (data) => {

    const {

        nom,
        prenom,
        email,
        password,
        role

    } = data;


    // HASH PASSWORD

    const hashedPassword = await bcrypt.hash(password, 10);


    const user = {

        nom,
        prenom,
        email,
        password: hashedPassword,
        active: true

    };


    // SI ADMIN

    if (role === 'admin') {

        return await addAdmin(user);

    }


    // SI RECEPTIONNISTE

    if (role === 'receptionniste') {

        return await addReceptionniste(user);

    }


    throw new Error('Role invalide');

};


module.exports = addUser;