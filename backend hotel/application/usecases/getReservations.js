const ReservationRepository =
require('../../infrastructure/repositories/reservationRepository')

class GetReservations {

    async execute() {

        return await ReservationRepository
        .getAllReservations()

    }

}

module.exports = GetReservations