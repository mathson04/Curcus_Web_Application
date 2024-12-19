'use client'

import { useState, useEffect } from 'react';
import Link from "next/link";
import { motion } from 'framer-motion';
import axiosInstance from "../../../../../dbUtils/axios";
import { getBookmarks, toggleBookmarkpage, removeBookmark, searchCourses, fetchCategories } from '@/dbUtils/userAPIs/courseservice';
import isAuthenticated from '@/dbUtils/userAPIs/authservice';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
interface ICourse {
    courseId: number;
    courseName: string;
    instructorName: string;
    categoryName: string;
    price: number;
    summary: string;
}

export default function CoursePage() {
    const { categoryname } = useParams<{ categoryname?: string }>();
    const decodedCategoryName = categoryname ? decodeURIComponent(categoryname) : null;
    const [currentPage, setCurrentPage] = useState(1);
    const [bookmarkedCourses, setBookmarkedCourses] = useState<number[]>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
    const [searchValue, setSearchValue] = useState<string>('');
    const [categories, setCategories] = useState<{ categoryId: number; categoryName: string }[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [showCategoryDropdown, setShowCategoryDropdown] = useState<boolean>(false);
    const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>('');
    const [filteredCourses, setFilteredCourses] = useState<ICourse[]>([]);
    const itemsPerPage = 6;
    const router = useRouter();
    const [courses, setCourses] = useState<ICourse[]>([]);

    if (!categoryname) {
        console.error("Course ID is undefined");
        return;
    }
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await axiosInstance.get("/Course?pageNumber=1&pageSize=20");
                const coursesData = response.data.$values.map((course: any) => ({
                    courseId: course.courseId,
                    courseName: course.courseName,
                    instructorName: course.instructorName,
                    categoryName: course.categoryName,
                    price: course.price,
                    summary: course.summary,
                }));
                setCourses(coursesData);
            } catch (error) {
                console.error("Error fetching courses:", error);
            }
        };
        fetchCourses();
    }, []);

    useEffect(() => {
        const fetchBookmarks = async () => {
            try {
                const authorized = await isAuthenticated;
                setIsAuthorized(true);
                if (authorized) {
                    const bookmarks = await getBookmarks();
                    setBookmarkedCourses(bookmarks);
                }
            } catch {
                setIsAuthorized(false);
            }
        };
        fetchBookmarks();
    }, []);

    useEffect(() => {
        const fetchCategoryList = async () => {
            try {
                setSelectedCategory(decodedCategoryName);
                const categoryData = await fetchCategories();
                setCategories(categoryData);
            } catch (error) {
                console.error('Failed to load categories:', error);
            }
        };
        fetchCategoryList();
    }, [decodedCategoryName]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchValue(searchValue);
        }, 2000);
        return () => clearTimeout(handler);
    }, [searchValue]);

    useEffect(() => {
        const fetchFilteredCourses = async () => {
            try {
                let searchedCourses;
                if (selectedCategory && debouncedSearchValue) {
                    searchedCourses = await searchCourses(debouncedSearchValue, selectedCategory, currentPage, itemsPerPage);
                } else if (selectedCategory) {
                    searchedCourses = await searchCourses("", selectedCategory, currentPage, itemsPerPage);
                } else if (debouncedSearchValue) {
                    searchedCourses = await searchCourses(debouncedSearchValue, "", currentPage, itemsPerPage);
                } else {
                    searchedCourses = courses;
                }
                setFilteredCourses(searchedCourses);
                setErrorMessage('');
            } catch (error) {
                setErrorMessage('Search did not match any courses');
                setFilteredCourses(courses);
            }
        };
        fetchFilteredCourses();
        setCurrentPage(1);
    }, [debouncedSearchValue, selectedCategory, courses]);

    const toggleBookmarkHandler = async (courseId: number) => {
        try {
            if (bookmarkedCourses.includes(courseId)) {
                await removeBookmark(courseId);
                setBookmarkedCourses(bookmarkedCourses.filter(id => id !== courseId));
            } else {
                await toggleBookmarkpage(courseId);
                setBookmarkedCourses(prevBookmarks => [...prevBookmarks, courseId]);
            }
        } catch (error) {
            console.error('Failed to toggle bookmark:', error);
        }
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleCategorySelect = (categoryName: string | null) => {
        if (categoryName) {
            router.push(`/courses/category/${encodeURIComponent(categoryName)}`);
        } else {
            router.push(`/courses`);
        }
        setSelectedCategory(categoryName);
        setShowCategoryDropdown(false);
    };

    const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
    const paginatedCourses = filteredCourses.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header Section */}
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-8">
                        Courses
                    </h2>
                    <p className="mt-2 text-lg text-gray-600">
                        Discover our range of courses
                    </p>

                    {/* Search and Filter Section */}
                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                        {/* Search Input */}
                        <div className="relative w-full sm:w-2/3">
                            <input
                                type="text"
                                placeholder="Search for courses..."
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                className="w-full p-3 pr-10 text-gray-700 placeholder-gray-400 border rounded-lg shadow focus:outline-none focus:ring focus:ring-indigo-300"
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                                🔍
                            </div>
                        </div>

                        {/* Category Dropdown */}
                        <div className="relative w-full sm:w-1/3">
                            <button
                                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                                className=" truncate w-full p-3 text-gray-700 border rounded-lg shadow hover:bg-gray-50 focus:outline-none focus:ring focus:ring-indigo-300 flex justify-between items-center"
                            >
                                {selectedCategory ? selectedCategory : 'Select Category'}
                                <svg
                                    className={`ml-2 w-5 h-5 transform transition-transform ${showCategoryDropdown ? 'rotate-180' : 'rotate-0'}`}
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {showCategoryDropdown && (
                                <ul className="absolute left-0 mt-2 overflow-auto bg-white bg-opacity-100 border rounded-lg shadow-lg max-h-60 min-w-max grid grid-cols-3 gap-2 p-2 z-50">
                                    <li
                                        onClick={() => {
                                            handleCategorySelect(null)
                                        }}
                                        className={`p-2 cursor-pointer hover:bg-gray-100 ${decodedCategoryName === null
                                            ? "font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500"
                                            : "text-gray-700"
                                            }`}
                                    >
                                        All Categories
                                    </li>
                                    {categories.map((category) => (
                                        <li
                                            key={category.categoryName}
                                            onClick={() => {
                                                handleCategorySelect(category.categoryName)
                                            }}
                                            className={`p-2 cursor-pointer hover:bg-gray-100 whitespace-nowrap ${selectedCategory === category.categoryName
                                                ? "font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500"
                                                : "text-gray-700"
                                                }`}
                                        >
                                            {category.categoryName}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>

                {/* Error Message */}
                {errorMessage && (
                    <div className="mt-4 text-center text-red-500">
                        {errorMessage}
                    </div>
                )}

                {/* Course Grid */}
                <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {paginatedCourses.map((course) => (
                        <motion.article
                            key={course.courseId}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="flex max-w-xl flex-col items-start justify-between shadow-lg rounded-lg relative"
                            style={{
                                border: '1px solid rgba(0, 0, 0, 0.1)',
                                padding: '20px',
                                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)'
                            }}
                        >
                            {/* Bookmark Button */}
                            {isAuthorized && (
                                <span
                                    className="absolute top-2 right-2 text-yellow-500 cursor-pointer text-2xl"
                                    onClick={() => toggleBookmarkHandler(course.courseId)}
                                >
                                    {bookmarkedCourses.includes(course.courseId) ? '★' : '☆'}
                                </span>
                            )}

                            {/* Course Details */}
                            <div className="flex items-center gap-x-4 text-xs">
                                <span className="text-gray-500">Price: {course.price}</span>
                                <Link
                                    href={`/courses/category/${course.categoryName}`}
                                    className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                                >
                                    {course.categoryName}
                                </Link>
                            </div>

                            {/* Course Title and Summary */}
                            <div className="group relative">
                                <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                                    <Link href={`/courses/${course.courseId}`}>
                                        <span className="absolute inset-0" />
                                        {course.courseName}
                                    </Link>
                                </h3>
                                <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{course.summary}</p>
                            </div>

                            {/* Course Image */}
                            <img
                                alt="Card background"
                                className="object-cover rounded-lg w-full h-40"
                                src="https://omisell.com/vi-vn/wp-content/uploads/sites/2/2021/12/tao-va-ban-khoa-hoc-truc-tuyen.jpg"
                            />

                            {/* Instructor Info */}
                            <div className="relative mt-8 flex items-center gap-x-4">
                                <div className="text-sm leading-6">
                                    <p className="font-semibold text-gray-900">
                                        <a href={course.instructorName}>
                                            <span className="absolute inset-0" />
                                            {course.instructorName}
                                        </a>
                                    </p>
                                    <p className="text-gray-600">{course.instructorName}</p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-6">
                    {[...Array(totalPages)].map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handlePageChange(index + 1)}
                            className={`mx-1 px-4 py-2 border rounded ${currentPage === index + 1 ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
                                }`}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}