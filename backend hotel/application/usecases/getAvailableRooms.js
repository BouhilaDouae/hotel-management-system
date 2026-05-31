const ReservationRepository =
require('../../infrastructure/repositories/reservationRepository')

class GetAvailableRooms {

    async execute(

        type,
        nb_personnes,
        date_arrivee,
        date_depart

    ) {

        return await ReservationRepository
        .getAvailableRooms(

            type,
            nb_personnes,
            date_arrivee,
            date_depart

        )

    }

}

module.exports = GetAvailableRooms