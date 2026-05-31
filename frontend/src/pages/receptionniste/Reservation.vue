<template>

  <div class="reservation-page">

    <!-- HEADER -->

    <div class="page-header">

      <h1>
        Gestion des Réservations
      </h1>

      <div class="header-buttons">

        <button
          class="client-btn"
          @click="showClientModal = true"
        >
          + Créer Client
        </button>

        <button
          class="reservation-btn"
          @click="openReservationModal"
        >
          + Nouvelle Réservation
        </button>

      </div>

    </div>

    <!-- CLIENTS -->

    <div class="table-container">

      <div class="table-header-search">
        <h2 class="section-title">
          Liste des Clients
        </h2>
        
        <!-- BARRE DE RECHERCHE CLIENT -->
        <input
          type="text"
          class="search-input"
          placeholder="Rechercher par nom, CIN ou téléphone..."
          v-model="searchQuery"
          @input="handleSearch"
        />
      </div>

      <table class="table">

        <thead>

          <tr>

            <th>Nom</th>
            <th>Prénom</th>
            <th>CIN</th>
            <th>Téléphone</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="client in clients"
            :key="client.id"
          >

            <td>{{ client.nom }}</td>

            <td>{{ client.prenom }}</td>

            <td>{{ client.cin }}</td>

            <td>{{ client.telephone }}</td>

            <td>

              <button
                class="voir-btn"
                @click="consulterClient(client)"
              >
                Consulter
              </button>

            </td>

          </tr>

          <!-- Message si aucun client trouvé -->
          <tr v-if="clients.length === 0">
            <td colspan="5" class="no-data">Aucun client trouvé</td>
          </tr>

        </tbody>

      </table>

    </div>

    <!-- RESERVATIONS -->

    <div class="table-container">

      <h2 class="section-title">
        Liste des Réservations
      </h2>

      <table class="table">

        <thead>

          <tr>

            <th>Client</th>
            <th>Chambre</th>
            <th>Date Arrivée</th>
            <th>Date Départ</th>
            <th>Statut</th>
            <th>Remise</th>
            <th>Actions</th>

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
              {{ reservation.chambre }}
            </td>

            <td>
              {{ formatDate(reservation.date_arrivee) }}
            </td>

            <td>
              {{ formatDate(reservation.date_depart) }}
            </td>

            <td>

              <span class="status">

                {{ reservation.statut }}

              </span>

            </td>
            <td>
                {{ reservation.remise || 0 }} DH
            </td>

            <td>

              <button
                class="voir-btn"
                @click="voirReservation(reservation)"
              >
                Voir Plus
              </button>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <!-- MODAL CLIENT -->

    <div
      v-if="showClientModal"
      class="modal-overlay"
    >

      <div class="modal">

        <h2>
          Créer Client
        </h2>

        <form
          class="form"
          @submit.prevent="createClient"
        >

          <input
            type="text"
            placeholder="Nom"
            v-model="clientForm.nom"
            required
          >

          <input
            type="text"
            placeholder="Prénom"
            v-model="clientForm.prenom"
            required
          >

          <input
            type="text"
            placeholder="CIN"
            v-model="clientForm.cin"
            required
          >

          <input
            type="text"
            placeholder="Adresse"
            v-model="clientForm.adresse"
          >

          <input
            type="email"
            placeholder="Email"
            v-model="clientForm.email"
          >

          <input
            type="text"
            placeholder="Téléphone"
            v-model="clientForm.telephone"
            required
          >

          <div class="modal-buttons">

            <button
              type="submit"
              class="save-btn"
            >
              Enregistrer
            </button>

            <button
              type="button"
              class="close-btn"
              @click="showClientModal = false"
            >
              X
            </button>

          </div>

        </form>

      </div>

    </div>

    <!-- MODAL RESERVATION -->

    <div
      v-if="showReservationModal"
      class="modal-overlay"
    >

      <div class="modal reservation-modal">

        <h2>

          {{ isEditing
            ? 'Modifier Réservation'
            : 'Nouvelle Réservation'
          }}

        </h2>

        <form
          class="form"
          @submit.prevent="saveReservation"
        >

          <select
            v-model="reservationForm.client_id"
            required
          >

            <option disabled value="">
              Sélectionner Client
            </option>

            <option
              v-for="client in clients"
              :key="client.id"
              :value="client.id"
            >

              {{ client.nom }}
              {{ client.prenom }}

            </option>

          </select>

          <select
            v-model="reservationForm.type"
            required
          >

            <option disabled value="">
              Type Chambre
            </option>

            <option value="simple">
              simple
            </option>

            <option value="double">
              double
            </option>

            <option value="duplex">
              duplex
            </option>

          </select>

          <input
            type="number"
            placeholder="Nombre Personnes"
            v-model="reservationForm.nb_personnes"
            required
          >

          <input
            type="date"
            v-model="reservationForm.date_arrivee"
            required
          >
          <input
           type="number"
           min="0"
           placeholder="Remise (DH)"
           v-model="reservationForm.remise"
          >

          <input
            type="date"
            v-model="reservationForm.date_depart"
            required
          >

          <button
            type="button"
            class="load-btn"
            @click="getChambresDisponibles"
          >
            Voir Chambres Disponibles
          </button>

          <select
            v-model="reservationForm.chambre_id"
            required
          >

            <option disabled value="">
              Chambre Disponible
            </option>

            <option
              v-for="chambre in chambres"
              :key="chambre.id"
              :value="chambre.id"
            >

              Chambre {{ chambre.numero }}
              -
              {{ chambre.type }}
              -
              {{ chambre.capacite }} personnes

            </option>

          </select>

          <div class="services">

            <label>
              <input
                type="checkbox"
                v-model="reservationForm.spa"
              >
              Spa
            </label>

            <label>
              <input
                type="checkbox"
                v-model="reservationForm.night_club"
              >
              Night Club
            </label>

            <label>
              <input
                type="checkbox"
                v-model="reservationForm.yoga"
              >
              Yoga
            </label>

            <label>
              <input
                type="checkbox"
                v-model="reservationForm.baby_sitting"
              >
              Baby Sitting
            </label>

          </div>

          <div class="modal-buttons">

            <button
              type="submit"
              class="save-btn"
            >
              {{ isEditing ? 'Modifier' : 'Réserver' }}
            </button>

            <button
              type="button"
              class="close-btn"
              @click="showReservationModal = false"
            >
              X
            </button>

          </div>

        </form>

      </div>

    </div>

    <!-- DETAILS RESERVATION -->

    <div
      v-if="selectedReservation"
      class="modal-overlay"
    >

      <div class="modal">

        <h2>
          Détails Réservation
        </h2>

        <div class="details">

          <p>
            <strong>Client :</strong>

            {{ selectedReservation.nom }}
            {{ selectedReservation.prenom }}
          </p>

          <p>
            <strong>Chambre :</strong>

            {{ selectedReservation.chambre }}
          </p>

          <p>
            <strong>Date Arrivée :</strong>

            {{ formatDate(selectedReservation.date_arrivee) }}
          </p>

          <p>
            <strong>Date Départ :</strong>

            {{ formatDate(selectedReservation.date_depart) }}
          </p>

          <p>
            <strong>Statut :</strong>

            {{ selectedReservation.statut }}
          </p>
          <p>
            <strong>Remise :</strong>
            {{ selectedReservation.remise || 0 }} DH
          </p>

        </div>

        <div class="modal-buttons">

          <button
            class="modifier-btn"
            @click="modifierReservation(selectedReservation)"
          >
            Modifier
          </button>

          <button
            class="annuler-btn"
            @click="annulerReservation(selectedReservation.id)"
          >
            Annuler
          </button>

          <button
            class="close-btn"
            @click="selectedReservation = null"
          >
            X
          </button>

        </div>

      </div>

    </div>

  </div>

