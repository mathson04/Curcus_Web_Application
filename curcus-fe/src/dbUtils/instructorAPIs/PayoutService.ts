import axios from '@/dbUtils/axios';
import AuthService from '../userAPIs/authservice';

const PayoutService = {
    async payout(amount: number) {
        try {
            await AuthService.ensureTokenIsValid();
            const token = localStorage.getItem("accessToken");

            if (!token) {
                throw new Error("Access token is missing");
            }

            const response = await axios.post('/Payout', { amount }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            console.log("Payout response:", response.data);
            return response.data; // return payout confirmation or details
        } catch (error: any) {
            if (error.response) {
                const errorMessage = error.response.data?.message || "Failed to initiate payout";
                alert(errorMessage); // Show error message to user
            } else {
                console.error("An unexpected error occurred:", error);
                alert("An unexpected error occurred");
            }
        }
    },

    // New method to fetch payouts for the user
    async getPayouts(pageNumber: number = 1, pageSize: number = 20) {
        try {
            await AuthService.ensureTokenIsValid();
            const token = localStorage.getItem("accessToken");

            if (!token) {
                throw new Error("Access token is missing");
            }

            const response = await axios.get('/Payout/GetByUser', {
                params: { pageNumber, pageSize },
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            console.log("Payouts response:", response.data);
            return response.data; // return list of payouts for the user
        } catch (error: any) {
            if (error.response) {
                const errorMessage = error.response.data?.message || "Failed to fetch payouts";
                alert(errorMessage); // Show error message to user
            } else {
                console.error("An unexpected error occurred:", error);
                alert("An unexpected error occurred");
            }
        }
    },
};

export default PayoutService;
