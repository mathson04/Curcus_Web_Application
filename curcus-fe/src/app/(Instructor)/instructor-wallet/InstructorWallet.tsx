"use client";


import React, { useEffect, useState } from "react";
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import WalletService from "@/dbUtils/instructorAPIs/WalletService ";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ChartData {
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        backgroundColor: string;
        borderColor: string;
        borderWidth: number;
    }[];
}

const InstructorWallet = () => {
    const [transactions, setTransactions] = useState<any[]>([]); // To store all transactions
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [transactionsPerPage] = useState<number>(10); // Number of transactions per page
    const [chartData, setChartData] = useState<ChartData>({
        labels: [],
        datasets: [
            {
                label: 'Income (Order)',
                data: [],
                backgroundColor: '#36A2EB',
                borderColor: '#36A2EB',
                borderWidth: 1
            },
            {
                label: 'Expense (Payout)',
                data: [],
                backgroundColor: '#FF5733',
                borderColor: '#FF5733',
                borderWidth: 1
            },
            {
                label: 'Net Balance',
                data: [],
                backgroundColor: '#FFC107',
                borderColor: '#FFC107',
                borderWidth: 1
            }
        ]
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const transactionData = await WalletService.getTransactions();
                if (transactionData && Array.isArray(transactionData.$values)) {
                    setTransactions(transactionData.$values); // Save all data in state

                    // Group data by date for chart
                    const groupedData = groupTransactionsByDate(transactionData.$values);
                    setChartData({
                        labels: groupedData.labels,
                        datasets: [
                            {
                                label: 'Income (Order)',
                                data: groupedData.incomeData,
                                backgroundColor: '#36A2EB',
                                borderColor: '#36A2EB',
                                borderWidth: 1
                            },
                            {
                                label: 'Expense (Payout)',
                                data: groupedData.expenseData,
                                backgroundColor: '#FF5733',
                                borderColor: '#FF5733',
                                borderWidth: 1
                            },
                            {
                                label: 'Net Balance',
                                data: groupedData.netBalanceData,
                                backgroundColor: '#FFC107',
                                borderColor: '#FFC107',
                                borderWidth: 1
                            }
                        ]
                    });
                } else {
                    setTransactions([]);
                }
            } catch (err) {
                setError("Failed to fetch data.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []); // Fetch all data once when component mounts

    const groupTransactionsByDate = (transactions: any[]) => {
        const groupedData: { [key: string]: { income: number, expense: number } } = {};
        const labels: string[] = [];
        const incomeData: number[] = [];
        const expenseData: number[] = [];
        const netBalanceData: number[] = [];

        transactions.forEach((transaction) => {
            const date = new Date(transaction.createdDate).toLocaleDateString();
            if (!groupedData[date]) {
                groupedData[date] = { income: 0, expense: 0 };
                labels.push(date);
            }

            if (transaction.description.includes("Order")) {
                groupedData[date].income += transaction.amount;
            } else if (transaction.description.includes("Payout")) {
                groupedData[date].expense += transaction.amount;
            }
        });

        labels.forEach((label) => {
            incomeData.push(groupedData[label].income);
            expenseData.push(groupedData[label].expense);
            netBalanceData.push(groupedData[label].income - groupedData[label].expense);
        });

        return { labels, incomeData, expenseData, netBalanceData };
    };

    // Calculate the current transactions to display based on the page number
    const indexOfLastTransaction = currentPage * transactionsPerPage;
    const indexOfFirstTransaction = indexOfLastTransaction - transactionsPerPage;
    const currentTransactions = transactions.slice(indexOfFirstTransaction, indexOfLastTransaction);

    // Pagination function
    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    // Pagination buttons
    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(transactions.length / transactionsPerPage); i++) {
        pageNumbers.push(i);
    }

    // Buttons for "Previous" and "Next"
    const prevPage = () => setCurrentPage(prev => prev > 1 ? prev - 1 : prev);
    const nextPage = () => setCurrentPage(prev => prev < pageNumbers.length ? prev + 1 : prev);

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-gray-200 to-gray-300 min-h-screen pt-8">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl w-full">
                <h3 className="text-2xl font-bold text-center mb-4">Transaction History</h3>
                {loading ? (
                    <p className="text-gray-500 text-lg text-center">Loading transactions...</p>
                ) : (
                    <>
                        <div className="mb-8">
                            <Bar
                                data={chartData}
                                options={{
                                    responsive: true,
                                    plugins: {
                                        title: {
                                            display: true,
                                            text: 'Transactions Overview (Income vs Expense)'
                                        },
                                        tooltip: {
                                            mode: 'index',
                                            intersect: false,
                                        },
                                    },
                                    scales: {
                                        x: {
                                            beginAtZero: true
                                        },
                                    }
                                }}
                            />
                        </div>

                        <table className="min-w-full border border-gray-300 mt-8">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="py-2 px-4 border-b border-r">Transaction ID</th>
                                    <th className="py-2 px-4 border-b border-r">Amount</th>
                                    <th className="py-2 px-4 border-b border-r">Description</th>
                                    <th className="py-2 px-4 border-b">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentTransactions.length > 0 ? (
                                    currentTransactions.map((transaction, index) => (
                                        <tr key={index} className="border-b">
                                            <td className="text-center py-2 px-4 border-r">{transaction.$id || "N/A"}</td>
                                            <td className="text-center py-2 px-4 border-r">{transaction.amount || "N/A"}</td>
                                            <td className="py-2 px-4 border-r">{transaction.description || "N/A"}</td>
                                            <td className="text-center py-2 px-4">
                                                {transaction.createdDate
                                                    ? new Date(transaction.createdDate).toLocaleDateString()
                                                    : "N/A"}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="py-4 text-center text-gray-500">
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* Pagination Buttons */}
                        <div className="flex justify-center mt-4 space-x-2">
                            <button
                                onClick={prevPage}
                                className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:opacity-50"
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>
                            {pageNumbers.map((number) => (
                                <button
                                    key={number}
                                    onClick={() => paginate(number)}
                                    className={`px-4 py-2 border rounded-md ${currentPage === number ? 'bg-blue-500 text-white' : 'bg-white'}`}
                                >
                                    {number}
                                </button>
                            ))}
                            <button
                                onClick={nextPage}
                                className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:opacity-50"
                                disabled={currentPage === pageNumbers.length}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default InstructorWallet;
