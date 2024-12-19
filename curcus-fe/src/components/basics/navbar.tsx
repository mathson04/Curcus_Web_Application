"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import UserProfile from "@/components/basics/user-profile-bt";
import { ButtonAsChild } from "@/components/ui/login-button";
import AuthService from "@/dbUtils/userAPIs/authservice";
import { Cart } from "./cart";

export default function Navbar() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Default to false

  useEffect(() => {
    // Only run this after component mounts (on the client)
    const checkAuth = () => {
      setIsAuthenticated(AuthService.isAuthenticated());
    };

    checkAuth(); // Initial check
    AuthService.subscribe(checkAuth); // Subscribe to auth changes

    return () => {
      AuthService.unsubscribe(checkAuth); // Cleanup on unmount
    };
  }, []);

  return (
    <nav className="bg-white shadow-md shadow-black/5 w-full flex relative justify-between items-center mx-auto md:px-7 h-20 z-50">
      <div className="hidden md:block">
        <Link href="/" className="inline-block py-2 px-3 hover:bg-gray-200 rounded-full font-semibold">
          <div className="flex items-center relative cursor-pointer whitespace-nowrap">Home</div>
        </Link>
        <Link href="/courses" className="inline-block py-2 px-3 hover:bg-gray-200 rounded-full font-semibold">
          <div className="flex items-center relative cursor-pointer whitespace-nowrap">View Courses</div>
        </Link>
        <Link href="#" className="inline-block py-2 px-3 hover:bg-gray-200 rounded-full font-semibold">
          <div className="flex items-center relative cursor-pointer whitespace-nowrap">Enrolled Course</div>
        </Link>
        <Link href="#" className="inline-block py-2 px-3 hover:bg-gray-200 rounded-full font-semibold">
          <div className="flex items-center relative cursor-pointer whitespace-nowrap">About Us</div>
        </Link>
        <Link href="/term" className="inline-block py-2 px-3 hover:bg-gray-200 rounded-full font-semibold">
          <div className="flex items-center relative cursor-pointer whitespace-nowrap">Term And Policy</div>
        </Link>

      </div>

      <Link href="/" className="flex items-center py-3 border-b border-b-gray-400 text-sm md:text-2xl md:mr-32">
        <h2 className="font-bold">C U R C U S</h2>
      </Link>

      <div className="flex-initial">
        <div className="flex justify-end items-center relative">
          {isAuthenticated ? (
            <div className="flex mr-4 mt-1">
              <div className="flex items-center">
                <div className="block relative">
                  <Cart />
                </div>
              </div>
              <div className="inline relative">
                <div className="inline-flex relative px-2 border rounded-full hover:bg-gray-300 active:bg-gray-300 focus:outline-none focus:ring-gray-300">
                  <UserProfile />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex mr-4 mt-1">
              <div className="inline relative">
                <ButtonAsChild />
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
