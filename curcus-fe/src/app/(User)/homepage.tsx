"use client";
import React, { useEffect, useState } from "react";
import MyCarousel from "@/components/homepage/Carousel";
import AuthService from "@/dbUtils/userAPIs/authservice";
import { useRouter } from "next/navigation";
import { Top5BestCourses } from "@/components/homepage/top5bestcourses";
import { Category } from "@/components/homepage/Category";
import { ArrowUpCircle, BookOpen, Users, Trophy, Clock, Search, ChevronLeft, ChevronRight } from "lucide-react";

function Homepage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleAuthChange = () => {
      if (AuthService.isAuthenticated()) {
        router.refresh();
      }
    };

    AuthService.subscribe(handleAuthChange);
    document.title = "Curcus Home";

    return () => {
      AuthService.unsubscribe(handleAuthChange);
    };
  }, []);

  const carouselItems = [
    {
      image: "https://i.ytimg.com/vi/_E2XtbpMQmI/maxresdefault.jpg",
      title: "Learn at Your Own Pace",
      description: "Flexible learning schedule that fits your lifestyle"
    },
    {
      image: "https://www.bluesky-pr.com/hs-fs/hubfs/lecturer.png?width=600&name=lecturer.png",
      title: "Expert Instructors",
      description: "Learn from industry professionals"
    },
    {
      image: "https://www.riseup.ai/hs-fs/hubfs/teamwork.jpg?width=750&name=teamwork.jpg",
      title: "Interactive Learning",
      description: "Engage with real-world projects and assignments"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b">
      <div className="mb-8">
        <MyCarousel />
      </div>
      {/* Featured Courses */}
      <div className="mt-16 mb-12">
        <Top5BestCourses />
      </div>
      {/* Categories */}
      <div className="mb-16">
        <Category />
      </div>
      {/* Enhanced Hero Carousel */}
      <div className="relative overflow-hidden h-[600px] group">
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {carouselItems.map((item, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <div className="relative h-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40 flex items-center justify-center">
                  <div className="text-center text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                      {item.title}
                    </h2>
                    <p className="text-2xl text-gray-200">{item.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/20 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-black/30 transition-all duration-300 opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/20 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-black/30 transition-all duration-300 opacity-0 group-hover:opacity-100"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>





      {/* Enhanced Testimonials */}
      <div className="py-20 bg-gradient-to-b from-gray-100 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-purple-900">
              Student Success Stories
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                name: "Sarah Johnson",
                role: "Web Developer",
                quote: "The courses here transformed my career. I went from knowing nothing about web development to landing my dream job in just 6 months!"
              },
              {
                name: "Michael Chen",
                role: "Data Scientist",
                quote: "The instructors are world-class and the course content is incredibly comprehensive. I couldn't have asked for a better learning experience."
              },
              {
                name: "Emma Davis",
                role: "UX Designer",
                quote: "The practical projects and hands-on approach helped me build a strong portfolio. I'm now working at a top tech company!"
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-black to-purple-900 rounded-full mb-4 flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <p className="text-indigo-800 font-medium">{testimonial.role}</p>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced CTA Section */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black to-purple-900 transform -skew-y-6"></div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-gray-100">
            Join thousands of students already learning with us
          </p>
          <button className="bg-white text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl">
            Get Started Today
          </button>
        </div>
      </div>

      {/* Enhanced Contact Form */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-purple-900">
                Get in Touch
              </span>
            </h2>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-black focus:ring-2 focus:ring-indigo-200 transition-all duration-300 text-lg"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-black focus:ring-2 focus:ring-indigo-200 transition-all duration-300 text-lg"
                  />
                </div>
              </div>
              <div className="relative">
                <textarea
                  placeholder="Your Message"
                  rows={6}
                  className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-black focus:ring-2 focus:ring-indigo-200 transition-all duration-300 text-lg resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-black to-purple-900 text-white py-4 rounded-xl font-bold text-lg hover:from-black hover:to-purple-950 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-black to-purple-900 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
        >
          <ArrowUpCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default Homepage;