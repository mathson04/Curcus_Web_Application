// src/dbUtils/userAPIs/TermService.js
import axios from "@/dbUtils/axios";

const TermService = {
    async getTerm() {
        return await axios.get("/Term"); // Gọi API để lấy điều khoản
    },
    async updateTerm(content: any) {
        return await axios.put("/Term", { content }); // Gọi API để cập nhật điều khoản
    },
    async getPolicy() {
        return await axios.get("/Policy"); // Gọi API để lấy điều khoản
    },
};

export default TermService;