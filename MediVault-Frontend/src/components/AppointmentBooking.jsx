import { useEffect, useState } from "react";
import axios from "axios";

function AppointmentBooking({ user }) {

  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5288/api/Appointment/verified-doctors"
      );

      setDoctors(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const bookAppointment = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5288/api/Appointment/book",
        {
          patientId: user.id,
          doctorId: parseInt(doctorId),
          appointmentDate: appointmentDate,
          reason: reason
        }
      );

      setMessage(response.data.message);

      setReason("");
      setAppointmentDate("");
      setDoctorId("");

    } catch (error) {

      console.log(error);

      setMessage(
        error.response?.data?.message ||
        "Booking failed"
      );
    }
  };

  return (

    <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 mb-8 shadow-xl transition-all duration-500">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">

        <div>

          <div className="inline-flex px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-sm mb-5">
            Smart Healthcare Booking
          </div>

          <h2 className="text-4xl font-black text-black dark:text-white mb-3">
            Book Appointment
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Schedule secure appointments with verified healthcare providers.
          </p>

        </div>

        <div className="mt-6 lg:mt-0">

          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-4 rounded-2xl shadow-lg">

            <h3 className="text-sm opacity-80 mb-1">
              Verified Doctors
            </h3>

            <h1 className="text-3xl font-black">
              {doctors.length}
            </h1>

          </div>

        </div>

      </div>

      {/* FORM */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* DOCTOR */}

        <div className="lg:col-span-2">

          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Select Verified Doctor
          </label>

          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl outline-none transition-all duration-300"
          >

            <option value="">
              Choose Doctor
            </option>

            {
              doctors.map((doctor) => (

                <option
                  key={doctor.id}
                  value={doctor.id}
                  className="bg-white dark:bg-[#030712]"
                >
                  {doctor.fullName}
                  {" - "}
                  {doctor.specialization}
                  {" - "}
                  {doctor.hospitalName}
                </option>

              ))
            }

          </select>

        </div>

        {/* DATE */}

        <div>

          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Appointment Date & Time
          </label>

          <input
            type="datetime-local"
            value={appointmentDate}
            onChange={(e) =>
              setAppointmentDate(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl outline-none transition-all duration-300"
          />

        </div>

        {/* SECURITY */}

        <div>

          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Security Status
          </label>

          <div className="h-[64px] flex items-center px-5 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-green-500/10 border border-emerald-400/20">

            <div>

              <h3 className="text-emerald-400 font-bold">
                Secure & Encrypted
              </h3>

              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Protected MediVault booking
              </p>

            </div>

          </div>

        </div>

        {/* REASON */}

        <div className="lg:col-span-2">

          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Appointment Reason
          </label>

          <textarea
            placeholder="Describe your medical concern or reason for appointment..."
            value={reason}
            onChange={(e) =>
              setReason(e.target.value)
            }
            className="w-full h-[150px] bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl outline-none transition-all duration-300 resize-none"
          />

        </div>

      </div>

      {/* BUTTON */}

      <div className="mt-8 flex flex-col lg:flex-row gap-5 items-start lg:items-center">

        <button
          onClick={bookAppointment}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-cyan-500/20"
        >
          Confirm Appointment
        </button>

        {
          message && (

            <div className="bg-blue-500/10 border border-blue-400/20 text-blue-400 px-5 py-4 rounded-2xl">
              {message}
            </div>

          )
        }

      </div>

    </div>
  );
}

export default AppointmentBooking;