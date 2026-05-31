const ChambreRepository = require('../../infrastructure/repositories/chambreRepository');

const chambreRepository = new ChambreRepository();

async function updateChambre(id, data) {

    return await chambreRepository.updateChambre(id, data);
}

module.exports = updateChambre;