</template>

<script setup>

import { ref, onMounted } from 'vue'
import axios from 'axios'
import Swal from 'sweetalert2'

// STATES

const showClientModal = ref(false)
const showReservationModal = ref(false)

const clients = ref([])
const reservations = ref([])
const chambres = ref([])

const selectedReservation = ref(null)

const isEditing = ref(false)
const editingReservationId = ref(null)

// SEARCH STATE
const searchQuery = ref('')

// CLIENT FORM

const clientForm = ref({

  nom: '',
  prenom: '',
  cin: '',
  adresse: '',
  email: '',
  telephone: ''

})

// RESERVATION FORM

const reservationForm = ref({

  client_id: '',
  type: '',
  nb_personnes: '',
  date_arrivee: '',
  date_depart: '',
  chambre_id: '',
  spa: false,
  night_club: false,
  yoga: false,
  baby_sitting: false,
  remise: 0

})

// FORMAT DATE

const formatDate = (date) => {

  if (!date) return ''

  return new Date(date)
    .toLocaleDateString('fr-FR')

}

// LOAD CLIENTS (Supporte maintenant le paramètre optionnel 'q')

const loadClients = async () => {

  try {

    const response = await axios.get(
      'http://localhost:3000/api/clients',
      {
        params: searchQuery.value ? { q: searchQuery.value } : {}
      }
    )

    clients.value = response.data

  }

  catch (error) {

    console.log(error)

  }

}

// TRIGGER SEARCH
const handleSearch = () => {
  loadClients()
}

// LOAD RESERVATIONS

const loadReservations = async () => {

  try {

    const response = await axios.get(
      'http://localhost:3000/api/reservations'
    )

    reservations.value = response.data

  }

  catch (error) {

    console.log(error)

  }

}

// CREATE CLIENT

