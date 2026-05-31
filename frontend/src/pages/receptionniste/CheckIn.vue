<template>
  <div class="checkin-page">

    <div class="page-header">
      <h1>Check-In Clients</h1>
    </div>

    <div class="table-container">

      <table class="reservation-table">

        <thead>
          <tr>
            <th>Client</th>
            <th>Chambre</th>
            <th>Date arrivée</th>
            <th>Date départ</th>
            <th>Check-In</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          <tr
            v-for="reservation in reservations"
            :key="reservation.id"
          >

            <td>
              {{ reservation.nom }}
              {{ reservation.prenom }}
            </td>

            <td>
              Chambre {{ reservation.chambre }}
            </td>

            <td>
              {{ formatDate(reservation.date_arrivee) }}
            </td>

            <td>
              {{ formatDate(reservation.date_depart) }}
            </td>

            <td>

              <span
                :class="[

                  'status-badge',

                  reservation.checkin_status === 'checked_in'
                    ? 'checked_in'
                    : 'pending'

                ]"
              >

                {{

                  reservation.checkin_status === 'checked_in'
                    ? 'Arrivé'
                    : 'En attente'

                }}

              </span>

            </td>

            <td>

              <button
                v-if="reservation.checkin_status !== 'checked_in'"
                class="confirm-btn"
                @click="confirmCheckIn(reservation.id)"
              >
                Confirmer Check-In
              </button>

              <span
                v-else
                class="done-text"
              >
                ✔ Arrivé
              </span>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

  </div>
</template>

<script>

import axios from 'axios'

export default {

  name: 'CheckIn',

  data() {

    return {

      reservations: []

    }

  },

  mounted() {

    this.fetchReservations()

  },

  methods: {

    // ==========================
    // GET RESERVATIONS
    // ==========================

    async fetchReservations() {

      try {

        const response = await axios.get(

          'http://localhost:3000/api/reservations/checkin'

        )

        this.reservations = response.data

      }

      catch (error) {

        console.error(

          'Erreur chargement réservations :',
          error

        )

      }

    },

    // ==========================
    // CONFIRM CHECK-IN
    // ==========================

    async confirmCheckIn(id) {

      try {

        await axios.put(

          `http://localhost:3000/api/reservations/checkin/${id}`

        )

        // Refresh table
        this.fetchReservations()

      }

      catch (error) {

        console.error(

          'Erreur confirmation check-in :',
          error

        )

      }

    },

    // ==========================
    // FORMAT DATE
    // ==========================

    formatDate(date) {

      return new Date(date)
        .toLocaleDateString('fr-FR')

    }

  }

}

</script>

