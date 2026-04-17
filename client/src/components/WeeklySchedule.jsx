import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { cyan } from "@mui/material/colors";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// AM/PM TIMES
const generateTimes = () => {
  let arr = [];
  for (let i = 0; i < 24; i++) {
    let hour = i % 12 === 0 ? 12 : i % 12;
    let ampm = i < 12 ? "AM" : "PM";
    arr.push(`${hour}:00 ${ampm}`);
  }
  return arr;
};

const times = generateTimes();

export default function WeeklySchedule() {
  const [loading, setLoading] = useState(true);
  const [hasChanged, setHasChanged] = useState(false);

  const [schedule, setSchedule] = useState(
    days.map(day => ({
      day,
      open: false,
      openTime: "",
      closeTime: "",
      breakEnabled: false,
      breakStart: "",
      breakEnd: ""
    }))
  );

  // UPDATE FUNCTION
  const update = (index, key, value) => {
    const updated = [...schedule];
    updated[index][key] = value;
    setSchedule(updated);
    setHasChanged(true);
  };

  // SAVE API
  const saveSchedule = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/schedule/save`, {
        schedule
      });

      toast.success("Schedule saved!");
      setHasChanged(false);

    } catch (err) {
      toast.error("Failed to save schedule");
    }
  };

  // FETCH DATA
  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setLoading(true);

        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/schedule/get`);

        if (data?.schedule?.length) {
          setSchedule(data.schedule);
        }

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, []);

  return (
    <div className="overflow-x-auto mt-6">

      {/* SKELETON */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-800 h-10 rounded animate-pulse opacity-70"
            />
          ))}
        </div>
      ) : (
        <>
          <table className="w-full text-center border border-gray-700">

            {/* HEADER */}
            <thead className="bg-gray-800 text-cyan-400">
              <tr>
                <th className="p-3">Day</th>
                <th>Open</th>
                <th>Open Time</th>
                <th>Close Time</th>
                <th>Break</th>
                <th>Break Start</th>
                <th>Break End</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {schedule.map((d, i) => (
                <tr key={i} className="border-t border-gray-700">

                  {/* DAY */}
                  <td className="p-3 text-white">{d.day}</td>

                  {/* OPEN */}
                  <td>
                    <input
                      type="checkbox"
                      checked={d.open}
                      onChange={(e) => update(i, "open", e.target.checked)}
                    />
                  </td>

                  {/* OPEN TIME */}
                  <td>
                    <select
                      disabled={!d.open}
                      value={d.openTime}
                      onChange={(e) => update(i, "openTime", e.target.value)}
                      className={select}
                    >
                      <option value="">--</option>
                      {times.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </td>

                  {/* CLOSE TIME */}
                  <td>
                    <select
                      disabled={!d.open}
                      value={d.closeTime}
                      onChange={(e) => update(i, "closeTime", e.target.value)}
                      className={select}
                    >
                      <option value="">--</option>
                      {times.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </td>

                  {/* BREAK */}
                  <td>
                    <input
                      type="checkbox"
                      checked={d.breakEnabled}
                      disabled={!d.open}
                      onChange={(e) => update(i, "breakEnabled", e.target.checked)}
                    />
                  </td>

                  {/* BREAK START */}
                  <td>
                    <select
                      disabled={!d.breakEnabled}
                      value={d.breakStart}
                      onChange={(e) => update(i, "breakStart", e.target.value)}
                      className={select}
                    >
                      <option value="">--</option>
                      {times.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </td>

                  {/* BREAK END */}
                  <td>
                    <select
                      disabled={!d.breakEnabled}
                      value={d.breakEnd}
                      onChange={(e) => update(i, "breakEnd", e.target.value)}
                      className={select}
                    >
                      <option value="">--</option>
                      {times.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

          {/* SAVE BUTTON */}
          <div className="mt-4 text-left mb-2">
            <button
              onClick={saveSchedule}
              disabled={!hasChanged}
              className={`px-3 py-1 text-sm rounded 
                ${hasChanged
                  ? "bg-cyan-400 hover:bg-cyan-700"
                  : "bg-gray-500 cursor-allowed"}`}
            >
              Save Schedule
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const select =
  "bg-black text-white border border-blue-400 rounded px-2 py-1";