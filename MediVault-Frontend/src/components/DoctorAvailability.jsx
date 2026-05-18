import { useEffect, useState } from "react";
import axios from "axios";

function DoctorAvailability({ doctor }) {

  const [availableFrom, setAvailableFrom] = useState("");
  const [availableTo, setAvailableTo] = useState("");
  const [availableDays, setAvailableDays] = useState([]);
  const [message, setMessage] = useState("");

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
  ];

  useEffect(() => {
    fetchAvailability();
  }, []);

  const fetchAvailability = async () => {

    try {

      const response = await axios.get(
        `http://localhost:5288/api/DoctorAvailability/${doctor.id}`
      );

      if (response.data.availableFrom) {

        setAvailableFrom(
          response.data.availableFrom.substring(0, 5)
        );
      }

      if (response.data.availableTo) {

        setAvailableTo(
          response.data.availableTo.substring(0, 5)
        );
      }

      if (response.data.availableDays) {

        setAvailableDays(
          response.data.availableDays.split(",")
        );
      }

    } catch (error) {

      console.log(error);
    }
  };

  const toggleDay = (day) => {

    if (availableDays.includes(day)) {

      setAvailableDays(
        availableDays.filter(
          (d) => d !== day
        )
      );

    } else {

      setAvailableDays([
        ...availableDays,
        day
      ]);
    }
  };

  const saveAvailability = async () => {

    try {

      await axios.put(
        `http://localhost:5288/api/DoctorAvailability/${doctor.id}`,
        {
          availableFrom: availableFrom,
          availableTo: availableTo,
          availableDays:
            availableDays.join(",")
        }
      );

      setMessage(
        "Availability Updated Successfully"
      );

    } catch (error) {

      console.log(error);

      setMessage(
        error.response?.data?.message ||
        "Update failed"
      );
    }
  };

  return (

    <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 shadow-xl transition-all duration-500 mb-8">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10">

        <div>

          <div className="inline-flex px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm mb-5">
            Doctor Schedule Manager
          </div>

          <h2 className="text-5xl font-black text-black dark:text-white mb-3">
            Availability Settings
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Configure your consultation timings and working schedule for patients.
          </p>

        </div>

        <div className="mt-6 lg:mt-0">

          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-5 rounded-3xl shadow-xl shadow-cyan-500/20">

            <p className="text-sm opacity-80 mb-1">
              Active Days
            </p>

            <h1 className="text-4xl font-black">
              {availableDays.length}
            </h1>

          </div>

        </div>

      </div>

      {/* TIME SETTINGS */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

        {/* FROM */}

        <div className="bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-3xl p-6">

          <label className="block text-lg font-bold text-black dark:text-white mb-4">
            Available From
          </label>

          <input
            type="time"
            value={availableFrom}
            onChange={(e) =>
              setAvailableFrom(
                e.target.value
              )
            }
            className="w-full bg-white dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl outline-none transition-all duration-300"
          />

        </div>

        {/* TO */}

        <div className="bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-3xl p-6">

          <label className="block text-lg font-bold text-black dark:text-white mb-4">
            Available To
          </label>

          <input
            type="time"
            value={availableTo}
            onChange={(e) =>
              setAvailableTo(
                e.target.value
              )
            }
            className="w-full bg-white dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl outline-none transition-all duration-300"
          />

        </div>

      </div>

      {/* DAYS */}

      <div className="bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-3xl p-8 mb-10">

        <h3 className="text-3xl font-black text-black dark:text-white mb-3">
          Available Days
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Select the days when patients can book appointments with you.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-4">

          {
            days.map((day) => (

              <button
                key={day}
                onClick={() =>
                  toggleDay(day)
                }
                className={`p-5 rounded-2xl font-bold transition-all duration-300 border ${
                  availableDays.includes(day)

                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-cyan-400 shadow-lg shadow-cyan-500/20 scale-[1.03]"

                    : "bg-white dark:bg-white/5 text-black dark:text-white border-gray-200 dark:border-white/10 hover:border-cyan-400/30"
                }`}
              >
                {day}
              </button>

            ))
          }

        </div>

      </div>

      {/* BUTTON */}

      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-5">

        <button
          onClick={saveAvailability}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-cyan-500/20"
        >
          Save Availability
        </button>

        {
          message && (

            <div className="bg-green-500/10 border border-green-400/20 text-green-500 px-6 py-4 rounded-2xl font-medium">
              {message}
            </div>

          )
        }

      </div>

    </div>
  );
}

export default DoctorAvailability;