<template>

  <div class="page-wrapper">

    <div class="add-user-page">

      <h1>Ajouter un Utilisateur</h1>

      <form
        class="form"
        @submit.prevent="ajouterUser"
      >

        <!-- NOM -->
        <div class="input-group">

          <label>Nom</label>

          <input
            v-model="form.nom"
            type="text"
            placeholder="Entrer le nom"
            required
          />

        </div>

        <!-- PRENOM -->
        <div class="input-group">

          <label>Prénom</label>

          <input
            v-model="form.prenom"
            type="text"
            placeholder="Entrer le prénom"
            required
          />

        </div>

        <!-- EMAIL -->
        <div class="input-group">

          <label>Email</label>

          <input
            v-model="form.email"
            type="email"
            placeholder="Entrer l'email"
            required
          />

        </div>

        <!-- PASSWORD -->
        <div class="input-group">

          <label>Mot de passe</label>

          <input
            v-model="form.password"
            type="password"
            placeholder="Entrer le mot de passe"
            required
          />

        </div>

        <!-- ROLE -->
        <div class="input-group">

          <label>Rôle</label>

          <select
            v-model="form.role"
            required
          >

            <option disabled value="">
              Choisir un rôle
            </option>

            <option value="admin">
              Admin
            </option>

            <option value="receptionniste">
              Réceptionniste
            </option>

          </select>

        </div>

        <!-- BUTTON -->
        <button
          type="submit"
          class="btn-add"
        >

          Ajouter

        </button>

      </form>

    </div>

  </div>

</template>

<script>

import axios from 'axios';
import Swal from 'sweetalert2';

export default {

  name: 'AjouterUser',

  data() {

    return {

      form: {

        nom: '',
        prenom: '',
        email: '',
        password: '',
        role: ''

      }

    };

  },

  methods: {

    async ajouterUser() {

      try {

        const response = await axios.post(

          'http://localhost:3000/api/users/add',

          this.form

        );

        console.log(response.data);

        await Swal.fire({

          icon: 'success',

          title: 'Succès',

          text: 'Utilisateur ajouté avec succès !',

          confirmButtonColor: '#14b8a6'

        });

        // Réinitialiser le formulaire

        this.form = {

          nom: '',
          prenom: '',
          email: '',
          password: '',
          role: ''

        };

        // Redirection

        this.$router.push('/admin/users');

      }

      catch (error) {

        console.log(error);

        if (error.response) {

          Swal.fire({

            icon: 'error',

            title: 'Erreur',

            text: error.response.data.message,

            confirmButtonColor: '#ef4444'

          });

        }

        else {

          Swal.fire({

            icon: 'error',

            title: 'Erreur serveur',

            text: 'Une erreur est survenue.',

            confirmButtonColor: '#ef4444'

          });

        }

      }

    }

  }

};

</script>

