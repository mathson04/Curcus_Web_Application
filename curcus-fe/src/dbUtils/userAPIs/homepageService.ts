import axios from "@/dbUtils/axios";

export const getbestsellingcourses = async (year: number, month: number) => {
    try {
        const response = await axios.get(`/Admin/Top-Purchased-Courses?Year=${year}&Quarter=${month}`);
        return response.data.$values.map((course: any) => ({
            courseId: course.courseId,
            courseName: course.courseName,
            summary: course.summary,
            totalDuration: course.totalDuration ?? 0,
            Price: course.price,
            stepNumbers: course.stepNumber ?? 0
        }));
    } catch (error) {
        console.log("Error while fetching best selling courses", error);
        return [];
    }
}

export const getCategories = async (pageNumber: number, pageSize: number) => {
    try {
        return await axios.get(`/Category?pageNumber=${pageNumber}&pageSize=${pageSize}`);
    } catch (error) {
        console.log("Error while fetching categories", error);
    }
};