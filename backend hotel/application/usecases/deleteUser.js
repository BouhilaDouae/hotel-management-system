const {

    deleteUser

} = require('../../infrastructure/repositories/userRepository');


// ==========================
// SUPPRIMER USER
// ==========================

const removeUser = async (id, role) => {

    return await deleteUser(id, role);

};


module.exports = removeUser;