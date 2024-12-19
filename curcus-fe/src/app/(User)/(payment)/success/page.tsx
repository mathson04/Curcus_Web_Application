"use client";
import React, { Suspense } from "react";
import styles from "@/app/(User)/(payment)/success/PaymentSuccess.module.css";
import Link from "next/link";
const PaymentSuccess: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-sm w-full text-center">
        <div className="flex justify-center mb-4">
          <div className={styles["success-checkmark"]}>
            <div className={styles["check-icon"]}>
              <span
                className={`${styles["icon-line"]} ${styles["line-tip"]}`}
              ></span>
              <span
                className={`${styles["icon-line"]} ${styles["line-long"]}`}
              ></span>
              <div className={styles["icon-circle"]}></div>
              <div className={styles["icon-fix"]}></div>
            </div>
          </div>
        </div>
        <div className="text-2xl font-bold text-green-600 mb-4">
          Order paid successfully!
        </div>
        <div className="text-xl text-black mb-8">
          Thank you for choosing us!
        </div>
        <Link
          href="/"
          className="bg-black text-white py-4 px-6 rounded hover:bg-gray-900 focus:outline-none"
        >
          Return to store
        </Link>
      </div>
    </div>
  );
};

const WrappedPaymentSuccess = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <PaymentSuccess />
  </Suspense>
);

export default WrappedPaymentSuccess;
