<template>

  <div class="client-page">

    <div class="client-card">

      <h1>Espace Client</h1>

      <!-- RECHERCHE CIN -->

      <div class="search-box">

        <input
          v-model="cin"
          type="text"
          placeholder="Saisir votre CIN"
        />

        <button @click="rechercherClient">
          Rechercher
        </button>

      </div>

      <!-- INFOS CLIENT -->

      <div
        v-if="client"
        class="section"
      >

        <h2>Informations Client</h2>

        <p><strong>Nom :</strong> {{ client.nom }}</p>
        <p><strong>Prénom :</strong> {{ client.prenom }}</p>
        <p><strong>CIN :</strong> {{ client.cin }}</p>
        <p><strong>Email :</strong> {{ client.email }}</p>
        <p><strong>Téléphone :</strong> {{ client.telephone }}</p>
        <p><strong>Adresse :</strong> {{ client.adresse }}</p>

      </div>

      <!-- RESERVATION -->

      <div
        v-if="client"
        class="section"
      >

        <h2>Réservation</h2>

        <p>
          <strong>Numéro Chambre :</strong>
          {{ client.numero_chambre }}
        </p>

        <p>
          <strong>Type Chambre :</strong>
          {{ client.type_chambre }}
        </p>

        <p>
          <strong>Date Arrivée :</strong>
          {{ formatDate(client.date_arrivee) }}
        </p>

        <p>
          <strong>Date Départ :</strong>
          {{ formatDate(client.date_depart) }}
        </p>

      </div>

      <!-- FACTURES -->

      <div
        v-if="factures.length"
        class="section"
      >

        <h2>Historique des Factures</h2>

        <div
          v-for="facture in factures"
          :key="facture.id"
          class="facture-item"
        >

          <span>

            {{ facture.montant }} DH

          </span>

          <button
            @click="voirDetails(facture.id)"
          >
            Voir détail
          </button>

        </div>

      </div>

      <!-- DETAIL FACTURE -->

      <div
        v-if="factureDetails"
        class="section"
      >

        <h2>Détail Facture</h2>

        <p>
          <strong>Type :</strong>
          {{ factureDetails.type }}
        </p>

        <p>
          <strong>Montant :</strong>
          {{ factureDetails.montant }} DH
        </p>

        <p>
          <strong>Description :</strong>
          {{ factureDetails.description }}
        </p>

        <p>
          <strong>Date :</strong>
          {{ formatDate(factureDetails.created_at) }}
        </p>

        <hr>

        <p>
          <strong>Chambre :</strong>
          {{ factureDetails.chambre }}
        </p>

        <p>
          <strong>Type Chambre :</strong>
          {{ factureDetails.type_chambre }}
        </p>

        <p>
          <strong>Nombre de jours :</strong>
          {{ factureDetails.nb_jours }}
        </p>

      </div>

    </div>

  </div>

</template>

<script>

import Swal from 'sweetalert2'

import {

  getClientByCin,
  getFacturesByCin,
  getFactureDetails

} from '../services/clientService'

export default {

  name: 'ClientPortal',

  data() {

    return {

      cin: '',
      client: null,
      factures: [],
      factureDetails: null

    }

  },

  methods: {

    async rechercherClient() {

      try {

        this.factureDetails = null

        this.client =
        await getClientByCin(this.cin)

        this.factures =
        await getFacturesByCin(this.cin)

      }

      catch (error) {

        console.log(error)

        this.client = null

        this.factures = []

        Swal.fire({

          icon: 'error',
          title: 'Erreur',
          text: 'Aucun client trouvé avec ce CIN'

        })

      }

    },

    async voirDetails(id) {

      try {

        this.factureDetails =
        await getFactureDetails(id)

      }

      catch (error) {

        console.log(error)

      }

    },

    formatDate(date) {

      if (!date) return '-'

      return new Date(date)
        .toLocaleDateString('fr-FR')

    }

  }

}

</script>

