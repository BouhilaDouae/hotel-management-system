require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

/* =========================
   IMPORT ROUTES
========================= */

// ADMIN ROUTES
const adminRoutes = require('./presentation/routes/adminRoutes');

// RECEPTION ROUTES
const receptionRoutes = require('./presentation/routes/receptionRoutes');

// CHAMBRE ROUTES
const chambreRoutes = require('./presentation/routes/chambreRoutes');
// USERS ROUTES
const userRoutes = require('./presentation/routes/userRoutes');
// reservation ROUTES
const reservationRoutes = require('./presentation/routes/reservationRoutes')
// client routes
const clientRoutes = require('./presentation/routes/clientRoutes')
// facture 
const factureRoutes =require('./presentation/routes/factureRoutes')
//dashboard
const dashboardRoutes =require('./presentation/routes/dashboardRoutes')

/* =========================
   MIDDLEWARES
========================= */

// CORS
app.use(cors());

// JSON
app.use(express.json());


/* =========================
   API ROUTES
========================= */

// ADMIN
app.use('/api/admin', adminRoutes);

// RECEPTION
app.use('/api/reception', receptionRoutes);

// CHAMBRES
app.use('/api/chambres', chambreRoutes);
// USERS
app.use('/api/users', userRoutes);
// reservation
app.use('/api/reservations', reservationRoutes)
// client
app.use('/api/clients', clientRoutes)
//facture
app.use('/api/factures', factureRoutes)
//dashboard
app.use('/api/dashboard', dashboardRoutes)
/* =========================
   TEST ROUTE
========================= */

app.get('/', (req, res) => {
    res.send('API HOTEL WORKING');
});


/* =========================
   SERVER
========================= */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});