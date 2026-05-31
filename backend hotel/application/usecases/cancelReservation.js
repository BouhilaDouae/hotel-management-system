const ReservationRepository =
require('../../infrastructure/repositories/reservationRepository')

class CancelReservation {

    async execute(id) {

        return await ReservationRepository
        .cancelReservation(id)

    }

}

module.exports = CancelReservation