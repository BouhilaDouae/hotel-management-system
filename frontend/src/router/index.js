import { createRouter, createWebHistory } from 'vue-router'

// ==========================
// PAGES PRINCIPALES
// ==========================

import LoginPage from '../pages/LoginPage.vue'
import ClientPortal from '../pages/ClientPortal.vue'

// ==========================
// ADMIN PAGES
// ==========================

import AdminLayout from '../pages/admin/AdminLayout.vue'

import GestionUsers from '../pages/admin/GestionUsers.vue'

import GestionChambres from '../pages/admin/GestionChambres.vue'

import VoirPlus from '../pages/admin/VoirPlus.vue'

import AjouterUser from '../pages/admin/AjouterUser.vue'

// ==========================
// RECEPTIONNISTE PAGES
// ==========================

import ReceptionLayout from '../pages/receptionniste/ReceptionLayout.vue'

import DashboardReception from '../pages/receptionniste/DashboardReception.vue'

import Reservation from '../pages/receptionniste/Reservation.vue'

import Facture from '../pages/receptionniste/Facture.vue'

import CheckIn from '../pages/receptionniste/CheckIn.vue'

import CheckOut from '../pages/receptionniste/CheckOut.vue'

// ==========================
// ROUTES
// ==========================

const routes = [

  // ==========================
  // LOGIN
  // ==========================

  {
    path: '/',
    component: LoginPage
  },
  {
  path: '/client',
  component: ClientPortal
},

  // ==========================
  // RECEPTIONNISTE
  // ==========================

  {
    path: '/reception',

    component: ReceptionLayout,

    redirect: '/reception/dashboard',

    children: [

      // DASHBOARD

      {
        path: 'dashboard',
        component: DashboardReception
      },

      // RESERVATIONS

      {
        path: 'reservations',
        component: Reservation
      },

      // FACTURES

      {
        path: 'factures',
        component: Facture
      },

      // CHECK IN

      {
        path: 'checkin',
        component: CheckIn
      },

      // CHECK OUT

      {
        path: 'checkout',
        component: CheckOut
      }

    ]

  },

  // ==========================
  // ADMIN
  // ==========================

  {
    path: '/admin',

    component: AdminLayout,

    redirect: '/admin/users',

    children: [

      // USERS

      {
        path: 'users',
        component: GestionUsers
      },

      // AJOUT USER

      {
        path: 'users/add',
        component: AjouterUser
      },

      // CHAMBRES

      {
        path: 'chambres',
        component: GestionChambres
      },

      // DETAILS USER

      {
        path: 'user/:id/:role',
        component: VoirPlus
      }

    ]

  }

]

// ==========================
// CREATE ROUTER
// ==========================

const router = createRouter({

  history: createWebHistory(),

  routes

})

// ==========================
// PROTECTION ROUTES
// ==========================

router.beforeEach((to, from, next) => {

  const token =
  localStorage.getItem('token')

  const role =
  localStorage.getItem('role')

  const isAuthenticated =
  localStorage.getItem('isAuthenticated')

  // ==========================
  // ADMIN
  // ==========================

  if (to.path.startsWith('/admin')) {

    if (!token || !isAuthenticated) {

      return next('/')

    }

    if (role !== 'admin') {

      return next('/')

    }

  }

  // ==========================
  // RECEPTIONNISTE
  // ==========================

  if (to.path.startsWith('/reception')) {

    if (!token || !isAuthenticated) {

      return next('/')

    }

    if (role !== 'receptionniste') {

      return next('/')

    }

  }

  next()

})

// ==========================
// EXPORT
// ==========================

export default router