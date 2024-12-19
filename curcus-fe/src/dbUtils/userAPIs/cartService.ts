import axios from '@/dbUtils/axiosAuth';
import axiosInstance from '@/dbUtils/axios';

export interface CartItem {
    courseId: number;
    courseName: string;
    summary: string;
    content: string;
    coursePrice: number;
    percent: number;
}

// Create an order by sending cart items
export const createOrder = async (): Promise<number> => {
    const storedItems = sessionStorage.getItem("cartItems");
    const items: CartItem[] = storedItems ? JSON.parse(storedItems) : [];

    const orderItems = items.map((item) => item.courseId);

    try {
        const response = await axios.post("/Order/create-order", orderItems);
        const orderId = response.data.data.orderId; 
        console.log(orderId);
        return orderId;
    } catch (error) {
        console.error("Error creating order:", error);
        throw error; 
    }
};

// Fetch Latest VAT
export const getLatestVat = async (): Promise<number> => {
    try{
        const response = await axiosInstance.get("/VAT/Get-Latest");
        const latestVat = response.data.data * 100;
        return latestVat;
    }catch (error){
        console.error("Error fetching latest VAT:", error);
        throw error;
    }
}