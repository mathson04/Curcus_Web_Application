'use client'
import React, { useEffect, useState } from 'react';
import { getBookmarks, deleteBookmark } from '@/dbUtils/userAPIs/bookmarkService';
import Link from 'next/link';
import { motion } from 'framer-motion';
interface IBookmark {
    bookmarkId: number;
    userId: number;
    course: {
        courseId: number;
        courseName: string;
        price?: number;
        totalDuration?: number;
        summary?: string;
        categoryName?: string;
        discount?: number;
    };
}

export default function Bookmarks() {
    const [bookmarks, setBookmarks] = useState<IBookmark[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchBookmarks = async () => {
            try {
                const bookmarkList = await getBookmarks();
                setBookmarks(bookmarkList);
            } catch (error) {
                console.error("Error fetching bookmarks:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBookmarks();
    }, []);

    const handleDeleteBookmark = async (bookmarkId: number) => {
        try {
            await deleteBookmark(bookmarkId);
            setBookmarks((prevBookmarks) =>
                prevBookmarks.filter((bookmark) => bookmark.bookmarkId !== bookmarkId)
            );
        } catch (error) {
            console.error("Error deleting bookmark:", error);
        }
    };

    return (
        <div className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-8">
                    Bookmarks
                </h2>
                <div className="mx-auto max-w-4xl h-screen overflow-y-scroll border border-gray-200 rounded-lg p-6 bg-gray-50 shadow-lg">
                    {loading ? (
                        <p className="text-center text-gray-500 py-6">Loading...</p>
                    ) : bookmarks.length > 0 ? (
                        bookmarks.map((bookmark) => (
                            <motion.div
                                key={bookmark.bookmarkId}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="mb-6 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
                            >
                                <div className="flex justify-between items-center mt-4">
                                    <h2 className="text-xl font-semibold text-gray-800">
                                        <Link href={`/courses/${bookmark.course.courseId}`}>
                                            {bookmark.course.courseName}
                                        </Link>
                                    </h2>
                                    <p className="text-gray-500 text-sm">
                                        Category: {bookmark.course.categoryName}
                                    </p>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <p className="text-gray-600 mt-2">{bookmark.course.summary}</p>
                                    <p className="text-gray-500 text-sm">
                                        Duration: {bookmark.course.totalDuration} mins
                                    </p>
                                </div>

                                <div className="flex justify-between items-center mt-4">
                                    <p className="text-indigo-600 font-medium">
                                        <span className="mr-2">
                                            {((bookmark.course.price ?? 0) * (1 - (bookmark.course.discount ?? 0)) > 0
                                                ? (bookmark.course.price ?? 0) * (1 - (bookmark.course.discount ?? 0))
                                                : 0)}{" "}
                                            VND
                                        </span>
                                        <span className="text-gray-500 line-through">
                                            {bookmark.course?.price?.toFixed(2) ?? "N/A"} VND
                                        </span>
                                    </p>
                                    <button
                                        onClick={() => handleDeleteBookmark(bookmark.bookmarkId)}
                                        className="mt-4 text-red-600 hover:text-red-800 font-bold"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500 py-6">Please login to see bookmarks</p>
                    )}
                </div>
            </div>
        </div>
    );
}
