'use client'
import Sidebar from "./sidebar";
import NavbarStaff from "@/components/basics/TopNav";
import { ScrollArea } from "@/components/ui/scroll-area";
import React, { useEffect, useState } from "react";
import AuthService from "@/dbUtils/userAPIs/authservice";
import NotFound from "@/app/notfound";


export default function InstructorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);  // Loading state

  useEffect(() => {
    const checkUserRole = async () => {
      await AuthService.ensureTokenIsValid();
      const token = localStorage.getItem('accessToken');
      if (token) {
        const userRole = await AuthService.getRole(token);
        setRole(userRole);
      }
      setLoading(false);  // Stop loading once role check is complete
    };

    checkUserRole();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (role !== "Instructor") {
    return <NotFound />;
  }

  return (
    <div className={`flex`}>
      <Sidebar />
      <ScrollArea className="h-screen w-full">
        <div className="w-full">
          <NavbarStaff role={role} />
        </div>
        <div className="flex justify-center">
          <div className="h-screen w-full">
            {children}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
