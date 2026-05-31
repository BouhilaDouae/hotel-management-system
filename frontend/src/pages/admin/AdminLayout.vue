<template>

  <div class="admin-container">

    <!-- SIDEBAR -->
    <aside class="sidebar">

      <h2 class="logo">
         dar lkbira
      </h2>

      <!-- USERS -->
      <router-link
        to="/admin/users"
        class="link"
      >
        Gestion Users
      </router-link>

      <!-- CHAMBRES -->
      <router-link
        to="/admin/chambres"
        class="link"
      >
        Gestion Chambres
      </router-link>

    </aside>

    <!-- MAIN -->
    <div class="main-content">

      <!-- TOPBAR -->
      <header class="topbar">

        <button
          class="logout-btn"
          @click="logout"
        >
          Déconnexion
        </button>

      </header>

      <!-- PAGE CONTENT -->
      <div class="content">

        <router-view />

      </div>

    </div>

  </div>

</template>

<script>

export default {

  name: 'AdminLayout',

  mounted() {

    // =========================
    // PROTECTION ADMIN
    // =========================

    const token = localStorage.getItem('token');

    const role = localStorage.getItem('role');

    const isAuthenticated = localStorage.getItem('isAuthenticated');

    // SI PAS CONNECTÉ
    if (!token || !isAuthenticated) {

      this.$router.replace('/');

    }

    // SI PAS ADMIN
    if (role !== 'admin') {

      this.$router.replace('/');

    }

  },

  methods: {

    // =========================
    // LOGOUT
    // =========================

    logout() {

      // DELETE LOCAL STORAGE
      localStorage.removeItem('token');

      localStorage.removeItem('role');

      localStorage.removeItem('isAuthenticated');

      // REDIRECTION LOGIN
      this.$router.replace('/');

    }

  }

}

</script>

