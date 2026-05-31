<template>

  <div class="dashboard-page">

    <!-- HEADER -->
    <div class="dashboard-header">

      <div>

        <h1>
          Dashboard Hôtel
        </h1>

        <p>
          Vue globale des statistiques de l’hôtel
        </p>

      </div>

    </div>

    <!-- STATS -->
    <div class="stats-grid">

      <div class="stat-card">

        <h3>
          Réservations
        </h3>

        <h2>
          {{ stats.total_reservations }}
        </h2>

      </div>

      <div class="stat-card">

        <h3>
          Clients
        </h3>

        <h2>
          {{ stats.total_clients }}
        </h2>

      </div>

      <div class="stat-card">

        <h3>
          Chambres Disponibles
        </h3>

        <h2>
          {{ stats.chambres_disponibles }}
        </h2>

      </div>

      <div class="stat-card revenue">

        <h3>
          Revenus
        </h3>

        <h2>
          {{ stats.revenus_total }} DH
        </h2>

      </div>

    </div>

    <!-- CHARTS -->
    <div class="charts-grid">

      <!-- BAR CHART -->
      <div class="chart-card">

        <h3>
          Réservations par mois
        </h3>

        <apexchart
          type="bar"
          height="320"
          :options="reservationChartOptions"
          :series="reservationSeries"
        />

      </div>

      <!-- DONUT CHART -->
      <div class="chart-card">

        <h3>
          Activités les plus demandées
        </h3>

        <apexchart
          type="donut"
          height="320"
          :options="activityChartOptions"
          :series="activitySeries"
        />

      </div>

    </div>

    <!-- TABLE -->
    <div class="table-card">

      <div class="table-header">

        <h3>
          Statistiques Activités
        </h3>

      </div>

      <table>

        <thead>

          <tr>

            <th>
              Activité
            </th>

            <th>
              Nombre
            </th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td>
              Spa
            </td>

            <td>
              {{ stats.total_spa }}
            </td>

          </tr>

          <tr>

            <td>
              Yoga
            </td>

            <td>
              {{ stats.total_yoga }}
            </td>

          </tr>

          <tr>

            <td>
              Night Club
            </td>

            <td>
              {{ stats.total_night_club }}
            </td>

          </tr>

          <tr>

            <td>
              Baby Sitting
            </td>

            <td>
              {{ stats.total_baby_sitting }}
            </td>

          </tr>

        </tbody>

      </table>

    </div>

  </div>

</template>

<script>

import axios from 'axios';

import VueApexCharts from 'vue3-apexcharts';

export default {

  name: 'DashboardReception',

  components: {

    apexchart: VueApexCharts

  },

  data() {

    return {

      stats: {

        total_reservations: 0,

        total_clients: 0,

        chambres_disponibles: 0,

        chambres_occupees: 0,

        revenus_total: 0,

        total_spa: 0,

        total_yoga: 0,

        total_night_club: 0,

        total_baby_sitting: 0,

        reservations_par_mois: []

      },

      // ==========================
      // BAR CHART
      // ==========================

      reservationSeries: [

        {

          name: 'Réservations',

          data: []

        }

      ],

      reservationChartOptions: {

        chart: {

          toolbar: {

            show: false

          }

        },

        colors: ['#0b1739'],

        dataLabels: {

          enabled: false

        },

        xaxis: {

          categories: [

            'Jan',
            'Fév',
            'Mar',
            'Avr',
            'Mai',
            'Juin',
            'Juil',
            'Août',
            'Sep',
            'Oct',
            'Nov',
            'Déc'

          ]

        }

      },

      // ==========================
      // DONUT CHART
      // ==========================

      activitySeries: [0, 0, 0, 0],

      activityChartOptions: {

        labels: [

          'Spa',
          'Night Club',
          'Yoga',
          'Baby Sitting'

        ],

        colors: [

          '#0b1739',
          '#1d4ed8',
          '#60a5fa',
          '#cbd5e1'

        ],

        legend: {

          position: 'bottom'

        }

      }

    }

  },

  methods: {

    // ==========================
    // FETCH DASHBOARD
    // ==========================

    async fetchDashboard() {

      try {

        const response = await axios.get(

          'http://localhost:3000/api/dashboard/stats'

        );

        console.log(response.data);

        // ==========================
        // SAVE STATS
        // ==========================

        this.stats = response.data;

        // ==========================
        // ACTIVITIES CHART
        // ==========================

        this.activitySeries = [

          Number(this.stats.total_spa),

          Number(this.stats.total_night_club),

          Number(this.stats.total_yoga),

          Number(this.stats.total_baby_sitting)

        ];

        // ==========================
        // RESERVATIONS CHART
        // ==========================

        const reservationsData =
        new Array(12).fill(0);

        if (

          this.stats.reservations_par_mois &&

          this.stats.reservations_par_mois.length > 0

        ) {

          this.stats.reservations_par_mois.forEach(item => {

            reservationsData[item.mois - 1] =
            item.total;

          });

        }

        this.reservationSeries = [

          {

            name: 'Réservations',

            data: reservationsData

          }

        ];

      }

      catch (error) {

        console.error(

          'Erreur dashboard :',

          error

        );

      }

    }

  },

  mounted() {

    this.fetchDashboard();

  }

}

</script>