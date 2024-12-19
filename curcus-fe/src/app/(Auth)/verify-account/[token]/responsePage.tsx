"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { verifyEmail } from "@/dbUtils/userAPIs/mailService";

export default function RedirectPage() {
    const { token } = useParams<{ token: string }>();
    const router = useRouter();
    const [message, setMessage] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [countdown, setCountdown] = useState<number>(5);

    useEffect(() => {
        if (!token) return;

        // Call the verification API
        const verifyAccount = async () => {
            try {
                const response = await verifyEmail(token);
                setMessage(response.message);
                setError(null);

                // Start a timeout for redirection after success
                const countdownInterval = setInterval(() => {
                    setCountdown((prev) => prev - 1);
                }, 1000);

                const redirectTimeout = setTimeout(() => {
                    clearInterval(countdownInterval);
                    router.push("/login"); // Redirect to login page after countdown
                }, 5000);

                // Cleanup function to clear timers when the component unmounts
                return () => {
                    clearInterval(countdownInterval);
                    clearTimeout(redirectTimeout);
                };
            } catch (error: any) {
                setError(error.response?.data?.detail || "Verification failed. Please try again.");
            }
        };

        verifyAccount();
    }, [token, router]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            {error ? (
                <div className="text-red-500">
                    <h2>Verification Failed</h2>
                    <p>{error}</p>
                </div>
            ) : (
                <div>
                    <h2 className="text-green-500">Verification Successful</h2>
                    <p>{message}</p>
                    <p>Redirecting to login page in {countdown} seconds...</p>
                </div>
            )}
        </div>
    );
}
