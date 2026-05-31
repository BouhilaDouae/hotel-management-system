const userRepository = require('../../infrastructure/repositories/userRepository');

const getUserById = async (id) => {

  const user = await userRepository.getUserById(id);

  return user;
};

module.exports = getUserById;