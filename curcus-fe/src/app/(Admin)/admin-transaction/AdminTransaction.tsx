"use client";

import React, { useEffect, useState } from "react";
import transactionService from "@/dbUtils/adminAPIs/transactionService";

const AdminTransactions = () => {
    const [transactions, setTransactions] = useState<any[]>([]); // Transaction list
    const [pageNumber, setPageNumber] = useState(1); // Current page
    const [pageSize] = useState(10); // Items per page
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [startDate, setStartDate] = useState<string>(""); // Start date filter
    const [endDate, setEndDate] = useState<string>(""); // End date filter

    const fetchTransactions = async () => {
        try {
            setLoading(true);
            setError(null);

            // Call API with startDate, endDate, pageSize, and pageNumber
            const result = await transactionService.getTransactionList(
                pageNumber,    // Current page
                pageSize,      // Items per page
            );
            if (result && Array.isArray(result.$values)) {
                setTransactions(result.$values || []); // Update transaction list
            } else {
                setTransactions([]); // Return empty list if no transactions
            }
            console.log(result.$values)
        } catch (err) {
            setError("Failed to fetch transactions.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Fetch transactions when pageNumber, startDate, or endDate changes
    useEffect(() => {
        fetchTransactions();
    }, [pageNumber, startDate, endDate]);

    const handlePageChange = (newPageNumber: number) => {
        if (newPageNumber >= 1) {
            setPageNumber(newPageNumber);
            console.log(pageNumber)
        }
    };

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
                All Transactions
            </h1>

            {error && (
                <div className="text-red-500 bg-red-100 p-4 rounded-md text-center mb-4">
                    {error}
                </div>
            )}

            {/* Date Filter Inputs */}
            {/* <div className="flex mb-4 space-x-4">
                <div>
                    <label htmlFor="startDate" className="block text-sm font-medium text-gray-600">
                        Start Date
                    </label>
                    <input
                        type="date"
                        id="startDate"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="mt-1 px-3 py-2 border border-gray-300 rounded-md"
                    />
                </div>
                <div>
                    <label htmlFor="endDate" className="block text-sm font-medium text-gray-600">
                        End Date
                    </label>
                    <input
                        type="date"
                        id="endDate"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="mt-1 px-3 py-2 border border-gray-300 rounded-md"
                    />
                </div>
                <button
                    onClick={fetchTransactions}
                    className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                    Filter
                </button>
            </div> */}

            <div className="overflow-x-auto bg-white rounded-lg shadow-md">
                <table className="min-w-full table-auto">
                    <thead>
                        <tr className="bg-gray-100 text-left">
                            <th className="px-4 py-2 font-medium text-gray-600">
                                Transaction ID
                            </th>
                            <th className="px-4 py-2 font-medium text-gray-600">Amount</th>
                            <th className="px-4 py-2 font-medium text-gray-600">
                                Description
                            </th>
                            <th className="px-4 py-2 font-medium text-gray-600">Date</th>
                            <th className="px-4 py-2 font-medium text-gray-600">Order</th>
                            <th className="px-4 py-2 font-medium text-gray-600">Payout</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-2 text-center text-gray-500"
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : transactions.length > 0 ? (
                            transactions.map((transaction) => (
                                <tr
                                    key={transaction.transactionId}
                                    className="border-b hover:bg-gray-50"
                                >
                                    <td className="px-4 py-2">{transaction.transactionId}</td>
                                    <td className="px-4 py-2">
                                        {transaction.amount
                                            ? `$${transaction.amount.toFixed(2)}`
                                            : "-"}
                                    </td>
                                    <td className="px-4 py-2">
                                        {transaction.description || "-"}
                                    </td>
                                    <td className="px-4 py-2">
                                        {new Date(transaction.createdDate).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-2">
                                        {transaction.orderId
                                            ? `${transaction.orderId} (${transaction.orderUserFullName || "-"})`
                                            : "-"}
                                    </td>
                                    <td className="px-4 py-2">
                                        {transaction.payoutId
                                            ? `${transaction.payoutId} (${transaction.payoutUserFullName || "-"})`
                                            : "-"}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-2 text-center text-gray-600"
                                >
                                    No transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between items-center mt-6">
                <button
                    onClick={() => handlePageChange(pageNumber - 1)}
                    disabled={pageNumber === 1}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300"
                >
                    Previous
                </button>
                <span className="text-lg text-gray-700">
                    Page {pageNumber}
                </span>
                <button
                    onClick={() => handlePageChange(pageNumber + 1)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default AdminTransactions;
