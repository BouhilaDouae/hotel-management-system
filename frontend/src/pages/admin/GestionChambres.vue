<template>

  <div class="chambres-page">

    <!-- HEADER -->
    <div class="top-bar">

      <h1>Gestion Chambres</h1>

      <button
        class="add-btn"
        @click="openAddModal"
      >
        + Ajouter
      </button>

    </div>

    <!-- TABLE -->
    <div class="table-container">

      <table class="table">

        <thead>

          <tr>

            <th>Numéro</th>
            <th>Étage</th>
            <th>Type</th>
            <th>Capacité</th>
            <th>Description</th>
            <th>Disponibilité</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="chambre in chambres"
            :key="chambre.id"
          >

            <td>{{ chambre.numero }}</td>

            <td>{{ chambre.etage }}</td>

            <td class="capitalize">
              {{ chambre.type }}
            </td>

            <td>{{ chambre.capacite }}</td>

            <td class="description">
              {{ chambre.description }}
            </td>

            <td>

              <span
                :class="
                  chambre.disponibilite === 'Disponible'
                    ? 'yes'
                    : 'no'
                "
              >

                {{
                  chambre.disponibilite === 'Disponible'
                    ? 'Disponible'
                    : 'Occupée'
                }}

              </span>

            </td>

            <td>

              <div class="actions">

                <button
                  class="edit-btn"
                  @click="editChambre(chambre)"
                >
                  Modifier
                </button>

                <button
                  class="delete-btn"
                  @click="deleteChambre(chambre.id)"
                >
                  Supprimer
                </button>

              </div>

            </td>

          </tr>

          <tr v-if="chambres.length === 0">

            <td colspan="7">
              Aucune chambre trouvée
            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <!-- MODAL -->
    <div
      v-if="showModal"
      class="modal-overlay"
    >

      <div class="modal">

        <h2>
          {{
            isEditing
              ? 'Modifier Chambre'
              : 'Ajouter Chambre'
          }}
        </h2>

        <input
          v-model="newChambre.numero"
          type="text"
          placeholder="Numéro chambre"
        >

        <input
          v-model="newChambre.etage"
          type="number"
          placeholder="Étage"
        >

        <select v-model="newChambre.type">

          <option disabled value="">
            Choisir Type
          </option>

          <option value="simple">
            Simple
          </option>

          <option value="double">
            Double
          </option>

          <option value="duplex">
            Duplex
          </option>

        </select>

        <input
          v-model="newChambre.capacite"
          type="number"
          placeholder="Capacité"
        >

        <textarea
          v-model="newChambre.description"
          placeholder="Description"
        ></textarea>

        <div class="modal-buttons">

          <button
            class="save-btn"
            @click="ajouterChambre"
          >
            {{
              isEditing
                ? 'Modifier'
                : 'Enregistrer'
            }}
          </button>

          <button
            class="cancel-btn"
            @click="closeModal"
          >
            Annuler
          </button>

        </div>

      </div>

    </div>

  </div>

</template>

<script setup>

import { ref, onMounted } from "vue";

import axios from "axios";

import Swal from "sweetalert2";

// =========================
// API
// =========================

const API_URL =
"http://localhost:3000/api/chambres";

// =========================
// DATA
// =========================

const chambres = ref([]);

const showModal = ref(false);

const isEditing = ref(false);

const editingId = ref(null);

const newChambre = ref({

  numero: "",
  etage: "",
  type: "",
  capacite: "",
  description: ""

});

// =========================
// FETCH CHAMBRES
// =========================

const fetchChambres = async () => {

  try {

    const response =
    await axios.get(API_URL);

    chambres.value = response.data;

  }

  catch (error) {

    console.log(
      "Erreur fetch chambres :",
      error
    );

  }

};

// =========================
// AJOUTER / MODIFIER
// =========================

const ajouterChambre = async () => {

  if (

    !newChambre.value.numero ||
    !newChambre.value.etage ||
    !newChambre.value.type ||
    !newChambre.value.capacite ||
    !newChambre.value.description

  ) {

    Swal.fire({

      icon: "warning",

      title: "Attention",

      text:
      "Veuillez remplir tous les champs",

      confirmButtonColor: "#14b8a6"

    });

    return;

  }

  try {

    // =========================
    // MODIFIER
    // =========================

    if (isEditing.value) {

      await axios.put(

        `${API_URL}/${editingId.value}`,

        {

          numero:
          newChambre.value.numero,

          etage:
          newChambre.value.etage,

          type:
          newChambre.value.type,

          capacite:
          newChambre.value.capacite,

          description:
          newChambre.value.description

        }

      );

      Swal.fire({

        icon: "success",

        title: "Succès",

        text:
        "Chambre modifiée avec succès !",

        confirmButtonColor: "#14b8a6"

      });

    }

    // =========================
    // AJOUTER
    // =========================

    else {

      await axios.post(

        `${API_URL}/add`,

        {

          numero:
          newChambre.value.numero,

          etage:
          newChambre.value.etage,

          type:
          newChambre.value.type,

          capacite:
          newChambre.value.capacite,

          description:
          newChambre.value.description,

          disponibilite:
          "Disponible"

        }

      );

      Swal.fire({

        icon: "success",

        title: "Succès",

        text:
        "Chambre ajoutée avec succès !",

        confirmButtonColor: "#14b8a6"

      });

    }

    await fetchChambres();

    closeModal();

  }

  catch (error) {

    console.log("Erreur :", error);

    Swal.fire({

      icon: "error",

      title: "Erreur",

      text: "Erreur serveur",

      confirmButtonColor: "#ef4444"

    });

  }

};

// =========================
// DELETE CHAMBRE
// =========================

const deleteChambre = async (id) => {

  const result = await Swal.fire({

    title: "Supprimer ?",

    text:
    "Voulez-vous supprimer cette chambre ?",

    icon: "warning",

    showCancelButton: true,

    confirmButtonColor: "#ef4444",

    cancelButtonColor: "#6b7280",

    confirmButtonText: "Oui",

    cancelButtonText: "Annuler"

  });

  if (!result.isConfirmed) return;

  try {

    await axios.delete(
      `${API_URL}/${id}`
    );

    await fetchChambres();

    Swal.fire({

      icon: "success",

      title: "Supprimé",

      text:
      "Chambre supprimée avec succès",

      confirmButtonColor: "#14b8a6"

    });

  }

  catch (error) {

    console.log(
      "Erreur suppression :",
      error
    );

    Swal.fire({

      icon: "error",

      title: "Erreur",

      text:
      "Erreur lors de la suppression",

      confirmButtonColor: "#ef4444"

    });

  }

};

// =========================
// EDIT CHAMBRE
// =========================

const editChambre = (chambre) => {

  isEditing.value = true;

  editingId.value = chambre.id;

  newChambre.value = {

    numero: chambre.numero,

    etage: chambre.etage,

    type: chambre.type,

    capacite: chambre.capacite,

    description: chambre.description

  };

  showModal.value = true;

};

// =========================
// OPEN MODAL
// =========================

const openAddModal = () => {

  showModal.value = true;

};

// =========================
// CLOSE MODAL
// =========================

const closeModal = () => {

  showModal.value = false;

  isEditing.value = false;

  editingId.value = null;

  newChambre.value = {

    numero: "",
    etage: "",
    type: "",
    capacite: "",
    description: ""

  };

};

// =========================
// MOUNTED
// =========================

onMounted(() => {

  fetchChambres();

});

</script>

