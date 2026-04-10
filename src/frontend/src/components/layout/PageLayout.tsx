import { motion } from "motion/react";
import type React from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export function PageLayout({
  children,
  className,
  fullWidth = false,
}: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`flex-1 pt-16 ${fullWidth ? "" : "max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8"} ${className ?? ""}`}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
