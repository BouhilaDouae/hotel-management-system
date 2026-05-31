const {

    getAllUsers

} = require('../../infrastructure/repositories/userRepository');


const getUsers = async () => {

    return await getAllUsers();

};


module.exports = getUsers;