const ReservationRepository =
require('../../infrastructure/repositories/reservationRepository')

class UpdateReservation {

    async execute(id, data) {

        return await ReservationRepository
        .updateReservation(id, data)

    }

}

module.exports = UpdateReservation