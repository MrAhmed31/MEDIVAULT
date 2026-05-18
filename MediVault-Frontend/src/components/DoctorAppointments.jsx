import { useEffect, useState } from "react";
import axios from "axios";

function DoctorAppointments({ doctor }) {

  const [appointments, setAppointments] = useState([]);
  const [assignedTimes, setAssignedTimes] = useState({});

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {

    try {

      const response = await axios.get(
        `http://localhost:5288/api/Appointment/doctor/${doctor.id}`
      );

      setAppointments(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const approveAppointment = async (appointmentId) => {

    try {

      await axios.put(
        `http://localhost:5288/api/Appointment/approve/${appointmentId}`,
        {
          assignedTime:
            assignedTimes[appointmentId]
        }
      );

      alert("Appointment Approved");

      fetchAppointments();

    } catch (error) {

      console.log(error);

      alert("Approval failed");
    }
  };

  const rejectAppointment = async (appointmentId) => {

    try {

      await axios.put(
        `http://localhost:5288/api/Appointment/reject/${appointmentId}`
      );

      alert("Appointment Rejected");

      fetchAppointments();

    } catch (error) {

      console.log(error);

      alert("Reject failed");
    }
  };

  return (

    <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 shadow-xl transition-all duration-500">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10">

        <div>

          <div className="inline-flex px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm mb-5">
            Doctor Appointment Manager
          </div>

          <h2 className="text-5xl font-black text-black dark:text-white mb-3">
            Appointments
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Manage patient requests, approve schedules, and organize consultations.
          </p>

        </div>

        <div className="mt-6 lg:mt-0">

          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-5 rounded-3xl shadow-xl shadow-cyan-500/20">

            <p className="text-sm opacity-80 mb-1">
              Total Requests
            </p>

            <h1 className="text-4xl font-black">
              {appointments.length}
            </h1>

          </div>

        </div>

      </div>

      {/* APPOINTMENTS */}

      <div className="grid grid-cols-1 gap-8">

        {
          appointments.map((appointment) => (

            <div
              key={appointment.id}
              className="bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 hover:border-cyan-400/30 transition-all duration-300"
            >

              {/* TOP */}

              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">

                <div>

                  <div className="inline-flex px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-sm mb-4">
                    Patient Appointment
                  </div>

                  <h3 className="text-4xl font-black text-black dark:text-white mb-3">
                    {appointment.patientName}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 text-lg">
                    {
                      new Date(
                        appointment.appointmentDate
                      ).toLocaleString()
                    }
                  </p>

                </div>

                {/* STATUS */}

                <div>

                  {
                    appointment.status === "Pending" && (

                      <div className="bg-yellow-500/10 border border-yellow-400/20 text-yellow-500 px-6 py-3 rounded-2xl font-bold">
                        Pending Approval
                      </div>

                    )
                  }

                  {
                    appointment.status === "Approved" && (

                      <div className="bg-green-500/10 border border-green-400/20 text-green-500 px-6 py-3 rounded-2xl font-bold">
                        Approved
                      </div>

                    )
                  }

                  {
                    appointment.status === "Rejected" && (

                      <div className="bg-red-500/10 border border-red-400/20 text-red-500 px-6 py-3 rounded-2xl font-bold">
                        Rejected
                      </div>

                    )
                  }

                  {
                    (
                      appointment.status === "Cancelled By Patient" ||
                      appointment.status === "Cancelled"
                    ) && (

                      <div className="bg-gray-500/10 border border-gray-400/20 text-gray-500 px-6 py-3 rounded-2xl font-bold">
                        Cancelled
                      </div>

                    )
                  }

                </div>

              </div>

              {/* REASON */}

              <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6 mb-8">

                <h4 className="text-xl font-bold text-black dark:text-white mb-3">
                  Appointment Reason
                </h4>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {appointment.reason}
                </p>

              </div>

              {/* APPROVED */}

              {
                appointment.status === "Approved" && (

                  <div className="bg-green-500/10 border border-green-400/20 rounded-3xl p-6 mb-8">

                    <h4 className="text-green-500 font-bold text-xl mb-2">
                      Assigned Meeting Time
                    </h4>

                    <p className="text-black dark:text-white text-lg">

                      {
                        appointment.assignedTime
                          ? new Date(
                              appointment.assignedTime
                            ).toLocaleString()
                          : "Not Assigned Yet"
                      }

                    </p>

                  </div>

                )
              }

              {/* ACTIONS */}

              {
                appointment.status === "Pending" && (

                  <div>

                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      Assign Meeting Time
                    </label>

                    <input
                      type="datetime-local"
                      value={
                        assignedTimes[appointment.id] || ""
                      }
                      onChange={(e) =>
                        setAssignedTimes({
                          ...assignedTimes,
                          [appointment.id]:
                            e.target.value
                        })
                      }
                      className="w-full bg-white dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl mb-6 outline-none transition-all duration-300"
                    />

                    <div className="flex flex-col md:flex-row gap-4">

                      <button
                        onClick={() =>
                          approveAppointment(
                            appointment.id
                          )
                        }
                        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-green-500/20"
                      >
                        Approve Appointment
                      </button>

                      <button
                        onClick={() =>
                          rejectAppointment(
                            appointment.id
                          )
                        }
                        className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-8 py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-red-500/20"
                      >
                        Reject Appointment
                      </button>

                    </div>

                  </div>

                )
              }

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default DoctorAppointments;