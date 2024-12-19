import axiosAuth from "@/dbUtils/axiosAuth";

export const getUserInfoByToken = async () => {
    try {
        return await axiosAuth.get("/User/Get_User_Info_By_Email");
    } catch (error) {
        console.log("Error in get user info", error);
    }
};

export const updateUserProfile = async (userInfo: FormData) => {
    try {
        const response = await axiosAuth.patch("/User/update-profile", userInfo, {
            headers: {
                "Content-Type": 'multipart/form-data'
            }
        });
        return response;
    } catch (error: any) {
        // console.log("Error in update user info", error);
        // throw new Error()
        if (error.response) {

            return error.response;
        }
        throw error;
    }
}

export const updateUserPassword = async (password: UpdatePassword) => {
    try {
        const response = await axiosAuth.patch("/User/change-password", password);
        return response;
    } catch (error: any) {
        if (error.response) {

            return error.response;
        }
        throw error;
    }
}

export const updateUserEmail = async (email: any) => {
    try {
        const response = await axiosAuth.put("/User/change-email", email);
        return response;
    } catch (error: any) {
        if (error.response) {

            return error.response;
        }
        throw error;
    }
}

export const getInstructorCertificates = async () => {
    try {
        const response = await axiosAuth.get("/Certificate/Instructor?pageNumber=1&pageSize=20");
        return response;
    } catch (error: any) {
        if (error.response) {
            return error.response;
        }
        throw error;
    }
}

export const addCertificate = async (fileList: FormData) => {
    try {
        const response = await axiosAuth.post("/Certificate/Add", fileList, {
            headers: {
                "Content-Type": 'multipart/form-data'
            }
        });
        return response;
    } catch (error: any) {
        if (error.response) {
            return error.response;
        }
        throw error;
    }
}

export const removeCertificate = async (certificateIds: number[]) => {
    try {
        const response = await axiosAuth.delete("/Certificate", {
            data: certificateIds
        });
        return response;
    } catch (error: any) {
        if (error.response) {
            return error.response;
        }
        throw error;
    }
}