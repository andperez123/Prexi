"use client";

import { useState, useEffect } from "react";
import { doc, getDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { ProfessionalProfile, Service } from "@/types";
import Link from "next/link";

export default function ProfessionalProfilePage({ params }: { params: { id: string } }) {
    const [profile, setProfile] = useState<ProfessionalProfile | null>(null);
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Profile
                const docRef = doc(db, "professionals", params.id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setProfile(docSnap.data() as ProfessionalProfile);

                    // Fetch Services
                    const servicesQ = query(
                        collection(db, "services"),
                        where("professionalId", "==", params.id),
                        where("isActive", "==", true)
                    );
                    const servicesSnap = await getDocs(servicesQ);
                    const servicesList: Service[] = [];
                    servicesSnap.forEach((doc) => {
                        servicesList.push({ id: doc.id, ...doc.data() } as Service);
                    });
                    setServices(servicesList);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchData();
        }
    }, [params.id]);

    if (loading) return <div className="p-8 text-center">Loading...</div>;
    if (!profile) return <div className="p-8 text-center">Professional not found</div>;

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center text-4xl">
                        {profile.photoUrl ? (
                            <img src={profile.photoUrl} alt={profile.name} className="h-24 w-24 rounded-full object-cover" />
                        ) : (
                            <span>👤</span>
                        )}
                    </div>
                    <div className="text-center md:text-left flex-1">
                        <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                        <p className="text-xl text-indigo-600 mb-2">{profile.title}</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                            {profile.categories.map((cat) => (
                                <span key={cat} className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full capitalize">
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-500">★ {profile.averageRating.toFixed(1)}</div>
                        <div className="text-sm text-gray-500">Average Rating</div>
                    </div>
                </div>
                <div className="mt-6 border-t pt-6">
                    <h2 className="text-lg font-semibold mb-2">About</h2>
                    <p className="text-gray-600">{profile.bio}</p>
                </div>
            </div>

            {/* Services */}
            <h2 className="text-2xl font-bold mb-4">Services</h2>
            <div className="grid gap-4">
                {services.length > 0 ? (
                    services.map((service) => (
                        <div key={service.id} className="bg-white rounded-lg shadow-sm border p-4 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
                                <p className="text-gray-500 text-sm">{service.durationMinutes} mins • {service.description}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-bold text-lg">${service.price}</span>
                                <Link
                                    href={`/book/${service.id}`}
                                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
                                >
                                    Book
                                </Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                        No services listed yet.
                    </div>
                )}
            </div>
        </div>
    );
}
