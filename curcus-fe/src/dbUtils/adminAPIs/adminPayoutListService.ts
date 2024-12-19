import axiosAuth from "@/dbUtils/axiosAuth";

const adminPayoutListService = {
    /**
     * Fetches a paginated list of payouts.
     * @param {number} pageNumber - The current page number (default: 1).
     * @param {number} pageSize - The number of records per page (default: 20).
     * @returns {Promise<any>} - The paginated list of payouts or throws an error.
     */
    async getPayoutList(pageNumber: number = 1, pageSize: number = 10): Promise<any> {
        try {
            const params: any = { pageSize, pageNumber };
            const response = await axiosAuth.get('/Payout', {
                params,
            });
            console.log(response.data)
            return response.data; // Dữ liệu từ BE: { data: [], totalRecords: number }
        } catch (error: any) {
            console.error("Error fetching payout list:", error);
            throw new Error(error.response?.data?.message || "Failed to fetch payouts");
        }
    },


    async updatePayoutStatusToCompleted(payoutId: number): Promise<any> {
        try {
            const orderStatus: string = "Confirm";

            // In ra dữ liệu để kiểm tra
            console.log("Sending request with data:", { payoutId, orderStatus });

            // Gửi request với id và OrderStatusId qua query string
            const response = await axiosAuth.put(`/Payout/Admin`, null, {
                params: {
                    id: payoutId,        // Truyền id của payout
                    OrderStatusId: orderStatus // Trạng thái "Confirm"
                }
            });

            console.log("Payout status updated to:", response.data);
        } catch (error: any) {
            if (error.response) {
                const errorMessage = error.response.data?.message || "Success to update payout status";
            } else {
                console.error("An unexpected error occurred:", error);
                alert("An unexpected error occurred");
            }
        }
    },
};

export default adminPayoutListService;
