import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";


dayjs.extend(utc);
dayjs.extend(timezone);

const ARIZONA_TZ = "America/Phoenix";

export default function BookDemoModal({ onClose }) {
  const [date, setDate] = useState(() => {
    // Initialize with today in Arizona timezone
    const nowArizona = dayjs().tz(ARIZONA_TZ).startOf("day");
    return nowArizona.toDate();
  });
  const [schedule, setSchedule] = useState([]);
  const [startTimes, setStartTimes] = useState([]);
  const [endTimes, setEndTimes] = useState([]);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const userId = user?.id;

  // Fetch schedule
  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/schedule/get`);
        setSchedule(data.schedule || []);
      } catch {
        toast.error("Failed to fetch schedule");
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  // Helper to get current week dates
  const getCurrentWeekDates = () => {
    // Current date/time in Arizona
    const nowArizona = dayjs().tz(ARIZONA_TZ);

    // Start of week in Arizona time (Sunday)
    const startOfWeek = nowArizona.startOf("week");

    let dates = [];

    for (let i = 0; i <= 6; i++) {
      // Get each day of week in Arizona time
      const d = startOfWeek.add(i, "day").startOf("day");

      // Compare in Arizona time
      if (d.isBefore(nowArizona.startOf("day"))) continue;

      // Convert to JS Date for DatePicker
      dates.push(d.toDate());
    }

    return dates;
  };
  // Convert "1:00 PM" => 13
  const parseHour = (t) => {
    let [h, m] = t.split(":");
    h = parseInt(h);
    if (t.toLowerCase().includes("pm") && h !== 12) h += 12;
    if (t.toLowerCase().includes("am") && h === 12) h = 0;
    return h;
  };

  // Update times when date changes

  useEffect(() => {
    if (!date || !schedule.length) return;

    const dayIndex = date.getDay();
    const map = [6, 0, 1, 2, 3, 4, 5]; // Map JS day to your schedule index
    const sch = schedule[map[dayIndex]];

    if (!sch || !sch.open) {
      setStartTimes([]);
      setEndTimes([]);
      setStartTime("");
      setEndTime("");
      return;
    }

    const formatTime = (h) => {
      const hour = h % 12 === 0 ? 12 : h % 12;
      const ampm = h < 12 ? "AM" : "PM";
      return `${hour}:00 ${ampm}`;
    };

    const openHour = parseHour(sch.openTime);
    const closeHour = parseHour(sch.closeTime);

    const nowArizona = dayjs().tz(ARIZONA_TZ);   // current Arizona time
    const isToday = dayjs(date).tz(ARIZONA_TZ).isSame(nowArizona, "day"); // selected date in Arizona timezone

    const times = [];
    for (let h = openHour; h < closeHour; h++) {
      // Create slot in Arizona timezone properly
      const slotTime = dayjs.tz(
        `${dayjs(date).format('YYYY-MM-DD')} ${h}:00`,
        'YYYY-MM-DD H:mm',
        ARIZONA_TZ
      );

      times.push({
        label: formatTime(h),
        hour: h,
        disabled: isToday && slotTime.isBefore(nowArizona), // disable past slots
      });
    }

    setStartTimes(times);
    setEndTimes(times);
    setStartTime("");
    setEndTime("");
  }, [date, schedule]);

  // Filter endTimes based on startTime
  useEffect(() => {
    if (!startTime) {
      setEndTimes(startTimes);
      setEndTime("");
      return;
    }

    const startObj = startTimes.find(t => t.label === startTime);
    if (!startObj) return;

    // 👇 yahan change kiya
    const filtered = startTimes.filter(t => t.hour > startObj.hour);

    setEndTimes(filtered);
    setEndTime("");
  }, [startTime, startTimes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !startTime || !endTime) {
      toast.error("Select date, start and end time");
      return;
    }

    const startHour = parseHour(startTime);
    const endHour = parseHour(endTime);

    console.log({
      userId,
      date: date?.toISOString(),
      startTime,
      endTime,
      startHour,
      endHour,
    });

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/booking/save`, {
        userId,
        date: date.toISOString(),
        startTime,
        endTime,
        startHour,
        endHour,
      });
      toast.success("Booking saved!");
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save booking");
    }
  };

  if (loading) return <p className="text-white">Loading schedule...</p>;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-8 rounded-xl w-[400px] relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-white text-xl hover:text-red-500 transition"
        >
          ✕
        </button>

        <h2 className="text-2xl text-blue-400 mb-4">Book Demo</h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="text-gray-300">Select Date</label>
          <DatePicker
            selected={date}
            onChange={setDate}
            includeDates={getCurrentWeekDates()}
            dateFormat="MMMM d, yyyy"
            className="p-2 rounded bg-black border border-blue-400 text-white cursor-pointer hover:border-teal-400 transition w-full"
            placeholderText="Click to select a date"
          />

          <label className="text-gray-300">Start Time</label>
          <select
            value={startTime}
            onChange={e => setStartTime(e.target.value)}
            className="p-2 rounded bg-black border border-blue-400 text-white hover:border-teal-400 transition cursor-pointer w-full"
          >
            <option value="">Select Start Time</option>
            {startTimes.map(t => (
              <option key={t.label} value={t.label} disabled={t.disabled}>
                {t.label}
              </option>
            ))}
          </select>

          <label className="text-gray-300">End Time</label>
          <select
            value={endTime}
            onChange={e => setEndTime(e.target.value)}
            className="p-2 rounded bg-black border border-blue-400 text-white hover:border-teal-400 transition cursor-pointer w-full"
          >
            <option value="">Select End Time</option>
            {endTimes.length ? endTimes.map(t => (
              <option key={t.label} value={t.label} disabled={t.disabled}>
                {t.label}
              </option>
            )) : (
              <option value="" disabled>No available times</option>
            )}
          </select>

          <button
            type="submit"
            className="bg-blue-400 text-black py-2 rounded hover:bg-teal-400 transition shadow-md"
          >
            Book
          </button>
        </form>

        {date && (
          <p className="mt-2 text-gray-300 text-sm">
            Selected Date: <span className="text-teal-400">{date.toDateString()}</span>
          </p>
        )}
      </div>
    </div>
  );
}