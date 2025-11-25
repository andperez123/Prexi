"use client";

import { useState, useEffect } from "react";
import { doc, getDoc, updateDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function BusinessProfilePage() {
    const { user, profile, loading: authLoading } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    const [formData, setFormData] = useState({
        displayName: "",
        title: "",
        bio: "",
        category: "",
        licenseNumber: "",
        city: "",
    });

    useEffect(() => {
        if (!authLoading && !user) {
            router.push("/login");
        } else if (!authLoading && user && profile?.role !== "professional") {
            router.push("/");
        }
    }, [user, profile, authLoading, router]);

    useEffect(() => {
        const fetchProfile = async () => {
            if (!user) return;
            try {
                // Fetch from professionals collection
                const proDoc = await getDoc(doc(db, "professionals", user.uid));
                if (proDoc.exists()) {
                    const data = proDoc.data();
                    setFormData({
                        displayName: data.name || "",
                        title: data.title || "",
                        bio: data.bio || "",
                        category: data.categories?.[0] || "",
                        licenseNumber: data.licenseId || "",
                        city: profile?.city || "", // City is on the user profile
                    });
                } else {
                    // Fallback to user profile data if pro profile doesn't exist yet
                    setFormData({
                        displayName: profile?.displayName || "",
                        title: "",
                        bio: "",
                        category: "",
                        licenseNumber: "",
                        city: profile?.city || "",
                    });
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user && profile) {
            fetchProfile();
        }
    }, [user, profile]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setSaving(true);
        setMessage({ type: "", text: "" });

        try {
            // Update user profile (common fields)
            await updateDoc(doc(db, "users", user.uid), {
                displayName: formData.displayName,
                city: formData.city,
            });

            // Update or create professional profile
            await setDoc(doc(db, "professionals", user.uid), {
                id: user.uid,
                userId: user.uid,
                name: formData.displayName,
                title: formData.title,
                bio: formData.bio,
                categories: [formData.category],
                licenseId: formData.licenseNumber,
                isActive: true, // Ensure they are active
            }, { merge: true });

            setMessage({ type: "success", text: "Profile updated successfully!" });
        } catch (error) {
            console.error("Error updating profile:", error);
            setMessage({ type: "error", text: "Failed to update profile. Please try again." });
        } finally {
            setSaving(false);
        }
    };

    if (loading || authLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            <div className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-gray-900">Business Profile</h1>
                    <nav className="flex gap-4">
                        <Link href="/dashboard/pro" className="text-gray-500 hover:text-indigo-600 font-medium">
                            Bookings & Services
                        </Link>
                        <span className="text-indigo-600 font-medium border-b-2 border-indigo-600">
                            Profile
                        </span>
                    </nav>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="max-w-3xl mx-auto">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 sm:p-8 border-b border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-900">Edit Business Details</h2>
                            <p className="text-gray-500 mt-1">Manage how your business appears to customers.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                            {message.text && (
                                <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                                    {message.text}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
                                    <input
                                        type="text"
                                        name="displayName"
                                        value={formData.displayName}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                                        placeholder="Your Name or Business Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Professional Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                                        placeholder="e.g. Master Barber"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                                    placeholder="Tell customers about your experience and services..."
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                                    >
                                        <option value="">Select a category</option>
                                        <option value="barber">Barber</option>
                                        <option value="massage">Massage Therapist</option>
                                        <option value="chiropractor">Chiropractor</option>
                                        <option value="nails">Nail Technician</option>
                                        <option value="makeup">Makeup Artist</option>
                                        <option value="yoga">Yoga Instructor</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                                        placeholder="e.g. New York"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">License Number</label>
                                <input
                                    type="text"
                                    name="licenseNumber"
                                    value={formData.licenseNumber}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                                    placeholder="License ID"
                                />
                                <p className="text-xs text-gray-500 mt-1">Required for verification.</p>
                            </div>

                            <div className="pt-4 flex items-center justify-end gap-4">
                                <Link href="/dashboard/pro" className="px-6 py-3 text-gray-600 font-medium hover:text-gray-900 transition-colors">
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="btn btn-primary px-8 py-3 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    {saving ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Saving...
                                        </>
                                    ) : (
                                        "Save Changes"
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
