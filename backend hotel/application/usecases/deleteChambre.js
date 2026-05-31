const ChambreRepository = require('../../infrastructure/repositories/chambreRepository');

const chambreRepository = new ChambreRepository();

async function deleteChambre(id) {

    return await chambreRepository.deleteChambre(id);
}

module.exports = deleteChambre;