const createClient = async () => {

  try {

    await axios.post(
      'http://localhost:3000/api/clients',
      clientForm.value
    )

    Swal.fire({

      icon: 'success',
      title: 'Client créé avec succès'

    })

    await loadClients()

    showClientModal.value = false

    clientForm.value = {

      nom: '',
      prenom: '',
      cin: '',
      adresse: '',
      email: '',
      telephone: ''

    }

  }

  catch (error) {

    console.log(error)

  }

}

// GET AVAILABLE ROOMS

const getChambresDisponibles = async () => {

  try {

    const response = await axios.get(

      'http://localhost:3000/api/reservations/available/rooms',

      {

        params: {

          type: reservationForm.value.type,
          nb_personnes: reservationForm.value.nb_personnes,
          date_arrivee: reservationForm.value.date_arrivee,
          date_depart: reservationForm.value.date_depart

        }

      }

    )

    chambres.value = response.data

  }

  catch (error) {

    console.log(error)

  }

}

// SAVE RESERVATION

const saveReservation = async () => {

  try {

    if (isEditing.value) {

      await axios.put(

        `http://localhost:3000/api/reservations/${editingReservationId.value}`,

        reservationForm.value

      )

    }

    else {

      await axios.post(

        'http://localhost:3000/api/reservations',

        reservationForm.value

      )

    }

    Swal.fire({

      icon: 'success',
      title: 'Réservation enregistrée'

    })

    await loadReservations()

    chambres.value = []

    showReservationModal.value = false

  }

  catch (error) {

    console.log(error)

  }

}

// OPEN MODAL

const openReservationModal = () => {

  isEditing.value = false

  editingReservationId.value = null

  chambres.value = []

reservationForm.value = {

  client_id: '',
  type: '',
  nb_personnes: '',
  date_arrivee: '',
  date_depart: '',
  chambre_id: '',
  spa: false,
  night_club: false,
  yoga: false,
  baby_sitting: false,
  remise: 0

}

  showReservationModal.value = true

}

// VOIR RESERVATION

const voirReservation = (reservation) => {

  selectedReservation.value = reservation

}

// MODIFY

const modifierReservation = (reservation) => {

  selectedReservation.value = null

  isEditing.value = true

  editingReservationId.value = reservation.id

 reservationForm.value = {

  client_id: reservation.client_id,
  type: reservation.type,
  nb_personnes: reservation.nb_personnes,
  date_arrivee: reservation.date_arrivee?.split('T')[0],
  date_depart: reservation.date_depart?.split('T')[0],
  chambre_id: reservation.chambre_id,
  spa: reservation.spa,
  night_club: reservation.night_club,
  yoga: reservation.yoga,
  baby_sitting: reservation.baby_sitting,
  remise: reservation.remise || 0

}
  showReservationModal.value = true

}

// CANCEL

const annulerReservation = async (id) => {

  try {

    await axios.put(
      `http://localhost:3000/api/reservations/cancel/${id}`
    )

    Swal.fire({

      icon: 'success',
      title: 'Réservation annulée'

    })

    selectedReservation.value = null

    await loadReservations()

  }

  catch (error) {

    console.log(error)

  }

}

// CLIENT DETAILS

const consulterClient = async (client) => {

  try {

    const response = await axios.get(
      `http://localhost:3000/api/clients/${client.id}`
    )

    const clientDetails = response.data

    Swal.fire({

      title:
      `${clientDetails.nom} ${clientDetails.prenom}`,

      html: `

        <p><b>CIN :</b>
        ${clientDetails.cin || '-'}</p>

        <p><b>Téléphone :</b>
        ${clientDetails.telephone || '-'}</p>

        <p><b>Email :</b>
        ${clientDetails.email || '-'}</p>

        <p><b>Adresse :</b>
        ${clientDetails.adresse || '-'}</p>

      `

    })

  }

  catch (error) {

    console.log(error)

  }

}

// MOUNTED

onMounted(() => {

  loadClients()
  loadReservations()

})

</script>

<style scoped>
/* Conteneur du titre et de la recherche */
.table-header-search {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  width: 100%;
}

.section-title {
  margin: 0;
  font-size: 1.5rem;
  color: #333; /* Titre en noir/gris foncé */
}

/* Style de la barre de recherche visible sur fond blanc */
.search-input {
  padding: 10px 15px;
  font-size: 14px;
  border: 1px solid #ced4da; /* Bordure grise claire */
  background-color: #ffffff; /* Fond blanc */
  color: #333333; /* Texte noir */
  border-radius: 6px;
  width: 100%;
  max-width: 300px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

/* Couleur du texte d'aide (placeholder) */
.search-input::placeholder {
  color: #999999;
}

/* Effet au clic (focus) */
.search-input:focus {
  border-color: #3498db; /* Bordure bleue */
  box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
}

.no-data {
  text-align: center;
  color: #777;
  font-style: italic;
  padding: 20px !important;
}
</style>