"use client";

import React, { useEffect, useState } from "react";
import WalletService from "@/dbUtils/instructorAPIs/WalletService ";
import PayoutService from "@/dbUtils/instructorAPIs/PayoutService";

const InstructorPayoutList = () => {
    const [walletAmount, setWalletAmount] = useState<number | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [payouts, setPayouts] = useState<any[]>([]); // Payouts list
    const [payoutLoading, setPayoutLoading] = useState<boolean>(false);
    const [payoutError, setPayoutError] = useState<string | null>(null);
    const [payoutSuccess, setPayoutSuccess] = useState<string | null>(null);
    const [exceedLimitError, setExceedLimitError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [payoutAmount, setPayoutAmount] = useState<number>(0);
    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize] = useState(10); // Page size (number of items per page)
    const [totalItems, setTotalItems] = useState(0); // Total items
    const [totalPages, setTotalPages] = useState(0); // Total pages

    useEffect(() => {
        const fetchData = async () => {
            try {
                const walletData = await WalletService.getWallet();
                setWalletAmount(walletData);

                const result = await PayoutService.getPayouts(pageNumber, pageSize);
                if (result && Array.isArray(result.$values)) {
                    setPayouts(result.$values);
                    setTotalItems(result.$values.length); // Update total items with current page's items
                } else {
                    setPayouts([]);
                    setTotalItems(0);
                }

                // Get total count of records (this should be a separate API that gives total items in all pages)
                const totalData = await PayoutService.getPayouts(); // This API should return the total number of items
                if (totalData && !isNaN(totalData)) {
                    setTotalPages(Math.ceil(totalData / pageSize)); // Calculate total pages based on total items
                }
            } catch (err) {
                setError("Failed to fetch data.");
                console.error("Error fetching data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [pageNumber, pageSize]);

    const handlePayoutClick = () => {
        setPayoutAmount(0); // Reset payout amount when opening modal
        setExceedLimitError(null); // Clear any previous limit error
        setIsModalOpen(true); // Open modal when clicking payout button
    };

    const handleConfirmPayout = async () => {
        setPayoutError(null);
        setPayoutSuccess(null);
        setExceedLimitError(null);

        // Giới hạn rút tiền bằng số dư hiện có trong ví
        const payoutLimit = walletAmount ?? 0;

        // Kiểm tra nếu số tiền rút vượt quá số dư hiện có
        if (payoutAmount > payoutLimit) {
            setExceedLimitError(`Out of Money. Maximum allowed: ${payoutLimit}$`);
            return;
        }

        setPayoutLoading(true);
        try {
            await PayoutService.payout(payoutAmount);
            setPayoutSuccess("Payout initiated successfully!");
            setIsModalOpen(false);
        } catch (error) {
            setPayoutError("Failed to initiate payout.");
            console.error("Payout error:", error);
        } finally {
            setPayoutLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-6">
            {/* Wallet Information */}
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                {loading ? (
                    <p className="text-gray-500 text-lg text-center">Loading...</p>
                ) : error ? (
                    <p className="text-red-500 text-lg text-center">{error}</p>
                ) : (
                    <>
                        <h2 className="text-3xl font-bold text-center mb-4">Instructor Wallet</h2>
                        <p className="text-2xl text-center mb-4">
                            Balance:
                            <span className="font-semibold text-green-600">
                                {walletAmount !== null ? `${walletAmount}$` : "N/A"}
                            </span>
                        </p>
                    </>
                )}
                <div className="flex justify-center mt-4">
                    <button
                        className="bg-green-500 text-black py-2 px-8 rounded-lg shadow-md hover:bg-green-600 transition-all"
                        onClick={handlePayoutClick}
                    >
                        Payout
                    </button>
                </div>
                {/* Success, Error, or Limit Exceeded Message */}
                {(payoutSuccess || payoutError || exceedLimitError) && (
                    <p
                        className={`text-lg text-center mt-4 ${payoutSuccess ? "text-green-500" : "text-red-500"
                            }`}
                    >
                        {payoutSuccess || payoutError || exceedLimitError}
                    </p>
                )}
            </div>

            {/* Payout List */}
            <h2 className="text-3xl font-bold text-center mb-4">Instructor Payout List</h2>
            <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                <table className="min-w-full table-auto">
                    <thead>
                        <tr className="bg-gray-100 text-left text-sm font-semibold text-gray-700">
                            <th className="px-4 py-2 border-x">Payout Order Number</th>
                            <th className="px-4 py-2 border-x">Card Name</th>
                            <th className="px-4 py-2 border-x">Card Number</th>
                            <th className="px-4 py-2 border-x">Card Provider</th>
                            <th className="px-4 py-2 border-x">Tax Number</th>
                            <th className="px-4 py-2 border-x">Amount</th>
                            <th className="px-4 py-2 border-x">Created Date</th>
                            <th className="px-4 py-2">Order Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.isArray(payouts) && payouts.length > 0 ? (
                            payouts.map((payout) => (
                                <tr key={payout.payoutOrderNumber} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-2 border-x">{payout.payoutOrderNumber}</td>
                                    <td className="px-4 py-2 border-x">{payout.cardName}</td>
                                    <td className="px-4 py-2 border-x">{payout.cardNumber}</td>
                                    <td className="px-4 py-2 border-x">{payout.cardProvider}</td>
                                    <td className="px-4 py-2 border-x">{payout.taxNumber}</td>
                                    <td className="px-4 py-2 border-x">{payout.amount}</td>
                                    <td className="px-4 py-2 border-x">{new Date(payout.createdDate).toLocaleDateString()}</td>
                                    <td className="px-4 py-2">
                                        {payout.orderStatusId === 1 ? 'Pending' : 'Completed'}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={8} className="px-4 py-2 text-center text-gray-500">
                                    No payouts available
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
                <button
                    onClick={() => setPageNumber(pageNumber - 1)}
                    disabled={pageNumber === 1}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-400"
                >
                    Previous
                </button>
                <span className="text-lg">
                    Page {pageNumber}
                </span>
                <button
                    onClick={() => setPageNumber(pageNumber + 1)}
                    disabled={pageNumber === totalPages}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-400"
                >
                    Next
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-8 rounded-md w-96">
                        <h2 className="text-2xl font-semibold mb-4">Payout Confirmation</h2>
                        <label className="block mb-2">
                            Amount to Payout:
                            <input
                                type="number"
                                value={payoutAmount}
                                onChange={(e) => setPayoutAmount(Number(e.target.value))}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md"
                                min="1"
                            />
                        </label>
                        <div className="flex justify-between mt-4">
                            <button
                                className="bg-gray-500 text-white px-6 py-2 rounded-md"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="bg-blue-500 text-white px-6 py-2 rounded-md"
                                onClick={handleConfirmPayout}
                                disabled={payoutLoading}
                            >
                                {payoutLoading ? 'Processing...' : 'Confirm'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InstructorPayoutList;
