import axios from 'axios';
import { BASE_URL } from './baseUrl';

export const getUser = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/api/v1/user`, { withCredentials: true });

        // const responso = await axios.get(`${BASE_URL}/api/v1/user`, { withCredentials: true });
        return response.data;
    }

    catch (error) {
        console.error("Failed to fetch user:", error);
        throw new Error("Unable to fetch user details. Please try again later.");
    }
}