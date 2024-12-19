'use client'
import React, { useEffect, useState } from "react";
import AuthService from "@/dbUtils/userAPIs/authservice";
import NotFound from "@/app/notfound";
import Navbar from "../../components/basics/navbar";
import Footer from "@/components/basics/footer";


export default function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isAuthorized, setIsAuthorized] = useState(true);
    const [role, setRole] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUserRole = async () => {
            await AuthService.ensureTokenIsValid();
            try {
                const token = localStorage.getItem('accessToken');
                if (token) {
                    const userRole = await AuthService.getRole(token);
                    setRole(userRole);
                    setIsAuthorized(userRole === "Student");
                }
                setLoading(false);
            } catch (err) {
            }
        };

        checkUserRole();
    }, []);

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!isAuthorized) {
        return <NotFound />;
    }

    return (
        <div>
            <Navbar />
            <div className="min-h-[80vh]">{children}</div>
            <Footer />
        </div>
    );
}
