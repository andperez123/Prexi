"use client";

import { useState, useEffect } from "react";
import { doc, updateDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";

export default function OnboardingPage() {
    const { user, profile, loading } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<any>({});

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading || !profile) return <div>Loading...</div>;

    const handleCustomerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        await updateDoc(doc(db, "users", user.uid), {
            ...formData,
            onboardingCompleted: true,
        });
        router.push("/");
    };

    const handleProfessionalSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        // Update user profile
        await updateDoc(doc(db, "users", user.uid), {
            ...formData, // Name, phone, etc
            onboardingCompleted: true,
        });

        // Create professional profile
        await setDoc(doc(db, "professionals", user.uid), {
            id: user.uid,
            userId: user.uid,
            name: formData.displayName || "",
            title: formData.title || "",
            bio: formData.bio || "",
            categories: formData.categories ? [formData.categories] : [],
            licenseId: formData.licenseNumber || "", // Simplified for MVP
            averageRating: 0,
            isActive: true,
        });

        router.push("/dashboard/pro/business");
    };

    if (profile.role === "customer") {
        return (
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6">Complete your profile</h1>
                <form onSubmit={handleCustomerSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Display Name</label>
                        <input
                            type="text"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                            value={formData.displayName || ""}
                            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">City</label>
                        <input
                            type="text"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                            value={formData.city || ""}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Complete Setup
                    </button>
                </form>
            </div>
        );
    }

    if (profile.role === "professional") {
        return (
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6">Professional Setup</h1>
                <form onSubmit={handleProfessionalSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Display Name</label>
                        <input
                            type="text"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                            value={formData.displayName || ""}
                            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Professional Title</label>
                        <input
                            type="text"
                            placeholder="e.g. Licensed Massage Therapist"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                            value={formData.title || ""}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Category</label>
                        <select
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                            value={formData.categories || ""}
                            onChange={(e) => setFormData({ ...formData, categories: e.target.value })}
                            required
                        >
                            <option value="">Select a category</option>
                            <option value="barber">Barber</option>
                            <option value="massage">Massage Therapist</option>
                            <option value="chiropractor">Chiropractor</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">License Number</label>
                        <input
                            type="text"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                            value={formData.licenseNumber || ""}
                            onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Complete Setup
                    </button>
                </form>
            </div>
        );
    }

    return <div>Unknown role</div>;
}
