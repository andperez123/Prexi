"use client";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs, orderBy, addDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { Service } from "@/types";

export default function ProfessionalDashboard() {
    const { user, profile, loading: authLoading } = useAuth();
    const router = useRouter();
    const [bookings, setBookings] = useState<any[]>([]);
    const [services, setServices] = useState<Service[]>([]);
    const [activeTab, setActiveTab] = useState<"bookings" | "services">("bookings");
    const [loading, setLoading] = useState(true);

    // New Service Form State
    const [newService, setNewService] = useState({
        name: "",
        description: "",
        price: "",
        duration: "30"
    });

    useEffect(() => {
        if (!authLoading && !user) {
            router.push("/login");
        } else if (!authLoading && user && profile?.role !== "professional") {
            router.push("/");
        }
    }, [user, profile, authLoading, router]);

    const fetchData = async () => {
        if (!user) return;
        setLoading(true);
        try {
            // Fetch Bookings
            const bookingsQ = query(
                collection(db, "bookings"),
                where("professionalId", "==", user.uid),
                orderBy("startTime", "desc")
            );
            const bookingsSnap = await getDocs(bookingsQ);
            const bookingsList: any[] = [];
            bookingsSnap.forEach((doc) => {
                bookingsList.push({ id: doc.id, ...doc.data() });
            });
            setBookings(bookingsList);

            // Fetch Services
            const servicesQ = query(
                collection(db, "services"),
                where("professionalId", "==", user.uid),
                where("isActive", "==", true)
            );
            const servicesSnap = await getDocs(servicesQ);
            const servicesList: Service[] = [];
            servicesSnap.forEach((doc) => {
                servicesList.push({ id: doc.id, ...doc.data() } as Service);
            });
            setServices(servicesList);

        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchData();
        }
    }, [user]);

    const handleAddService = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        try {
            await addDoc(collection(db, "services"), {
                professionalId: user.uid,
                name: newService.name,
                description: newService.description,
                price: Number(newService.price),
                durationMinutes: Number(newService.duration),
                category: profile?.categories?.[0] || "general", // Default to first category
                isActive: true
            });

            setNewService({ name: "", description: "", price: "", duration: "30" });
            fetchData(); // Refresh list
        } catch (error) {
            console.error("Error adding service:", error);
        }
    };

    const handleStatusChange = async (bookingId: string, newStatus: string) => {
        try {
            await updateDoc(doc(db, "bookings", bookingId), {
                status: newStatus
            });
            // Update local state
            setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    if (loading || authLoading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Pro Dashboard</h1>
                <div className="flex gap-4">
                    <div className="space-x-2">
                        <button
                            onClick={() => setActiveTab("bookings")}
                            className={`px-4 py-2 rounded-md ${activeTab === "bookings" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-700"}`}
                        >
                            Bookings
                        </button>
                        <button
                            onClick={() => setActiveTab("services")}
                            className={`px-4 py-2 rounded-md ${activeTab === "services" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-700"}`}
                        >
                            Services
                        </button>
                    </div>
                    <button
                        onClick={() => router.push("/dashboard/pro/business")}
                        className="px-4 py-2 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-medium"
                    >
                        Edit Profile
                    </button>
                </div>
            </div>

            {activeTab === "bookings" && (
                <div className="space-y-4">
                    {bookings.length > 0 ? (
                        bookings.map((booking) => (
                            <div key={booking.id} className="bg-white rounded-lg shadow-sm border p-4 flex flex-col md:flex-row justify-between md:items-center gap-4">
                                <div>
                                    <div className="font-bold text-lg text-indigo-600">{booking.serviceName}</div>
                                    <div className="text-gray-600">
                                        {new Date(booking.startTime).toLocaleDateString()} at {new Date(booking.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                    <div className="text-sm text-gray-500 mt-1">Status: {booking.status}</div>
                                </div>
                                <div className="flex gap-2">
                                    {booking.status === "pending" && (
                                        <>
                                            <button
                                                onClick={() => handleStatusChange(booking.id, "confirmed")}
                                                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                                            >
                                                Confirm
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(booking.id, "cancelled")}
                                                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}
                                    {booking.status === "confirmed" && (
                                        <button
                                            onClick={() => handleStatusChange(booking.id, "completed")}
                                            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
                                        >
                                            Mark Complete
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-lg text-gray-500">
                            No bookings yet.
                        </div>
                    )}
                </div>
            )}

            {activeTab === "services" && (
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Service List */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold mb-4">Your Services</h2>
                        {services.map((service) => (
                            <div key={service.id} className="bg-white p-4 rounded-lg shadow-sm border">
                                <div className="flex justify-between">
                                    <h3 className="font-bold">{service.name}</h3>
                                    <span className="font-bold text-indigo-600">${service.price}</span>
                                </div>
                                <p className="text-sm text-gray-600">{service.durationMinutes} mins</p>
                                <p className="text-sm text-gray-500 mt-2">{service.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Add Service Form */}
                    <div className="bg-gray-50 p-6 rounded-lg h-fit">
                        <h2 className="text-xl font-bold mb-4">Add New Service</h2>
                        <form onSubmit={handleAddService} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Service Name</label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                    value={newService.name}
                                    onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                    value={newService.description}
                                    onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                                    <input
                                        type="number"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                        value={newService.price}
                                        onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Duration (mins)</label>
                                    <select
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                        value={newService.duration}
                                        onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                                    >
                                        <option value="15">15</option>
                                        <option value="30">30</option>
                                        <option value="45">45</option>
                                        <option value="60">60</option>
                                        <option value="90">90</option>
                                    </select>
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
                            >
                                Add Service
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
