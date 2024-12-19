import axios from "@/dbUtils/axios";

export const verifyEmail = async (token: any): Promise<any> => {
    const response = await axios.patch(`/Authentication/verify-account?token=${token}`);
    return response.data;
  };

export const resendEmail = async (email : string): Promise<any> => {
    const response = await axios.post(`/Authentication/resend-verification-email`, { email: email });
    return response.data;
}