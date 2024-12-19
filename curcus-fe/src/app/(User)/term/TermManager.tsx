"use client"

import React, { useEffect, useState } from "react";
import TermService from "@/dbUtils/userAPIs/TermService";

interface Term {
    id: number;
    title: string;
    content: string;
}

export function TermManager() {
    const [term, setTerm] = useState<Term | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [content, setContent] = useState<string>("");
    const [policyContent, setPolicyContent] = useState("");
    const [isTermVisible, setIsTermVisible] = useState<boolean>(true); // State for Terms visibility
    const [isPolicyVisible, setIsPolicyVisible] = useState<boolean>(true); // State for Policy visibility

    useEffect(() => {
        const fetchTermAndPolicy = async () => {
            try {
                const termResponse = await TermService.getTerm();
                setTerm(termResponse.data);
                setContent(termResponse.data.content);

                const policyResponse = await TermService.getPolicy();
                setPolicyContent(policyResponse.data.content);
            } catch (err: any) {
                setError("Error fetching term or policy");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTermAndPolicy();
    }, []);

    const updateTerm = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await TermService.updateTerm(content);
            setTerm(response.data);
            setError(null);
        } catch (err: any) {
            setError("Error updating term");
            console.error(err);
        }
    };

    return (
        <div 
            className="h-screen bg-cover bg-center"
            style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?business,office')" }}
        >
            <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg opacity-95">
                {error && <p className="text-red-500">{error}</p>}
                {loading ? (
                    <p className="text-gray-700">Loading...</p>
                ) : (
                    <div className="space-y-8">
                        {/* Terms of Use Section */}
                        <div className="border p-6 rounded-lg shadow-lg bg-gray-50">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-black mx-auto">Term Of Uses</h2>
                                <button
                                    onClick={() => setIsTermVisible(!isTermVisible)}
                                    className="text-black flex items-center mt-2"
                                >
                                    <span className={`ml-2 transition-transform ${isTermVisible ? 'rotate-180' : ''}`}>
                                        &#9650; {/* Up Arrow */}
                                    </span>
                                </button>
                            </div>
                            {isTermVisible && (
                                <div className="mt-4">
                                    <textarea
                                        className="w-full h-60 p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-500 resize-none"
                                        value={content}
                                        readOnly // Set readOnly to make it non-editable
                                        style={{ maxHeight: '300px' }} // Set a max height for the textarea
                                    />
                                </div>
                            )}
                        </div>

                        {/* Privacy Policy Section */}
                        <div className="border p-6 rounded-lg shadow-lg bg-gray-50">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-black mx-auto">Privacy Policy</h2>
                                <button
                                    onClick={() => setIsPolicyVisible(!isPolicyVisible)}
                                    className="text-black flex items-center mt-2"
                                >
                                    <span className={`ml-2 transition-transform ${isPolicyVisible ? 'rotate-180' : ''}`}>
                                        &#9650; {/* Up Arrow */}
                                    </span>
                                </button>
                            </div>
                            {isPolicyVisible && (
                                <div className="mt-4">
                                    <textarea
                                        className="w-full h-60 p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-500 resize-none"
                                        value={policyContent}
                                        readOnly // Keep Privacy Policy as read-only
                                        style={{ maxHeight: '300px' }} // Set a max height for the textarea
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TermManager;
