# Système de Gestion des Réservations Hôtelières

## Présentation

Ce projet a été réalisé dans le cadre du module **M126 – Culture Digitale (2025/2026)**.

L'application permet la gestion complète des réservations d'un hôtel à travers une architecture client-serveur.

Fonctionnalités principales :

* Gestion des clients
* Gestion des chambres
* Gestion des réservations
* Gestion des check-in
* Gestion des check-out
* Génération automatique des factures
* Authentification des administrateurs et réceptionnistes
* Consultation de l'historique des réservations

Le projet a été développé selon les principes de la **Clean Architecture** afin d'assurer la maintenabilité, l'évolutivité et la séparation des responsabilités.

---

# Technologies utilisées

## Frontend

* Vue.js 3
* Vue Router
* Axios
* Vite
* Tailwind CSS

## Backend

* Node.js
* Express.js
* JWT (JSON Web Token)
* bcrypt

## Base de données

* MySQL

---

# Structure du projet

Projet-Hotel/
│
├── backend/
│   ├── application/
│   ├── domain/
│   ├── infrastructure/
│   ├── presentation/
│   ├── package.json
│   └── app.js
│   └── generateHash.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── services/
│   │   ├── App.vue
│   │   ├── main.css
│   │   └── main.js
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.cjs
│
├── database/
│   └── hotel_db.sql
│
├── UML/
│   ├── diagramme_classes.png
│   ├── diagramme_cas_utilisation.png
│
├── rapport.pdf
│
└── README.md
```

---

# Prérequis

Avant de lancer l'application, installer :

* Node.js
* MySQL Server
* MySQL Workbench

Vérifier l'installation :

```Terminal
node -v
npm -v
```

---

# Configuration de la base de données

## 1. Création de la base

Ouvrir MySQL Workbench puis exécuter :

CREATE DATABASE hotel_db;


## 2. Importation de la base

1. Ouvrir MySQL Workbench.
2. Aller dans :
Server → Data Import


3. Sélectionner :
database/hotel_db.sql


4. Choisir la base :
hotel_db


5. Cliquer sur :
Start Import


Toutes les tables et données seront automatiquement créées.

---

# Installation du Backend

Ouvrir un terminal :

```Terminal
cd backend
```
Initialiser le projet Node.js :
```Terminal
npm init -y
```
Installer Express :
```Terminal
npm install express
```
Installer les dépendances :

```Terminal
npm install
```
Créer le fichier principal :
```Terminal
touch app.js
```

 # Dépendances utilisées dans Mon projet :
 + MySQL, JWT et bcrypt :
npm install express mysql2 cors dotenv jsonwebtoken bcryptjs
+ Vue Router :
npm install vue-router
+ Axios :
npm install axios
+ SweetAlert2:
npm install sweetalert2
+ Tailwind CSS:
npm install -D tailwindcss postcss autoprefixer


Vérifier la configuration de connexion MySQL dans le fichier de connexion à la base de données.

Exemple :

```javascript
host: "localhost",
user: "root",
password: "",
database: "hotel_db"
```

Modifier ces informations si nécessaire selon votre environnement.

---

# Lancement du Backend

Depuis le dossier backend :


npm start


ou


node app.js


Le serveur démarre généralement sur :


http://localhost:3000


---

# Installation du Frontend

Ouvrir un second terminal :


cd frontend


Installer les dépendances :


npm install


---

# Lancement du Frontend

Depuis le dossier frontend :


npm run dev


L'application sera accessible à l'adresse :


http://localhost:5174


---

# Utilisation

### Administrateur

L'administrateur peut :

* Gérer les chambres
* Gérer les réceptionnistes
* Consulter les statistiques du système

### Réceptionniste

Le réceptionniste peut :

* Gérer les clients
* Créer des réservations
* Effectuer les check-in
* Effectuer les check-out
* Générer les factures

---


# Auteur

Nom : DOUAE BOUHILA

Module : M126 – Culture Digitale

Année universitaire : 2025/2026

Projet : Système de Gestion des Réservations Hôtelières
