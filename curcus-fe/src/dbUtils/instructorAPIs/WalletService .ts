import axios from '@/dbUtils/axios';
import AuthService from '../userAPIs/authservice';

const WalletService = {
    async getWallet() {
        try {
            // Ensure the token is valid before sending the request
            await AuthService.ensureTokenIsValid();

            const token = localStorage.getItem("accessToken");

            if (!token) {
                throw new Error("Access token is missing");
            }

            const response = await axios.get('/Wallet/InstructorWallet', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            console.log("Response from Wallet API:", response.data); // Log the response
            return response.data; // Return wallet data
        } catch (error) {
            console.error("Failed to fetch wallet data:", error);
            throw error; // Rethrow error for handling at the call site
        }
    },

    async getTransactions() {
        try {
            await AuthService.ensureTokenIsValid();
            const token = localStorage.getItem("accessToken");

            if (!token) {
                throw new Error("Access token is missing");
            }

            const response = await axios.get('/Transaction/GetTransactionByUser', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            console.log("Response from Transaction API:", response.data);
            return response.data;
        } catch (error) {
            console.error("Failed to fetch transaction data:", error);
            throw error;
        }
    }
};

export default WalletService;
