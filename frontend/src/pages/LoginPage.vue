<template>

  <div class="login-page">

    <div class="page-container">

      <div class="login-card">

        <!-- LOGO -->
        <div class="logo-box">
          🏢
        </div>

        <!-- HEADER -->
        <div class="header">

          <h1 class="main-title">
            DAR LKBIRA
          </h1>

          <p class="subtitle">
            Gestion Hôtelière
          </p>

        </div>

        <!-- WELCOME -->
        <div class="welcome-section">

          <h2 class="welcome-title">
            Bienvenue
          </h2>

          <p class="welcome-text">
            Connectez-vous pour accéder au portail
          </p>

        </div>

        <!-- FORM -->
        <form
          class="login-form"
          @submit.prevent="handleLogin"
        >

          <!-- EMAIL -->
          <div class="form-group">

            <label class="form-label">
              Email
            </label>

            <div class="input-group">

              <span class="input-icon">
                👤
              </span>

              <input
                type="email"
                placeholder="votre email"
                class="form-input"
                v-model="email"
                required
              />

            </div>

          </div>

          <!-- PASSWORD -->
          <div class="form-group">

            <div class="password-row">

              <label class="form-label">
                Mot de passe
              </label>

            </div>

            <div class="input-group">

              <span class="input-icon">
                🔒
              </span>

              <input
                type="password"
                placeholder="••••••••"
                class="form-input"
                v-model="password"
                required
              />

            </div>

          </div>

          <!-- BUTTON -->
          <button
            type="submit"
            class="login-btn"
            :disabled="loading"
          >

            {{ loading ? "Connexion..." : "Se connecter →" }}

          </button>

        </form>

        <!-- FOOTER -->
        <div class="footer">

  <a
    href="#"
    @click.prevent="goToClientPortal"
  >
    Espace client
  </a>

</div>

      </div>

    </div>

  </div>

</template>

<script>

import Swal from 'sweetalert2';

import {

  adminLogin,
  receptionLogin

} from '../services/authService';

export default {

  name: "LoginPage",

  data() {

    return {

      email: '',
      password: '',
      loading: false

    };

  },

  methods: {
    goToClientPortal() {

  this.$router.push('/client')

},
    async handleLogin() {

      this.loading = true;

      try {

        // =========================
        // ADMIN LOGIN
        // =========================

        try {

          const data = await adminLogin(

            this.email,
            this.password

          );

          // SAVE TOKEN
          localStorage.setItem(

            'token',
            data.token

          );

          // SAVE ROLE
          localStorage.setItem(

            'role',
            'admin'

          );

          // AUTH
          localStorage.setItem(

            'isAuthenticated',
            'true'

          );

          // SUCCESS ALERT
          await Swal.fire({

            icon: 'success',

            title: 'Succès',

            text: 'Connexion administrateur réussie !',

            confirmButtonText: 'OK',

            confirmButtonColor: '#14b8a6',

            background: '#ffffff',

            color: '#444'

          });

          // REDIRECT
          this.$router.replace('/admin');

          return;

        }

        catch (adminError) {

          console.log('Pas admin');

        }

        // =========================
        // RECEPTION LOGIN
        // =========================

        try {

          const data = await receptionLogin(

            this.email,
            this.password

          );

          // SAVE TOKEN
          localStorage.setItem(

            'token',
            data.token

          );

          // SAVE ROLE
          localStorage.setItem(

            'role',
            'receptionniste'

          );

          // AUTH
          localStorage.setItem(

            'isAuthenticated',
            'true'

          );

          // SUCCESS ALERT
          await Swal.fire({

            icon: 'success',

            title: 'Succès',

            text: 'Connexion réceptionniste réussie !',

            confirmButtonText: 'OK',

            confirmButtonColor: '#14b8a6',

            background: '#ffffff',

            color: '#444'

          });

          // REDIRECT
          this.$router.replace('/reception');

          return;

        }

        catch (receptionError) {

          console.log('Pas réceptionniste');

        }

        // =========================
        // ERROR LOGIN
        // =========================

        Swal.fire({

          icon: 'error',

          title: 'Erreur',

          text: 'Email ou mot de passe incorrect ❌',

          confirmButtonText: 'OK',

          confirmButtonColor: '#ef4444',

          background: '#ffffff',

          color: '#444'

        });

      }

      catch (error) {

        console.log(error);

        Swal.fire({

          icon: 'error',

          title: 'Erreur',

          text: 'Erreur serveur ❌',

          confirmButtonText: 'OK',

          confirmButtonColor: '#ef4444',

          background: '#ffffff',

          color: '#444'

        });

      }

      finally {

        this.loading = false;

      }

    }

  }

}

</script>