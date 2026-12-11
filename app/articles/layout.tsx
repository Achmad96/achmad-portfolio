import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <div className="relative z-10 flex-1 pt-28 pb-8">{children}</div>
      <Footer />
    </div>
  );
}
