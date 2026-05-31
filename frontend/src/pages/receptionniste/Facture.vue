<template>
  <div class="factures-page">

    <!-- HEADER -->

    <div class="page-header">

      <h1>
        Gestion des Factures
      </h1>

    </div>

    <!-- TABLE -->

    <div class="table-container">

      <table class="factures-table">

        <thead>

          <tr>

            <th>Client</th>

            <th>Chambre</th>

            <th>Type</th>

            <th>Montant</th>

            <th>Date</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="facture in factures"
            :key="facture.id"
          >

            <!-- CLIENT -->

            <td>

              {{ facture.nom }}
              {{ facture.prenom }}

            </td>

            <!-- ROOM -->

            <td>

              Chambre {{ facture.chambre }}

            </td>

            <!-- TYPE -->

            <td>

              <span
                :class="[

                  'type-badge',

                  facture.type === 'penalite'
                  ? 'penalite'
                  : 'reservation'

                ]"
              >

                {{ facture.type }}

              </span>

            </td>

            <!-- PRICE -->

            <td>

              {{ facture.montant }} DH

            </td>

            <!-- DATE -->

            <td>

              {{ formatDate(facture.created_at) }}

            </td>

            <!-- ACTION -->

            <td>

              <button
                class="details-btn"
                @click="showFactureDetails(facture.id)"
              >

                Voir Facture

              </button>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <!-- FACTURE MODAL -->

    <div
      v-if="selectedFacture"
      class="modal-overlay"
    >

      <div class="facture-modal">

        <!-- CLOSE -->

        <button
          class="close-btn"
          @click="selectedFacture = null"
        >

          ✕

        </button>

        <!-- TITLE -->

        <h2>
          Détails Facture
        </h2>

        <!-- CLIENT -->

        <div class="facture-section">

          <p>
            <strong>Client :</strong>

            {{ selectedFacture.nom }}
            {{ selectedFacture.prenom }}
          </p>

          <p>
            <strong>Chambre :</strong>

            {{ selectedFacture.chambre }}
          </p>

          <p>
            <strong>Type Chambre :</strong>

            {{ selectedFacture.type_chambre }}
          </p>

        </div>

        <!-- DATES -->

        <!-- DATES -->

        <div class="facture-section">

  <p>
    <strong>Date arrivée :</strong>
    {{ formatDate(selectedFacture.date_arrivee) }}
  </p>

  <p>
    <strong>Date départ :</strong>
    {{ formatDate(selectedFacture.date_depart) }}
  </p>

  <p>
    <strong>Nombre de jours :</strong>
    {{ selectedFacture.nb_jours }}
  </p>

  <p>
    <strong>Remise appliquée :</strong>
    {{ selectedFacture.remise || 0 }} DH
  </p>

</div>

        <!-- ACTIVITIES -->

        <div class="facture-section">

          <h3>
            Activités
          </h3>

          <ul>

            <li v-if="selectedFacture.spa">

              Spa : +200 DH

            </li>

            <li v-if="selectedFacture.yoga">

              Yoga : +100 DH

            </li>

            <li v-if="selectedFacture.night_club">

              Night Club : +300 DH

            </li>

            <li v-if="selectedFacture.baby_sitting">

              Baby Sitting : +150 DH

            </li>

            <li
              v-if="

                !selectedFacture.spa &&
                !selectedFacture.yoga &&
                !selectedFacture.night_club &&
                !selectedFacture.baby_sitting

              "
            >

              Aucune activité

            </li>

          </ul>

        </div>
        <!-- TARIFICATION -->

<div class="facture-section">

  <h3>
    Tarification
  </h3>

  <p>
    <strong>Prix chambre / nuit :</strong>
    {{ selectedFacture.prix_par_nuit }} DH
  </p>

  <p>
    <strong>Remise appliquée :</strong>
    {{ selectedFacture.remise || 0 }} DH
  </p>

</div>

        <!-- FACTURE TYPE -->

        <div class="facture-section">

          <p>

            <strong>Type Facture :</strong>

            <span
              :class="[

                'type-badge',

                selectedFacture.type === 'penalite'
                ? 'penalite'
                : 'reservation'

              ]"
            >

              {{ selectedFacture.type }}

            </span>

          </p>

        </div>

        <!-- DESCRIPTION -->

        <div class="facture-section">

          <p>

            <strong>Description :</strong>

          </p>

          <p>

            {{ selectedFacture.description }}

          </p>

        </div>

        <!-- TOTAL -->

        <div class="total-box">

          TOTAL :

          {{ selectedFacture.montant }} DH

        </div>

      </div>

    </div>

  </div>
</template>

<script>
import axios from 'axios'

export default {

  name: 'Factures',

  data() {

    return {

      factures: [],

      selectedFacture: null

    }

  },

  mounted() {

    this.loadFactures()

  },

  methods: {

    // ==========================
    // LOAD FACTURES
    // ==========================

    async loadFactures() {

      try {

        const response = await axios.get(

          'http://localhost:3000/api/factures'

        )

        this.factures = response.data

      }

      catch (error) {

        console.error(error)

      }

    },

    // ==========================
    // SHOW DETAILS
    // ==========================

    async showFactureDetails(id) {

      try {

        const response = await axios.get(

          `http://localhost:3000/api/factures/${id}`

        )

        this.selectedFacture = response.data

      }

      catch (error) {

        console.error(error)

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

