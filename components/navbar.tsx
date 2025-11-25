"use client";

import Link from "next/link";
import { useAuth } from "@/context/auth-context";
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const { user, profile, loading } = useAuth();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            router.push("/");
        } catch (error) {
            console.error("Error signing out:", error);
        }
    };

    return (
        <header className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="container mx-auto h-16 flex justify-between items-center px-4">
                <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-lg">P</div>
                    Prexi
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                    <Link href="/search" className="hover:text-indigo-600 transition-colors">Find a Pro</Link>

                    {!loading && user ? (
                        <>
                            {profile?.role === "professional" ? (
                                <Link href="/dashboard/pro/business" className="hover:text-indigo-600 transition-colors">
                                    Business Profile
                                </Link>
                            ) : (
                                <Link href="/dashboard/customer" className="hover:text-indigo-600 transition-colors">
                                    Dashboard
                                </Link>
                            )}
                            <button
                                onClick={handleSignOut}
                                className="text-gray-600 hover:text-red-600 transition-colors"
                            >
                                Sign Out
                            </button>
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                {profile?.displayName?.[0] || user.email?.[0] || "U"}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/signup" className="hover:text-indigo-600 transition-colors">List your Business</Link>
                            <Link href="/login" className="hover:text-indigo-600 transition-colors">Sign In</Link>
                            <Link href="/signup" className="bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-all shadow-sm hover:shadow-md">
                                Get Started
                            </Link>
                        </>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span className="text-2xl">☰</span>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-lg">
                    <Link href="/search" className="text-gray-600 hover:text-indigo-600" onClick={() => setIsMenuOpen(false)}>Find a Pro</Link>
                    {!loading && user ? (
                        <>
                            {profile?.role === "professional" ? (
                                <Link href="/dashboard/pro/business" className="text-gray-600 hover:text-indigo-600" onClick={() => setIsMenuOpen(false)}>
                                    Business Profile
                                </Link>
                            ) : (
                                <Link href="/dashboard/customer" className="text-gray-600 hover:text-indigo-600" onClick={() => setIsMenuOpen(false)}>
                                    Dashboard
                                </Link>
                            )}
                            <button
                                onClick={() => {
                                    handleSignOut();
                                    setIsMenuOpen(false);
                                }}
                                className="text-left text-red-600 hover:text-red-700"
                            >
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/signup" className="text-gray-600 hover:text-indigo-600" onClick={() => setIsMenuOpen(false)}>List your Business</Link>
                            <Link href="/login" className="text-gray-600 hover:text-indigo-600" onClick={() => setIsMenuOpen(false)}>Sign In</Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}
