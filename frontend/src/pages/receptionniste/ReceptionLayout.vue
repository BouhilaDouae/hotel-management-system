<template>

  <div class="admin-container">

    <!-- SIDEBAR -->
    <div class="sidebar">

      <h1 class="logo">DAR LKBIRA</h1>
      <router-link
        to="/reception/Dashboard"
        class="link"
      >
        Dashboard
      </router-link>

      <router-link
        to="/reception/reservations"
        class="link"
      >
        Réservations
      </router-link>

      <router-link
        to="/reception/factures"
        class="link"
      >
        Factures
      </router-link>

      <router-link
        to="/reception/checkin"
        class="link"
      >
        Check-In
      </router-link>

      <router-link
        to="/reception/checkout"
        class="link"
      >
        Check-Out
      </router-link>

      

    </div>

    <!-- MAIN -->
    <div class="main-content">

      <!-- TOPBAR -->
      <div class="topbar">

        <button
          class="logout-btn"
          @click="logout"
        >
          Déconnexion
        </button>

      </div>

      <!-- CONTENU -->
      <div class="content">

        <router-view />

      </div>

    </div>

  </div>

</template>

<script setup>

import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {

  localStorage.removeItem('token')

  localStorage.removeItem('role')

  localStorage.removeItem('isAuthenticated')

  router.push('/')

}

</script>
