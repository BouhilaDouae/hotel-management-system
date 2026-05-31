class Chambre {

    constructor(
        numero,
        etage,
        type,
        capacite,
        description,
        disponibilite = 'Disponible',
        prix_par_nuit = 0
    ) {

        this.numero = numero;
        this.etage = etage;
        this.type = type;
        this.capacite = capacite;
        this.description = description;
        this.disponibilite = disponibilite;
        this.prix_par_nuit = prix_par_nuit;

    }

}

module.exports = Chambre;