import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from 'next/link'
import { getbestsellingcourses } from "@/dbUtils/userAPIs/homepageService";

export const Top5BestCourses = () => {
    const [courses, setCourses] = useState<BestSellingCourse[]>([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const currentDate = new Date();
                const year = currentDate.getFullYear();
                const month = currentDate.getMonth() + 1;
                const response = await getbestsellingcourses(2024, 4);
                setCourses(response);
            } catch (error) {
                console.error("Error fetching courses:", error);
            }
        }

        fetchCourses();
    }, [])

    return (
        // <div className="flex">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: "easeOut" }}
            className="flex p-6 bg-white "
        >
            <div className="w-1/3 pl-5 flex items-center">
                <h2 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-black to-purple-900 text-5xl drop-shadow-sm">
                    Our Best Selling Courses In This Month
                </h2>
            </div>
            <div className="w-2/3 flex justify-center h-full">
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                        // slidesToScroll: 1
                    }}

                    className="w-5/6 h-72"
                >
                    <CarouselContent className=" -mt-1 h-[360px]">
                        {courses.map((items, index) => (
                            <CarouselItem key={index} className="pt-1 md:basis-1/2">
                                <Link href={`/courses/${items.courseId}`}
                                    className="block transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <Card className="h-[300px]
                                    border border-gray-300 
    shadow-lg 
    hover:shadow-2xl 
    transition-shadow 
    duration-300 
    bg-white/80 
    backdrop-blur-sm
    hover:border-fuchsia-200 
    hover:ring-2 
    hover:ring-fuchsia-100/50">
                                        <CardHeader>
                                            <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-black to-purple-900">{items.courseName}</CardTitle>
                                            <CardDescription>{items.summary}</CardDescription>
                                        </CardHeader>
                                        <CardContent className="grid gap-4">
                                            <div className=" flex items-center space-x-4 rounded-md border p-4 bg-white/50 shadow-sm">
                                                <div className="flex-1 space-y-1">
                                                    <p className="text-sm font-medium leading-none text-black">
                                                        Price: {items.Price}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        Duration: {items.totalDuration}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        Steps: {items.stepNumbers}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    {/* </div> */}
                                </Link>
                            </CarouselItem>

                        ))}
                    </CarouselContent>
                    {/* <CarouselPrevious /> */}
                    <CarouselNext className="shadow-md border border-gray-200 hover:bg-fuchsia-50 transition-colors" />
                </Carousel>
            </div>
        </motion.div >
        // </div>
    );
};