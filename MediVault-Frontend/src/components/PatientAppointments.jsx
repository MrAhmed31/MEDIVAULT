import { useEffect, useState } from "react";
import axios from "axios";

function PatientAppointments({ user }) {

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {

    try {

      const response = await axios.get(
        `http://localhost:5288/api/PatientAppointments/${user.id}`
      );

      setAppointments(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const cancelAppointment = async (appointmentId) => {

    try {

      await axios.put(
        `http://localhost:5288/api/PatientAppointments/cancel/${appointmentId}`
      );

      alert("Appointment Cancelled");

      fetchAppointments();

    } catch (error) {

      console.log(error);

      alert("Cancellation failed");
    }
  };

  return (

    <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 mb-8 transition-all duration-500">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">

        <div>

          <h2 className="text-4xl font-black text-black dark:text-white mb-2">
            My Appointments
          </h2>

          <p className="text-gray-600 dark:text-gray-400">
            Manage your healthcare appointments
          </p>

        </div>

        <div className="mt-5 lg:mt-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/20 px-6 py-3 rounded-2xl">

          <h3 className="text-cyan-500 dark:text-cyan-300 text-lg font-bold">
            Total: {appointments.length}
          </h3>

        </div>

      </div>

      {/* EMPTY STATE */}

      {
        appointments.length === 0 && (

          <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-12 text-center">

            <div className="text-6xl mb-5">
              📅
            </div>

            <h2 className="text-3xl font-black text-black dark:text-white mb-3">
              No Appointments Found
            </h2>

            <p className="text-gray-600 dark:text-gray-400">
              Your booked appointments will appear here.
            </p>

          </div>

        )
      }

      {/* APPOINTMENT CARDS */}

      <div className="grid grid-cols-1 gap-8">

        {
          appointments.map((appointment) => (

            <div
              key={appointment.id}
              className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 hover:border-cyan-400/30 transition-all duration-300"
            >

              {/* TOP */}

              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">

                <div>

                  <h3 className="text-3xl font-black text-black dark:text-white mb-2">
                    Dr. {appointment.doctorName}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400">
                    Appointment Request
                  </p>

                </div>

                {/* STATUS */}

                <div className="mt-5 lg:mt-0">

                  {
                    appointment.status === "Pending" && (

                      <div className="bg-yellow-500/20 text-yellow-600 dark:text-yellow-300 border border-yellow-400/20 px-5 py-3 rounded-2xl font-bold">
                        Pending Approval
                      </div>

                    )
                  }

                  {
                    appointment.status === "Approved" && (

                      <div className="bg-green-500/20 text-green-600 dark:text-green-300 border border-green-400/20 px-5 py-3 rounded-2xl font-bold">
                        Approved
                      </div>

                    )
                  }

                  {
                    appointment.status === "Rejected" && (

                      <div className="bg-red-500/20 text-red-600 dark:text-red-300 border border-red-400/20 px-5 py-3 rounded-2xl font-bold">
                        Rejected
                      </div>

                    )
                  }

                  {
                    (
                      appointment.status === "Cancelled By Patient" ||
                      appointment.status === "Cancelled"
                    ) && (

                      <div className="bg-gray-300 dark:bg-gray-700/40 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 px-5 py-3 rounded-2xl font-bold">
                        Cancelled
                      </div>

                    )
                  }

                </div>

              </div>

              {/* DETAILS */}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

                <div className="bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

                  <h4 className="text-lg font-bold text-cyan-500 dark:text-cyan-300 mb-2">
                    Appointment Reason
                  </h4>

                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {appointment.reason}
                  </p>

                </div>

                <div className="bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

                  <h4 className="text-lg font-bold text-purple-500 dark:text-purple-300 mb-2">
                    Requested Date
                  </h4>

                  <p className="text-gray-700 dark:text-gray-300">
                    {new Date(appointment.appointmentDate).toLocaleString()}
                  </p>

                </div>

              </div>

              {/* APPROVED TIME */}

              {
                appointment.status === "Approved" && (

                  <div className="bg-green-500/10 border border-green-400/20 rounded-2xl p-5 mb-6">

                    <h4 className="text-xl font-black text-green-600 dark:text-green-300 mb-2">
                      Meeting Time Assigned
                    </h4>

                    <p className="text-gray-700 dark:text-gray-300 text-lg">

                      {
                        appointment.assignedTime
                          ? new Date(
                              appointment.assignedTime
                            ).toLocaleString()
                          : "Waiting..."
                      }

                    </p>

                  </div>

                )
              }

              {/* ACTION BUTTON */}

              {
                (
                  appointment.status === "Pending" ||
                  appointment.status === "Approved"
                ) && (

                  <button
                    onClick={() =>
                      cancelAppointment(appointment.id)
                    }
                    className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-red-500/20"
                  >
                    Cancel Appointment
                  </button>

                )
              }

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default PatientAppointments;