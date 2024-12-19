"use client";
import { useParams } from "next/navigation";
import { OrderDetail, fetchDetails } from "@/dbUtils/userAPIs/orderService";
import React, { useState, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { makePayment, cancelPayment } from "@/dbUtils/userAPIs/paymentService";
import { useRouter } from "next/navigation";


const TrackedOrderCard: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const [formData, setFormData] = useState<OrderDetail>();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const router = useRouter();
    const [showNotification, setShowNotification] = useState(false);

    useEffect(() => {
        getOrderDetails();
    }, [orderId]);

    const getOrderDetails = async () => {
        setLoading(true); // Start loading
        try {
            const data = await fetchDetails(parseInt(orderId));
            setFormData(data);
            setError(null); // Clear any previous error
        } catch (error: any) {
            setError("Could not retrieve order details. Please try again later.");
        } finally {
            setLoading(false); // Stop loading
        }
    };

    const handleCancelClick = () => {
        setShowNotification(true);
      };

    const handleCancelNotification = () => {
        // Simply close the notification box
        setShowNotification(false);
      };

    const makePaymentRequest = async (orderId: number) => {
        try {
            const response = await makePayment(orderId);
            router.push(response);
        } catch (error) {
            console.log("Failed to make payment:", error);
        }
    }

    const handleConfirmCancel = async (orderId: number) => {
        try {
            await cancelPayment(orderId);
        } catch (error) {
          console.log("Error Cancelling", error);
        }
        console.log("Confirmed cancellation");
        setShowNotification(false);
        // Additional actions after confirmation can be placed here, such as:
        router.replace("/tracked-orders");
      };


    interface NotificationBoxProps {
        onConfirm: () => void;
        onCancel: () => void;
      }
      
      const NotificationBox: React.FC<NotificationBoxProps> = ({
        onConfirm,
        onCancel,
      }) => (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-20">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full">
            <div className="p-5 border-b border-gray-200">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Confirm
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Are you sure you want to cancel?
              </p>
            </div>
            <div className="px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm transition duration-150 ease-in-out"
                onClick={onConfirm}
              >
                Confirm
              </button>
              <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition duration-150 ease-in-out"
                onClick={onCancel}
              >
                Cancel.
              </button>
            </div>
          </div>
        </div>
      );

    return (
        <div className="flex flex-col lg:flex-row lg:space-x-4">
            <div className="flex-1">
                <div className="flex flex-col h-full lg:mt-8 mr-5 lg:mr-28 relative">
                    {loading ? (
                        <p className="text-gray-500 font-medium">Loading...</p>
                    ) : error ? (
                        <p className="text-red-500 font-medium">{error}</p>
                    ) : (
                        <ScrollArea className="max-h-[500px] lg:max-h-[615px] overflow-y-auto w-full">
                            <div className="bg-white py-3 px-3 rounded-lg mb-8 flex flex-col items-center justify-center w-full font-nunito text-slate-600">
                                <section className="max-w-full lg:max-w-[720px] w-full mx-4">
                                    <div className="flex justify-between items-center">
                                        <h1 className="my-2 text-xl font-semibold sm:text-2xl">
                                            Order Details
                                        </h1>
                                    </div>
                                    <div className="w-full mt-3 mb-3">
                                        <h2 className="text-lg font-bold my-2">
                                            User Info
                                        </h2>
                                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                                            <div className="w-full">
                                                <dl className="text-black divide-y divide-gray-200">
                                                    <div className="flex flex-col py-2">
                                                        <dt className="mb-1 text-gray-500 text-md">
                                                            FullName
                                                        </dt>
                                                        <dd className="text-md font-medium text-gray-900">
                                                            {formData?.fullName}
                                                        </dd>
                                                    </div>
                                                    <div className="flex flex-col pt-2">
                                                        <dt className="mb-1 text-gray-500 text-md">Phone Number</dt>
                                                        <dd className="text-md font-medium text-gray-900">
                                                            {formData?.phoneNumber}
                                                        </dd>
                                                    </div>
                                                </dl>
                                            </div>
                                            <div className="w-full">
                                                <dl className="text-black divide-y divide-gray-200">
                                                    <div className="flex flex-col py-2">
                                                        <dt className="mb-1 text-gray-500 text-md">
                                                            Address
                                                        </dt>
                                                        <dd className="text-md font-medium text-gray-900">
                                                            {formData?.address}
                                                        </dd>
                                                    </div>
                                                </dl>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-full mb-3">
                                        <h2 className="text-lg font-bold my-2">Courses:</h2>
                                        <div className="divide-y divide-gray-200 w-full">
                                            {formData?.courseDetails.$values.map((course) => (
                                                <div key={course.courseId} className="py-3 flex items-center">
                                                    <img
                                                        loading="lazy"
                                                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-y=.8&w=2830&h=1500&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply"
                                                        alt={course.courseName}
                                                        className="w-20 h-20 rounded-md object-cover"
                                                    />
                                                    <div className="ml-3 flex-grow">
                                                        <p className="text-md font-medium text-gray-900">
                                                            {course.courseName}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            Price: {course.price} VND
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="w-full pb-3 mb-2">
                                        <div className="flex justify-between items-center">
                                            <p className="text-md font-semibold">Order Status:</p>
                                            <p className="text-md font-semibold mr-2">
                                                {formData?.orderStatus}
                                            </p>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <p className="text-md font-semibold">Total Price:</p>
                                            <p className="text-md font-semibold mr-2">
                                                {formData?.totalPrice} VND
                                            </p>
                                        </div>
                                    </div>
                                    {formData?.orderStatus === "Pending" && (
                                        <div className="flex justify-between mt-6">
                                            <button
                                                onClick={() => makePaymentRequest(formData.orderId)}
                                                className="bg-black hover:bg-gray-700 transition duration-300 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline"
                                            >
                                                Make Payment
                                            </button>
                                            <button
                                                onClick={handleCancelClick}
                                                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                                            >
                                                Cancel
                                            </button>
                                            {showNotification && (
                                                <NotificationBox
                                                    onConfirm={() =>
                                                        handleConfirmCancel(
                                                            formData.orderId,
                                                        )
                                                    }
                                                    onCancel={handleCancelNotification}
                                                />
                                            )}
                                        </div>
                                    )}
                                </section>
                            </div>
                        </ScrollArea>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TrackedOrderCard;
