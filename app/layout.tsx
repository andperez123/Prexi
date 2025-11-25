import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { AuthProvider } from "@/context/auth-context";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Prexi - Book Licensed Professionals",
  description: "Find and book appointments with licensed professionals near you.",
};

import Navbar from "@/components/navbar";

// ... imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <AuthProvider>
          <div className="min-h-screen flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow pt-16">
              {children}
            </main>

            <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
              <div className="container mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-4">Prexi</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><Link href="#" className="hover:text-indigo-600">About Us</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Careers</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Press</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-4">Discover</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><Link href="/search" className="hover:text-indigo-600">Browse Pros</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Categories</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Locations</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-4">For Pros</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><Link href="/signup" className="hover:text-indigo-600">List Business</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Success Stories</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Resources</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-4">Support</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><Link href="#" className="hover:text-indigo-600">Help Center</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Safety</Link></li>
                      <li><Link href="#" className="hover:text-indigo-600">Contact</Link></li>
                    </ul>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
                  &copy; {new Date().getFullYear()} Prexi. All rights reserved.
                </div>
              </div>
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
