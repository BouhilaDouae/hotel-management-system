const ChambreRepository = require('../../infrastructure/repositories/chambreRepository');

const chambreRepository = new ChambreRepository();

async function getChambres() {

    return await chambreRepository.getAllChambres();
}

module.exports = getChambres;