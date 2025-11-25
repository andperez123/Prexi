"use client";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";
import { ProfessionalProfile } from "@/types";

export default function SearchPage() {
    const [professionals, setProfessionals] = useState<ProfessionalProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState("");
    const [location, setLocation] = useState("");

    const fetchProfessionals = async () => {
        setLoading(true);
        try {
            let q = query(collection(db, "professionals"), where("isActive", "==", true));

            if (category) {
                q = query(q, where("categories", "array-contains", category));
            }

            // Note: Location filtering in Firestore is limited without external services (like Algolia) or geohashing.
            // For MVP, we will filter client-side or use exact match if we store city/zip.
            // Here we'll fetch all and filter client-side for simplicity in MVP.

            const querySnapshot = await getDocs(q);
            const pros: ProfessionalProfile[] = [];
            querySnapshot.forEach((doc) => {
                pros.push(doc.data() as ProfessionalProfile);
            });

            setProfessionals(pros);
        } catch (error) {
            console.error("Error fetching professionals:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfessionals();
    }, [category]); // Re-fetch when category changes

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-8">Find a Professional</h1>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-lg shadow-sm border">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="barber">Barber</option>
                        <option value="massage">Massage Therapist</option>
                        <option value="chiropractor">Chiropractor</option>
                    </select>
                </div>
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location (City)</label>
                    <input
                        type="text"
                        placeholder="e.g. Austin"
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
                <div className="flex items-end">
                    <button
                        onClick={fetchProfessionals}
                        className="w-full md:w-auto bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
                    >
                        Search
                    </button>
                </div>
            </div>

            {/* Results */}
            {loading ? (
                <div className="text-center py-12">Loading...</div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {professionals.length > 0 ? (
                        professionals.map((pro) => (
                            <div key={pro.id} className="bg-white rounded-lg shadow-md overflow-hidden border hover:shadow-lg transition">
                                <div className="p-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center text-xl">
                                            {pro.photoUrl ? (
                                                <img src={pro.photoUrl} alt={pro.name} className="h-12 w-12 rounded-full object-cover" />
                                            ) : (
                                                <span>👤</span>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{pro.name}</h3>
                                            <p className="text-sm text-indigo-600">{pro.title}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{pro.bio}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {pro.categories.map((cat) => (
                                            <span key={cat} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full capitalize">
                                                {cat}
                                            </span>
                                        ))}
                                    </div>
                                    <Link
                                        href={`/pro/${pro.id}`}
                                        className="block w-full text-center bg-indigo-50 text-indigo-700 font-semibold py-2 rounded-md hover:bg-indigo-100 transition"
                                    >
                                        View Profile
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12 text-gray-500">
                            No professionals found matching your criteria.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
