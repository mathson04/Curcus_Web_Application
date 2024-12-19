'use client';
import React, { useEffect, useState } from 'react';
import adminPayoutListService from '@/dbUtils/adminAPIs/adminPayoutListService';

const AdminPayoutOfInstructor = () => {
    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [payouts, setPayouts] = useState<any[]>([]);

    // Function to fetch payout data
    const fetchPayouts = async () => {
        setLoading(true);
        setError('');
        try {
            const result = await adminPayoutListService.getPayoutList(pageNumber, pageSize);
            console.log('Payouts data:', result);

            if (result && result.$values && Array.isArray(result.$values)) {
                setPayouts(result.$values);
            } else {
                setError('Invalid data format received from API.');
            }

            if (result.totalRecords !== undefined) {
                setTotalRecords(result.totalRecords);
            }
        } catch (err: any) {
            setError(err.message || 'Error fetching payouts');
        } finally {
            setLoading(false);
        }
    };

    // Fetch payouts when page number or page size changes
    useEffect(() => {
        fetchPayouts();
    }, [pageNumber, pageSize]);

    // Handle approving a payout
    const handleApproveClick = async (payoutId: number) => {
        try {
            console.log('Approving Payout ID:', payoutId);

            // Call the service to approve the payout
            await adminPayoutListService.updatePayoutStatusToCompleted(payoutId);

            setMessage(`Payout ${payoutId} status updated successfully!`);
            fetchPayouts(); // Refresh the list after updating
        } catch (error: any) {
            console.error('Error updating payout:', error);

            if (error.response) {
                // If the error response is available (e.g., from axios)
                console.error('Response error:', error.response);
                setError(error.response.data?.message || 'Failed to update payout');
            } else {
                // Handle other errors (network issues, etc.)
                setError(error.message || `Failed to update payout ${payoutId}`);
            }
        }
    };

    // Handle page number change
    const handlePageChange = (newPageNumber: number) => {
        if (newPageNumber >= 1) {
            setPageNumber(newPageNumber);
        }
    };

    // Handle page size change
    const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setPageSize(Number(e.target.value));
        setPageNumber(1); // Reset to first page when page size changes
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4 text-center">Payout List</h1>

            {/* Display success message */}
            {message && <p className="text-green-500 font-medium mb-4">{message}</p>}

            {/* Display error message */}
            {error && <p className="text-red-500 font-medium mb-4">{error}</p>}

            {/* Display loading or payout data */}
            {loading ? (
                <p className="text-gray-500">Loading...</p>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-collapse border border-gray-200">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="px-4 py-2 border border-gray-200 text-left">Payout ID</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">Card Name</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">Card Number</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">Provider</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">Tax Number</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">Amount</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">Created Date</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">User ID</th>
                                    <th className="px-4 py-2 border border-gray-200 text-left">Order Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {payouts.map((payout) => (
                                    <tr key={payout.payoutId}>
                                        <td className="px-4 py-2 border border-gray-200">{payout.payoutId}</td>
                                        <td className="px-4 py-2 border border-gray-200">{payout.cardName ?? 'N/A'}</td>
                                        <td className="px-4 py-2 border border-gray-200">{payout.cardNumber ?? 'N/A'}</td>
                                        <td className="px-4 py-2 border border-gray-200">{payout.cardProvider ?? 'N/A'}</td>
                                        <td className="px-4 py-2 border border-gray-200">{payout.taxNumber ?? 'N/A'}</td>
                                        <td className="px-4 py-2 border border-gray-200">{payout.amount ?? 0}</td>
                                        <td className="px-4 py-2 border border-gray-200">{payout.createdDate ?? 'N/A'}</td>
                                        <td className="px-4 py-2 border border-gray-200">{payout.userId}</td>
                                        <td className="border px-4 py-2">
                                            {payout.orderStatusId === 1 ? (
                                                <button
                                                    onClick={() => handleApproveClick(payout.payoutId)}
                                                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                                                >
                                                    Approve
                                                </button>
                                            ) : payout.orderStatusId === 2 ? (
                                                <span className="text-green-600 font-bold">Completed</span>
                                            ) : payout.orderStatusId === 3 ? (
                                                <span className="text-red-600 font-bold">Cancelled</span>
                                            ) : (
                                                <span className="text-gray-600 font-bold">Unknown</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Controls */}
                    <div className="flex justify-between items-center mt-4">
                        <button
                            onClick={() => handlePageChange(pageNumber - 1)}
                            disabled={pageNumber === 1}
                            className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <span className="text-gray-700">Page {pageNumber}</span>
                        <button
                            onClick={() => handlePageChange(pageNumber + 1)}
                            className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>

                    {/* Page Size Selector */}
                    <div className="mt-4">
                        <label htmlFor="pageSize" className="mr-2 text-gray-700">Items per page:</label>
                        <select
                            id="pageSize"
                            onChange={handlePageSizeChange}
                            value={pageSize}
                            className="px-2 py-1 border rounded"
                        >
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                        </select>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminPayoutOfInstructor;
