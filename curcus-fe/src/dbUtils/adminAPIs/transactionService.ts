import axiosAuth from "@/dbUtils/axiosAuth";

const transactionService = {
    /**
     * Fetches a paginated list of transactions with optional date filters.
     * @param {number} pageIndex - The page index (default: 1).
     * @param {number} pageSize - The page size (default: 20).
     * @returns {Promise<any>} - The paginated transactions or an error message.
     */
    async getTransactionList(
        pageIndex: number = 1,  // Changed pageNumber to pageIndex
        pageSize: number = 10,  // Default pageSize is 10
    ) {
        try {
            // Prepare the query parameters
            const params: any = { pageSize, pageIndex };

            // API call to fetch transactions
            const response = await axiosAuth.get('/Transaction/all-transactions', {
                params,
            });

            return response.data; // Return transactions data
        } catch (error: any) {
            if (error.response) {
                const errorMessage = error.response.data?.message || "Failed to fetch transactions";
                alert(errorMessage);
            } else {
                console.error("An unexpected error occurred:", error);
                alert("An unexpected error occurred");
            }
        }
    },
};

export default transactionService;
