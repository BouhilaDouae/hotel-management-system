<template>

  <div class="users-page">

    <!-- HEADER -->
    <div class="page-header">

      <h1>Gestion des Utilisateurs</h1>

      <!-- BUTTON ADD USER -->
      <button
        class="add-btn"
        @click="goToAddUser"
      >

        + Ajouter User

      </button>

    </div>

    <!-- TABLE -->
    <div class="table-container">

      <table>

        <thead>

          <tr>

            <th>Nom</th>

            <th>Prénom</th>

            <th>Rôle</th>

            <th>Active</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="user in users"
            :key="`${user.role}-${user.id}`"
          >

            <!-- NOM -->
            <td>{{ user.nom }}</td>

            <!-- PRENOM -->
            <td>{{ user.prenom }}</td>

            <!-- ROLE -->
            <td>

              <span
                class="role"
                :class="user.role"
              >

                {{ user.role }}

              </span>

            </td>

            <!-- STATUS -->
            <td>

              <span
                class="status"
                :class="user.active ? 'active' : 'inactive'"
              >

                {{ user.active ? 'Oui' : 'Non' }}

              </span>

            </td>

            <!-- ACTIONS -->
            <td class="actions-cell">

              <!-- DETAILS -->
              <button
                class="details-btn"
                @click="voirDetails(user.id, user.role)"
              >

                Voir Plus

              </button>

              <!-- DELETE -->
              <button
                class="delete-btn"
                @click="supprimerUser(user.id, user.role)"
              >

                Supprimer

              </button>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

  </div>

</template>

<script>

import axios from 'axios';

import Swal from 'sweetalert2';

export default {

  name: 'GestionUsers',

  data() {

    return {

      users: []

    };

  },

  methods: {

    // =========================
    // RECUPERER USERS
    // =========================

    async getUsers() {

      try {

        const response = await axios.get(

          'http://localhost:3000/api/users'

        );

        console.log(response.data);

        this.users = response.data;

      }

      catch (error) {

        console.log(error);

        Swal.fire({

          icon: 'error',

          title: 'Erreur',

          text: 'Erreur lors du chargement des utilisateurs ❌',

          confirmButtonColor: '#ef4444'

        });

      }

    },


    // =========================
    // DETAILS USER
    // =========================

    voirDetails(id, role) {

      this.$router.push(`/admin/user/${id}/${role}`);

    },


    // =========================
    // AJOUT USER
    // =========================

    goToAddUser() {

      this.$router.push('/admin/users/add');

    },


    // =========================
    // SUPPRIMER USER
    // =========================

    async supprimerUser(id, role) {

      const result = await Swal.fire({

        title: 'Supprimer utilisateur ?',

        text: 'Êtes-vous sûr de vouloir supprimer cet utilisateur ?',

        icon: 'warning',

        showCancelButton: true,

        confirmButtonColor: '#ef4444',

        cancelButtonColor: '#6b7280',

        confirmButtonText: 'Oui',

        cancelButtonText: 'Annuler'

      });

      // SI ANNULER

      if (!result.isConfirmed) return;

      try {

        await axios.delete(

          `http://localhost:3000/api/users/${id}/${role}`

        );

        Swal.fire({

          icon: 'success',

          title: 'Succès',

          text: 'Utilisateur supprimé avec succès ✅',

          confirmButtonColor: '#14b8a6'

        });

        // REFRESH TABLE

        this.getUsers();

      }

      catch (error) {

        console.log(error);

        Swal.fire({

          icon: 'error',

          title: 'Erreur',

          text: 'Erreur lors de la suppression ❌',

          confirmButtonColor: '#ef4444'

        });

      }

    }

  },


  // =========================
  // AU CHARGEMENT PAGE
  // =========================

  mounted() {

    this.getUsers();

  }

};

</script>