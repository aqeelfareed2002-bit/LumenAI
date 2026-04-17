import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaTrash } from "react-icons/fa";
import { Skeleton } from "@mui/material";
import ClientHeader from "../components/ClientHeader";
import { useAuth } from "../context/AuthContext";

export default function ClientPanel() {
  const { user } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchMyBookings = async () => {
    try {
      if (!user?.id) return;

      setLoadingBookings(true);

      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/booking/my-bookings/${user.id}`
      );

      setBookings(data.bookings || []);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to fetch bookings");
      setBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    fetchMyBookings();
  }, [user]);

  const handleDeleteBooking = async (id) => {
    try {
      setDeletingId(id);

      const { data } = await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/booking/delete/${id}`,
        {
          data: {
            userId: user._id,
          },
        }
      );

      toast.success(data.message || "Booking deleted successfully");
      setBookings((prev) => prev.filter((booking) => booking._id !== id));
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete booking");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <ClientHeader />

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg shadow-cyan-500/20 transition duration-300 hover:shadow-[0_10px_40px_rgba(0,255,255,0.35)]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl text-cyan-400 font-bold">My Booked Slots</h2>
            <span className="text-sm text-gray-400">
              Total: {bookings.length}
            </span>
          </div>

          {loadingBookings ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="bg-black rounded-xl p-4 border border-cyan-500/20"
                >
                  <Skeleton variant="text" />
                  <Skeleton variant="text" width="70%" />
                  <Skeleton variant="rectangular" height={36} className="mt-3" />
                </div>
              ))}
            </div>
          ) : bookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="bg-black border border-cyan-500/20 rounded-xl p-5 shadow-md shadow-cyan-500/10 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,255,255,0.25)] transition duration-300"
                >
                  <h3 className="text-lg font-bold text-cyan-300 mb-3">
                    Booked Slot
                  </h3>

                  <div className="space-y-2 text-gray-300">
                    <p>
                      <span className="text-white font-semibold">Date:</span>{" "}
                      {new Date(booking.date).toLocaleDateString()}
                    </p>
                    <p>
                      <span className="text-white font-semibold">Start Time:</span>{" "}
                      {booking.startTime}
                    </p>
                    <p>
                      <span className="text-white font-semibold">End Time:</span>{" "}
                      {booking.endTime}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteBooking(booking._id)}
                    disabled={deletingId === booking._id}
                    className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 shadow-md shadow-red-500/30 transition disabled:opacity-60"
                  >
                    <FaTrash />
                    {deletingId === booking._id ? "Deleting..." : "Delete Slot"}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <p className="text-lg">No bookings found.</p>
              <p className="mt-2 text-sm">Your booked slots will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}