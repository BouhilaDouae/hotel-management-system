<template>

  <div class="details-page">

    <h1>Détails Utilisateur</h1>

    <!-- LOADING -->
    <div v-if="loading" class="loading">

      Chargement...

    </div>

    <!-- USER DETAILS -->
    <div
      class="card"
      v-if="user"
    >

      <p>
        <strong>ID :</strong>
        {{ user.id }}
      </p>

      <p>
        <strong>Nom :</strong>
        {{ user.nom }}
      </p>

      <p>
        <strong>Prénom :</strong>
        {{ user.prenom }}
      </p>

      <p>
        <strong>Rôle :</strong>
        {{ role }}
      </p>

      <p>
        <strong>Active :</strong>

        {{ user.active ? 'Oui' : 'Non' }}

      </p>

    </div>

    <!-- ERROR -->
    <div
      v-if="error"
      class="error"
    >

      {{ error }}

    </div>

  </div>

</template>

<script>

import axios from "axios";

export default {

  name: "VoirPlus",

  data() {

    return {

      user: null,
      role: '',
      loading: true,
      error: ''

    };

  },

  async mounted() {

    try {

      // RECUPERER PARAMS URL

      const id = this.$route.params.id;

      const role = this.$route.params.role;

      this.role = role;

      console.log("ID :", id);

      console.log("ROLE :", role);

      // APPEL API

      const response = await axios.get(

        `http://localhost:3000/api/users/${id}/${role}`

      );

      console.log(response.data);

      // STOCKER USER

      this.user = response.data;

    }

    catch (error) {

      console.log(error);

      this.error = 'Erreur lors du chargement des données ❌';

    }

    finally {

      this.loading = false;

    }

  }

};

</script>

