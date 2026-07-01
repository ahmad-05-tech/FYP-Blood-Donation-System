"use client";

import { usePathname } from "next/navigation";
import { Toaster } from 'react-hot-toast';
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAuthPage =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/verify-otp" ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/donor-dashboard") ||
    pathname === "/chat" ||
    pathname.startsWith("/payment/checkout");

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      {!isAuthPage && <Navbar />}
      {children}
      {!isAuthPage && <Footer />}
    </>
  );
}
