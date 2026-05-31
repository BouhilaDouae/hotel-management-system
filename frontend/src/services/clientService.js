import axios from 'axios';

// ==========================
// GET CLIENT BY CIN
// ==========================
export const getClientByCin = async (cin) => {
    const response = await axios.get(
        `http://localhost:3000/api/clients/espace/${cin}`
    );
    return response.data;
};

// ==========================
// GET FACTURES BY CIN
// ==========================
export const getFacturesByCin = async (cin) => {
    const response = await axios.get(
        `http://localhost:3000/api/factures/client/${cin}`
    );
    return response.data;
};

// ==========================
// GET FACTURE DETAILS
// ==========================
export const getFactureDetails = async (id) => {
    const response = await axios.get(
        `http://localhost:3000/api/factures/${id}`
    );
    return response.data;
};

// ==========================
// GET ALL OR SEARCH CLIENTS
// ==========================
export const getClients = async (query = '') => {
    const url = query 
        ? `http://localhost:3000/api/clients?q=${encodeURIComponent(query)}` 
        : `http://localhost:3000/api/clients`;
    const response = await axios.get(url);
    return response.data;
};