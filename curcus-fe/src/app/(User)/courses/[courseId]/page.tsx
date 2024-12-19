'use client';
import { useParams } from 'next/navigation';
import useSWR from 'swr';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { fetchCourseById, checkBookmark, toggleBookmark, fetchOwnedCourses } from '@/dbUtils/userAPIs/courseservice';
import { CartItem } from '@/dbUtils/userAPIs/cartService';
import axiosAuth from '@/dbUtils/axiosAuth';
interface CourseStep {
    $id: string;
    stepName: string;
    duration: number;
    summary: string;
    attachment?: string;
}
interface OwnedCourse {
    courseId: number;
    courseName: string;
}
export default function CourseDetails() {
    const { courseId } = useParams<{ courseId?: string }>();
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isAuthorized, setIsAuthorized] = useState(false);
    const { data: course, error, isLoading } = useSWR(courseId ? `/Course/get-course-by-id?id=${courseId}` : null, () => fetchCourseById(courseId!));
    const { data: bookmarkData } = useSWR(courseId && isAuthorized ? `/Bookmark/check-exist?courseId=${courseId}` : null, () => checkBookmark(courseId!));
    const [buttonText, setButtonText] = useState("Add To Cart");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isOwned, setIsOwned] = useState(false);
    const [isLoadingOwnership, setIsLoadingOwnership] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        setIsAuthorized(!!token);
    }, []);


    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        setIsAuthorized(!!token);

        if (token && courseId) {
            const checkOwnership = async () => {
                try {
                    const ownedCourseIds = await fetchOwnedCourses(1, 100); // Pass pagination params
                    const owned = ownedCourseIds.includes(parseInt(courseId));
                    setIsOwned(owned);
                    if (owned) {
                        setButtonText("Owned");
                    }
                } catch (error) {
                    console.error("Error fetching owned courses:", error);
                } finally {
                    setIsLoadingOwnership(false); // Đánh dấu hoàn tất
                }
            };

            checkOwnership();
        } else {
            setIsLoadingOwnership(false); // Nếu không có token, kết thúc trạng thái loading
        }
    }, [courseId]);

    useEffect(() => {
        if (bookmarkData) {
            setIsBookmarked(bookmarkData.data);
        }
    }, [bookmarkData]);

    const handleClick = async () => {
        if (isOwned) {
            return; // Do nothing if the course is already owned
        }
        const token = localStorage.getItem("accessToken");
        if (!token) {
            setErrorMessage("Please login to use this function");
            return;
        }

        if (!courseId || !course) {
            console.error("Course ID or course data is undefined");
            return;
        }

        try {
            // Get the current cart from sessionStorage
            const existingCart = sessionStorage.getItem("cartItems");
            const cart: CartItem[] = existingCart ? JSON.parse(existingCart) : [];

            // Check if the course is already in the cart
            if (cart.some((item) => item.courseId === parseInt(courseId))) {
                setErrorMessage("This course is already in your cart.");
                return;
            }

            // Calculate the original price with discount
            const coursePrice = (course.price ?? 0) * (1 - (course.discount ?? 0));

            // Create the cart item
            const cartItem: CartItem = {
                courseId: parseInt(courseId),
                courseName: course.courseName,
                summary: course.summary,
                content: course.content,
                coursePrice,
                percent: course.discount ?? 0,
            };

            // Add the new cart item
            cart.push(cartItem);
            sessionStorage.setItem("cartItems", JSON.stringify(cart));

            console.log("Added to cart:", cartItem);
            setButtonText("Added");
            setErrorMessage(null);

            // Revert button text after a delay
            setTimeout(() => setButtonText("Add To Cart"), 1000);
        } catch (error: any) {
            console.error("Error adding to cart:", error);
            setErrorMessage(error.message || "Failed to add to cart");
        }
    }

    const handleToggleBookmark = async () => {
        try {
            await toggleBookmark(courseId!, isBookmarked);
            setIsBookmarked(!isBookmarked);
        } catch (error) {
            console.error("Error toggling bookmark:", error);
        }
    };

    if (isLoading) {
        return <p>Loading...</p>;
    }

    if (error || !course) {
        return <p>Error loading course details.</p>;
    }

    const originalPrice = (course?.price ?? 0) * (1 - (course?.discount ?? 0));

    return (
        <motion.div
            className="bg-gray-100 transition-opacity duration-500 ease-in-out"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            exit={{ opacity: 0, y: 50 }}
        >
            <div className="container mx-auto px-4 py-8 ">
                <div className="flex flex-wrap justify-center -mx-4">
                    <motion.div className="w-full md:w-1/2 px-4 mb-8 flex justify-center" initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.3 }}>
                        <img
                            src="https://omisell.com/vi-vn/wp-content/uploads/sites/2/2021/12/tao-va-ban-khoa-hoc-truc-tuyen.jpg"
                            alt="Course"
                            className="w-full h-auto rounded-lg shadow-md mb-4"
                            id="mainImage"
                        />
                    </motion.div>
                    <motion.div className="w-full md:w-1/2 px-4 bg-white p-8 rounded-lg shadow-[0px_10px_15px_9px_#DDE4F1] mb-10">
                        <h2 className="text-3xl font-bold mb-2 flex items-center">
                            {course.courseName}
                            {isAuthorized && (
                                <button
                                    className={`ml-2 ${isBookmarked ? 'text-yellow-500' : 'text-gray-400'} hover:text-yellow-500`}
                                    onClick={handleToggleBookmark}
                                    aria-label={isBookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
                                >
                                    {isBookmarked ? '★' : '☆'}
                                </button>
                            )}
                        </h2>
                        <p className="text-gray-600 mb-4">Summary: {course.summary}</p>
                        <div className="mb-4">
                            <span className="text-2xl font-bold mr-2">
                                {originalPrice.toFixed(2)} VND
                            </span>
                            <span className="text-gray-500 line-through">
                                {course?.price?.toFixed(2) ?? "N/A"} VND
                            </span>
                        </div>
                        <p className="text-gray-700 mb-6">{course.content}</p>
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Instructor: {course.instructorName}</h3>
                            <p className="text-gray-600">Category: {course.categoryName}</p>
                        </div>

                        <div className="mt-6">
                            {isLoadingOwnership ? (
                                <div className="bg-gradient-to-r from-gray-500 to-gray-600 text-white hover:from-gray-600 hover:to-gray-700"></div> // Hoặc 1 placeholder
                            ) : (
                                <button
                                    className={`font-bold py-3 px-5 rounded-lg shadow-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-300 ${isOwned
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-gray-500 to-gray-600 text-white hover:from-gray-600 hover:to-gray-700'
                                        }`}
                                    onClick={handleClick}
                                    disabled={isOwned}
                                >
                                    {buttonText}
                                </button>
                            )}
                            {errorMessage && <p className="text-red-500 mt-2">{errorMessage}</p>}
                        </div>
                    </motion.div>

                </div>
                {/* Video and Details Section */}
                <motion.div className="mt-12 flex flex-wrap bg-white p-8 rounded-lg shadow-[0px_10px_15px_9px_#DDE4F1] mb-10">
                    <div className="flex-1 bg-white p-8 rounded-lg ">
                        <h3 className="text-3xl font-semibold mb-4 text-gray-800">Details</h3>
                        <div className="text-lg text-gray-700 space-y-2">
                            <p><strong>Instructor:</strong> {course.instructorName}</p>
                            <p><strong>Category:</strong> {course.categoryName}</p>
                            <p><strong>Total Duration:</strong> {course.totalDuration} minutes</p>
                            <p><strong>Step Number:</strong> {course.stepNumber}</p>
                            <p><strong>Rating:</strong> {course.rating}</p>
                            <p><strong>Allow Comments:</strong> {course.allowComment === "1" ? "Yes" : "No"}</p>
                        </div>
                    </div>
                    <div className="flex-1 bg-white p-8 rounded-lg">
                        <video
                            className="w-full rounded-lg shadow-lg"
                            controls
                            src={`https://filestoragebucket.blob.core.windows.net/files/${course.attachment}`} // Ensure 'course' is the correct variable
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </motion.div>

                <div className="mt-12 bg-white p-8 rounded-lg shadow-[0px_10px_15px_9px_#DDE4F1] mb-10">
                    <h3 className="text-3xl font-semibold mb-4 text-gray-800">Steps</h3>
                    <ol className="relative border-l border-gray-200 dark:border-gray-700 space-y-6 text-gray-800">
                        {course.courseStepViewModel.$values.map((step: CourseStep, index: number) => (
                            <li key={step.$id} className="ml-8">
                                <span className={`absolute -left-4 flex items-center justify-center w-10 h-10 ${index === 0 ? 'bg-green-300 dark:bg-green-900' : 'bg-gray-200 dark:bg-gray-700'} rounded-full ring-4 ring-white dark:ring-gray-900`}>
                                    <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 16">
                                        <path d="M18 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2ZM6.5 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3.014 13.021l.157-.625A3.427 3.427 0 0 1 6.5 9.571a3.426 3.426 0 0 1 3.322 2.805l.159.622-6.967.023ZM16 9.571a3.426 3.426 0 0 1 3.329 2.825l.158.625-6.958.021.159-.625A3.426 3.426 0 0 1 16 9.571Z" />
                                    </svg>
                                </span>
                                <h3 className="flex items-center mb-1 text-lg font-semibold">{step.stepName}</h3>
                                <p className="mb-1 text-base font-normal text-gray-500">{step.summary}</p>
                                <p className="mb-1 text-base font-normal text-gray-500">{step.duration} minutes</p>

                                {isAuthorized && (
                                    <>
                                        <a
                                            href={`https://filestoragebucket.blob.core.windows.net/files/${course.attachment}`}
                                            download={course.attachment}
                                            className="text-blue-500 hover:underline mb-2"
                                        >
                                            Download Attachment
                                        </a>
                                    </>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </motion.div>
    );
}
