"use client";

import { useState, useEffect } from "react";
import { doc, getDoc, addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Service, ProfessionalProfile } from "@/types";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

export default function BookingPage({ params }: { params: { serviceId: string } }) {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [service, setService] = useState<Service | null>(null);
    const [professional, setProfessional] = useState<ProfessionalProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [bookingStatus, setBookingStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    useEffect(() => {
        if (!authLoading && !user) {
            router.push(`/login?redirect=/book/${params.serviceId}`);
        }
    }, [user, authLoading, router, params.serviceId]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const serviceDoc = await getDoc(doc(db, "services", params.serviceId));
                if (serviceDoc.exists()) {
                    const serviceData = { id: serviceDoc.id, ...serviceDoc.data() } as Service;
                    setService(serviceData);

                    const proDoc = await getDoc(doc(db, "professionals", serviceData.professionalId));
                    if (proDoc.exists()) {
                        setProfessional(proDoc.data() as ProfessionalProfile);
                    }
                }
            } catch (error) {
                console.error("Error fetching booking details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (params.serviceId) {
            fetchData();
        }
    }, [params.serviceId]);

    const handleBooking = async () => {
        if (!user || !service || !professional || !selectedDate || !selectedTime) return;

        setBookingStatus("submitting");
        try {
            // Create booking record
            // Note: In a real app, we'd validate availability server-side here
            const startTime = new Date(`${selectedDate}T${selectedTime}`);
            const endTime = new Date(startTime.getTime() + service.durationMinutes * 60000);

            await addDoc(collection(db, "bookings"), {
                customerUserId: user.uid,
                professionalId: professional.id,
                businessId: professional.businessId || null,
                serviceId: service.id,
                serviceName: service.name,
                servicePrice: service.price,
                startTime: startTime.toISOString(),
                endTime: endTime.toISOString(),
                status: "confirmed", // Auto-confirm for MVP
                createdAt: Date.now(),
            });

            setBookingStatus("success");
            setTimeout(() => {
                router.push("/dashboard/customer");
            }, 2000);
        } catch (error) {
            console.error("Booking failed:", error);
            setBookingStatus("error");
        }
    };

    if (loading || authLoading) return <div className="p-8 text-center">Loading...</div>;
    if (!service || !professional) return <div className="p-8 text-center">Service not found</div>;

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-indigo-600 p-6 text-white">
                    <h1 className="text-2xl font-bold mb-2">Confirm Booking</h1>
                    <p className="opacity-90">with {professional.name}</p>
                </div>

                <div className="p-6 space-y-6">
                    {/* Service Details */}
                    <div className="bg-gray-50 p-4 rounded-md">
                        <h2 className="font-bold text-gray-900 mb-1">{service.name}</h2>
                        <div className="flex justify-between text-gray-600">
                            <span>{service.durationMinutes} minutes</span>
                            <span className="font-bold text-indigo-600">${service.price}</span>
                        </div>
                    </div>

                    {/* Date & Time Selection (Simplified for MVP) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                        <input
                            type="date"
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            min={new Date().toISOString().split("T")[0]}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
                        <select
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                            value={selectedTime}
                            onChange={(e) => setSelectedTime(e.target.value)}
                        >
                            <option value="">Choose a time...</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="13:00">1:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                            <option value="16:00">4:00 PM</option>
                        </select>
                    </div>

                    {bookingStatus === "error" && (
                        <div className="text-red-500 text-center">Something went wrong. Please try again.</div>
                    )}

                    {bookingStatus === "success" && (
                        <div className="text-green-500 text-center font-bold">Booking Confirmed! Redirecting...</div>
                    )}

                    <button
                        onClick={handleBooking}
                        disabled={!selectedDate || !selectedTime || bookingStatus !== "idle"}
                        className="w-full bg-indigo-600 text-white py-3 rounded-md font-bold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {bookingStatus === "submitting" ? "Processing..." : "Confirm Booking"}
                    </button>
                </div>
            </div>
        </div>
    );
}
