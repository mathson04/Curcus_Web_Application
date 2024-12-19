import axios from "@/dbUtils/axiosAuth";

export interface Order {
  orderId: number;
  fullName: string;
  courseNames: {
    $values : string[]
  } 
  totalPrice: number;
  orderStatus: string;
}

export interface OrderDetail {
  orderId: number;
  fullName: string;
  phoneNumber: string;
  address: string;
  courseDetails: {
    $values: CourseDetail[]
  }
  orderStatus: string;
  percent: number;
  totalPrice: number;
}

interface CourseDetail {
  courseId: number;
  courseName: string;
  price: number;
}

// Fetch Orders
export const fetchOrders = async (): Promise<Order[]> => {
    const response = await axios.post("/Order/tracked-orders");
    const orders = response.data.$values;
    return orders;
};

// Fetch Order Details
export const fetchDetails = async (orderId: number): Promise<OrderDetail> => {
  try {
    const response = await axios.get(`/Order/${orderId}`);
    return response.data; 
  } catch (error: any) {
    if (error.response && error.response.data) {
      // Throw error with specific message if available
      throw new Error(error.response.data.detail || "Failed to fetch order details");
    }
    throw new Error("Failed to fetch order details");
  }
};