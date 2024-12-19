import axiosAuth from "@/dbUtils/axiosAuth";

// Define interfaces
interface IBookmark {
    bookmarkId: number;
    userId: number;
    course: {
        courseId: number;
        courseName: string;
        price?: number;
        totalDuration?: number;
        summary?: string;
    };
}

interface IBookmarkResponse {
    $values: IBookmark[];
}

// Fetch bookmarks from the API
export const getBookmarks = async (): Promise<IBookmark[]> => {
    try {
        const response = await axiosAuth.get<IBookmarkResponse>('/Bookmark');
        return response.data.$values;
    } catch (error: any) {
        if (error.response?.status === 401) {
            // Handle unauthorized error (e.g., user not logged in)
            console.warn("User is not authorized. No bookmarks to fetch.");
            return [];
        }
        console.error("Error fetching bookmarks:", error);
        throw error; // Optionally, rethrow if you want to handle it higher up
    }
};

export const deleteBookmark = async (bookmarkId: number) => {
    const response = await axiosAuth.delete(`/Bookmark/${bookmarkId}`);
};
