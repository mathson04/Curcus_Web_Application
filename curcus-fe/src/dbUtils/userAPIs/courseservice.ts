import axiosAuth from "@/dbUtils/axiosAuth";
import axiosInstance from "@/dbUtils/axios";
interface IBookmark {
    bookmarkId: number;
    userId: number;
    course: {
        courseId: number;
        courseName: string;
        instructorName: string | null;
        categoryName: string | null;
        price: number | null;
        summary: string | null;
    };
}
interface OwnedCourse {
    courseId: number;
    courseName: string;
    // Add other properties if needed
}
interface IBookmarkResponse {
    $id: string;
    $values: IBookmark[];
}
// Fetch course details
export const fetchCourseById = async (courseId: string) => {
    try {
        const response = await axiosInstance.get(`/Course/get-course-by-id?id=${courseId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching course data:", error);
        throw error;
    }
};

// Check if the course is bookmarked
export const checkBookmark = async (courseId: string) => {
    try {
        const response = await axiosAuth.get(`/Bookmark/check-exist?courseId=${courseId}`);
        return response.data;
    } catch (error) {
    }
};

// Add or remove bookmark
export const toggleBookmark = async (courseId: string, isBookmarked: boolean) => {
    try {
        const url = isBookmarked
            ? `/Bookmark/Delete-by-course?courseId=${courseId}`
            : `/Bookmark?courseId=${courseId}`;
        const response = isBookmarked
            ? await axiosAuth.delete(url)
            : await axiosAuth.post(url);
        return response;
    } catch (error) {
        console.error("Error toggling bookmark:", error);
        throw error;
    }
};

export const getCourses = async () => {
    const response = await axiosInstance.get<ICourse[]>('/Courses');
    return response.data;
};

export const getBookmarks = async () => {
    const response = await axiosAuth.get<IBookmarkResponse>('/Bookmark');
    return response.data.$values.map((item: IBookmark) => item.course.courseId);
};

export const toggleBookmarkpage = async (courseId: number) => {
    try {
        const response = await axiosAuth.post(`/Bookmark?courseId=${courseId}`);
        return response.data.bookmarkId; // Return the new bookmark ID
    } catch (error) {
        throw new Error("Failed to add bookmark");
    }
};

export const removeBookmark = async (courseId: number) => {
    await axiosAuth.delete(`/Bookmark/Delete-by-course?courseId=${courseId}`);
};

export const searchCourses = async (searchValue: string, cate: string, pageNumber: number, pageSize: number) => {
    try {
        const response = await axiosInstance.get(`/Course/search?searchValue=${searchValue}&cate=${cate}&pageNumber=${pageNumber}&pageSize=${pageSize}`);

        // Return only the array of courses
        return response.data.$values || []; // Ensure it's an array or return empty
    } catch (error) {
        throw new Error('Failed to fetch courses');
    }
};
export const getCoursesByCate = async (cate: string, pageNumber: number, pageSize: number) => {
    try {
        const response = await axiosInstance.get(`/Course/search?searchValue=${null}&cate=${cate}&pageNumber=${pageNumber}&pageSize=${pageSize}`);

        // Return only the array of courses
        return response.data.$values || []; // Ensure it's an array or return empty
    } catch (error) {
        throw new Error('Failed to fetch courses');
    }
};

export const fetchCategories = async (pageNumber: number = 1, pageSize: number = 10) => {
    try {
        const response = await axiosInstance.get(`/Category?pageNumber=${pageNumber}&pageSize=${pageSize}`);
        return response.data.$values || []; // Ensure it's an array or return empty
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
};

export const fetchOwnedCourses = async (pageNumber: number, pageSize: number) => {
    try {
        const response = await axiosAuth.get('/Course/owned-courses', {
            params: { pageNumber, pageSize },
        });
        const ownedCourses = response.data.$values || [];
        return ownedCourses.map((course: { courseId: number }) => course.courseId);
    } catch (error) {
        console.error("Error fetching owned courses:", error);
        throw error;
    }
};