class Reservation {

    constructor(data) {

        this.client_id = data.client_id
        this.chambre_id = data.chambre_id
        this.nb_personnes = data.nb_personnes
        this.date_arrivee = data.date_arrivee
        this.date_depart = data.date_depart

        this.spa = data.spa
        this.night_club = data.night_club
        this.yoga = data.yoga
        this.baby_sitting = data.baby_sitting

    }

}

module.exports = Reservation