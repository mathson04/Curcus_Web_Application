import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from 'sonner';


export const metadata: Metadata = {
  title: "Curcus",
  description: "Course Selling Platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-[80vh]">{children}</main>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}