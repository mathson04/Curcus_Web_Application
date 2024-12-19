import { getCategories } from "@/dbUtils/userAPIs/homepageService";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Book, Code, Palette, Brain, Music, Camera, ChartBar } from "lucide-react";

interface Category {
    categoryName: string;
    id: number;
}

const categoryIcons: { [key: string]: any } = {
    Programming: Code,
    Design: Palette,
    Business: ChartBar,
    Music: Music,
    Photography: Camera,
    "Data Science": Brain,
    Languages: "Language",
    Default: Book,
};

export const Category = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories(1, 10);
                if (response?.data.$values) setCategories(response?.data.$values);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const getIconComponent = (categoryName: string) => {
        const Icon = categoryIcons[categoryName] || categoryIcons.Default;
        return Icon;
    };

    return (
        <section className="py-20 bg-gray-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="container mx-auto px-4"
            >
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-purple-900">
                            Explore Our Categories
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-gray-600 text-lg max-w-2xl mx-auto"
                    >
                        Discover a wide range of courses across different domains to enhance your skills
                    </motion.p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4"
                >
                    {categories.map((category, index) => {
                        const IconComponent = getIconComponent(category.categoryName);

                        return (
                            <motion.div
                                key={category.categoryName}
                                variants={item}
                                onHoverStart={() => setHoveredIndex(index)}
                                onHoverEnd={() => setHoveredIndex(null)}
                                className="relative"
                            >
                                <motion.a
                                    href={`/courses/category/${category.categoryName}`}
                                    className="block h-full"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <div className="relative overflow-hidden h-full bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-black to-purple-900 transform origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />

                                        <div className="p-8">
                                            <div className="mb-6">
                                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center transform transition-transform duration-300 ${hoveredIndex === index ? 'scale-110' : ''
                                                    }`}>
                                                    <IconComponent className={`w-7 h-7 transform transition-all duration-300 ${hoveredIndex === index
                                                        ? 'text-black scale-110'
                                                        : 'text-gray-600'
                                                        }`} />
                                                </div>
                                            </div>

                                            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-black transition-colors duration-300">
                                                {category.categoryName}
                                            </h3>

                                            <div className="flex items-center text-gray-500">
                                                <span className="text-sm">Explore courses →</span>
                                            </div>

                                            {hoveredIndex === index && (
                                                <motion.div
                                                    initial={{ scale: 0.8, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-black to-purple-900"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </motion.a>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Category Stats with updated background */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 px-4"
                >
                    {[
                        { label: "Total Categories", value: categories.length },
                        { label: "Active Students", value: "10,000+" },
                        { label: "Total Courses", value: "500+" },
                        { label: "Success Rate", value: "95%" }
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 text-center border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300"
                        >
                            <div className="text-2xl font-bold text-black mb-2">
                                {stat.value}
                            </div>
                            <div className="text-gray-600 text-sm">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* New Feature Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="mt-20 text-center"
                >
                    <div className="inline-block px-6 py-3 bg-white rounded-full shadow-md border border-gray-200">
                        <span className="text-gray-600">
                            New courses added weekly!
                            <span className="text-black font-medium ml-2">
                                Stay tuned →
                            </span>
                        </span>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};