import axios from "@/dbUtils/axiosAuth";

export const makePayment = async (orderId : number): Promise<string> => {
    try{
        const response = await axios.post(`/Payment/payment?orderId=${orderId}`);
        return response.data;
    }catch (error){
        console.log("Error making payment:", error);
        throw error;
    }
}

export const cancelPayment = async (orderId : number): Promise<string> => {
    try{
        const repsonse = await axios.put(`/Order/cancel-order/${orderId}`);
        return repsonse.data;
    }catch (error){
        console.log("Error making payment:", error);
        throw error;
    }
}