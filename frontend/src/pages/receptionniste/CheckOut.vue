<template>
  <div class="checkout-page">

    <div class="page-header">
      <h1>Check-Out Clients</h1>
    </div>

    <div class="table-container">

      <table class="reservation-table">

        <thead>
          <tr>

            <th>Client</th>
            <th>Chambre</th>
            <th>Date arrivée</th>
            <th>Date départ</th>
            <th>Check-Out</th>
            <th>Actions</th>

          </tr>
        </thead>

        <tbody>

          <tr
            v-for="reservation in reservations"
            :key="reservation.id"
          >

            <!-- CLIENT -->

            <td>

              {{ reservation.nom }}
              {{ reservation.prenom }}

            </td>

            <!-- ROOM -->

            <td>

              Chambre {{ reservation.chambre }}

            </td>

            <!-- CHECK-IN DATE -->

            <td>

              {{ formatDate(reservation.date_arrivee) }}

            </td>

            <!-- CHECK-OUT DATE -->

            <td>

              {{ formatDate(reservation.date_depart) }}

            </td>

            <!-- STATUS -->

            <td>

              <span
                :class="[

                  'status-badge',

                  reservation.checkout_status === 'checked_out'
                    ? 'checked_out'
                    : 'pending'

                ]"
              >

                {{

                  reservation.checkout_status === 'checked_out'
                    ? 'Check-Out effectué'
                    : 'En attente'

                }}

              </span>

            </td>

            <!-- ACTIONS -->

            <td class="actions">

              <!-- CHECKOUT BUTTON -->

              <button
                v-if="reservation.checkout_status !== 'checked_out'"
                class="checkout-btn"
                @click="confirmCheckout(reservation.id)"
              >
                Confirmer Check-Out
              </button>

              <span
                v-else
                class="done-text"
              >
                ✔ Terminé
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

  name: 'CheckOut',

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
    // GET CHECKOUT RESERVATIONS
    // ==========================

    async fetchReservations() {

      try {

        const response = await axios.get(

          'http://localhost:3000/api/reservations/checkout'

        )

        this.reservations = response.data

      }

      catch (error) {

        console.error(

          'Erreur chargement checkout :',
          error

        )

      }

    },

    // ==========================
    // CONFIRM CHECKOUT
    // ==========================

    async confirmCheckout(id) {

      try {

        await axios.put(

          `http://localhost:3000/api/reservations/checkout/${id}`

        )

        // refresh table
        this.fetchReservations()

      }

      catch (error) {

        console.error(

          'Erreur confirmation checkout :',
          error

        )

      }

    },

    // ==========================
    // GO TO FACTURE PAGE
    // ==========================

    goToFacture(id) {

      this.$router.push(

        `/reception/factures/${id}`

      )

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

