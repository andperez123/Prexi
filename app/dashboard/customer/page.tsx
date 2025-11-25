"use client";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

export default function CustomerDashboard() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push("/login");
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        const fetchBookings = async () => {
            if (!user) return;
            try {
                const q = query(
                    collection(db, "bookings"),
                    where("customerUserId", "==", user.uid),
                    orderBy("startTime", "desc")
                );
                const querySnapshot = await getDocs(q);
                const bookingsList: any[] = [];
                querySnapshot.forEach((doc) => {
                    bookingsList.push({ id: doc.id, ...doc.data() });
                });
                setBookings(bookingsList);
            } catch (error) {
                console.error("Error fetching bookings:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchBookings();
        }
    }, [user]);

    if (loading || authLoading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

            <div className="space-y-4">
                {bookings.length > 0 ? (
                    bookings.map((booking) => (
                        <div key={booking.id} className="bg-white rounded-lg shadow-sm border p-4 flex flex-col md:flex-row justify-between md:items-center gap-4">
                            <div>
                                <div className="font-bold text-lg text-indigo-600">{booking.serviceName}</div>
                                <div className="text-gray-600">
                                    {new Date(booking.startTime).toLocaleDateString()} at {new Date(booking.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                        booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                            'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {booking.status}
                                </span>
                                <div className="font-bold">${booking.servicePrice}</div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-lg text-gray-500">
                        You haven't made any bookings yet.
                    </div>
                )}
            </div>
        </div>
    );
}
