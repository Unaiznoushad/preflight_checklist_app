import axios from 'axios';
import api from '../utils';

export const getChecks = async () => {
    try {
        const response = await api.get('/'); 
        return response.data; 
    } catch (error) {
        console.error("Axios Fetch Error:", error.response?.data || error.message);
        throw error;
    }
};


export const createCheck = async (checkName) => {
    try {
        const response = await api.post('/', { check: checkName });
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to create check';
        console.error("Axios Create Error:", errorMessage);
        throw new Error(errorMessage);
    }
};


export const updateCheck = async (id, updates) => {
    try {
        const response = await api.put(`/${id}`, updates);
        return response.data;
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to update check';
        console.error("Axios Update Error:", errorMessage);
        throw new Error(errorMessage);
    }
};

export const deleteCheck = async (id) => {
    try {
        await api.delete(`/${id}`);
    } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to delete check';
        console.error("Axios Delete Error:", errorMessage);
        throw new Error(errorMessage);
    }
};