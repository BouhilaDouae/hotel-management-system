import axios from 'axios';

// ADMIN LOGIN
export const adminLogin = async (email, password) => {

    const response = await axios.post(
        'http://localhost:3000/api/admin/login',
        {
            email,
            password
        }
    );

    return response.data;
};

// RECEPTION LOGIN
export const receptionLogin = async (email, password) => {

    const response = await axios.post(
        'http://localhost:3000/api/reception/login',
        {
            email,
            password
        }
    );

    return response.data;
};