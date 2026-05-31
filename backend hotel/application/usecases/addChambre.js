const Chambre = require('../../domain/entities/Chambre');
const ChambreRepository = require('../../infrastructure/repositories/chambreRepository');

const chambreRepository = new ChambreRepository();

async function addChambre(data) {

    let prix_par_nuit = 300;

    if (data.type === 'double') {
        prix_par_nuit = 500;
    }

    if (data.type === 'duplex') {
        prix_par_nuit = 1500;
    }

    const chambre = new Chambre(
        data.numero,
        data.etage,
        data.type,
        data.capacite,
        data.description,
        data.disponibilite,
        prix_par_nuit
    );

    return await chambreRepository.addChambre(chambre);
}

module.exports = addChambre;