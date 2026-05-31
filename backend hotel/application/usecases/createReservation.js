const ReservationRepository =
require('../../infrastructure/repositories/reservationRepository')

class CreateReservation {

    async execute(data) {

        return await ReservationRepository
        .createReservation(data)

    }

}

module.exports = CreateReservation