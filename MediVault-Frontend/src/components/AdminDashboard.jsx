import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {

  const [activeSection,
    setActiveSection] =
    useState("dashboard");

  const [doctors,
    setDoctors] =
    useState([]);

  const [stats,
    setStats] =
    useState(null);

  const [users,
    setUsers] =
    useState([]);

  const [appointments,
    setAppointments] =
    useState([]);

  const [guestAccesses,
    setGuestAccesses] =
    useState([]);

  useEffect(() => {

    fetchPendingDoctors();
    fetchStats();
    fetchUsers();
    fetchAppointments();
    fetchGuestAccess();

  }, []);

  const fetchGuestAccess =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5288/api/GuestAccess"
          );

        setGuestAccesses(
          Array.isArray(response.data)
            ? response.data
            : []
        );

      } catch (error) {

        console.log(error);

        setGuestAccesses([]);
      }
    };

  const fetchPendingDoctors =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5288/api/Admin/pending-doctors"
          );

        setDoctors(
          Array.isArray(response.data)
            ? response.data
            : []
        );

      } catch (error) {

        console.log(error);
      }
    };

  const fetchStats =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5288/api/Admin/dashboard-stats"
          );

        setStats(
          response.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  const fetchUsers =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5288/api/Admin/all-users"
          );

        setUsers(
          Array.isArray(response.data)
            ? response.data
            : []
        );

      } catch (error) {

        console.log(error);
      }
    };

  const fetchAppointments =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5288/api/Admin/all-appointments"
          );

        setAppointments(
          Array.isArray(response.data)
            ? response.data
            : []
        );

      } catch (error) {

        console.log(error);
      }
    };

  const verifyDoctor =
    async (id) => {

      try {

        await axios.post(
          `http://localhost:5288/api/Admin/verify-doctor/${id}`
        );

        alert(
          "Doctor verified successfully"
        );

        fetchPendingDoctors();
        fetchStats();
        fetchUsers();

      } catch (error) {

        console.log(error);

        alert(
          "Verification failed"
        );
      }
    };

  const deleteUser =
    async (id) => {

      const confirmed =
        window.confirm(
          "Are you sure you want to delete this user?"
        );

      if (!confirmed)
      {
        return;
      }

      try {

        await axios.delete(
          `http://localhost:5288/api/Admin/delete-user/${id}`
        );

        alert(
          "User deleted successfully"
        );

        fetchUsers();
        fetchStats();

      } catch (error) {

        console.log(error);

        alert(
          "Delete failed"
        );
      }
    };

  const logout = () => {

    localStorage.clear();

    window.location.reload();
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#030712] text-black dark:text-white flex transition-all duration-500">

      {/* SIDEBAR */}

      <div className="w-[280px] bg-white dark:bg-white/5 border-r border-gray-200 dark:border-white/10 p-8 hidden lg:flex flex-col justify-between backdrop-blur-xl">

        <div>

          {/* LOGO */}

          <div className="mb-12">

            <h1 className="text-4xl font-black bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
              MediVault
            </h1>

            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Admin Control Panel
            </p>

          </div>

          {/* MENU */}

          <div className="space-y-4">

            {
              [
                "dashboard",
                "users",
                "doctors",
                "appointments",
                "analytics",
                "guestAccess"
              ].map((item) => (

                <button
                  key={item}
                  onClick={() =>
                    setActiveSection(item)
                  }
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                    activeSection === item
                    ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg"
                    : "bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-white/10"
                  }`}
                >
                  {
                    item === "guestAccess"
                    ? "Guest Access"
                    : item.charAt(0).toUpperCase() +
                      item.slice(1)
                  }
                </button>

              ))
            }

          </div>

        </div>

        {/* BOTTOM */}

        <div className="space-y-4">

          <div className="bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-400/20 rounded-2xl p-5">

            <p className="text-sm text-gray-600 dark:text-gray-400">
              System Status
            </p>

            <h2 className="text-2xl font-black mt-2">
              ACTIVE
            </h2>

          </div>

          <button
            onClick={logout}
            className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 p-4 rounded-2xl hover:bg-white/10 transition-all duration-300"
          >
            Logout
          </button>

        </div>

      </div>

      {/* MAIN */}

      <div className="flex-1 p-8 overflow-auto">

        {/* HEADER */}

        <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 mb-10 backdrop-blur-xl shadow-xl">

          <h1 className="text-5xl font-black mb-3">
            Admin Dashboard
          </h1>

          <p className="text-gray-600 dark:text-gray-400">
            Manage doctors, users,
            appointments, and monitor
            the entire MediVault ecosystem.
          </p>

        </div>

        {/* DASHBOARD */}

        {
          activeSection ===
          "dashboard" && stats && (

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-12">

              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-400/20 rounded-3xl p-6 shadow-xl">

                <h2 className="text-gray-600 dark:text-gray-400">
                  Total Users
                </h2>

                <p className="text-5xl font-black mt-4">
                  {stats.totalUsers}
                </p>

              </div>

              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-400/20 rounded-3xl p-6 shadow-xl">

                <h2 className="text-gray-600 dark:text-gray-400">
                  Patients
                </h2>

                <p className="text-5xl font-black mt-4">
                  {stats.totalPatients}
                </p>

              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-400/20 rounded-3xl p-6 shadow-xl">

                <h2 className="text-gray-600 dark:text-gray-400">
                  Doctors
                </h2>

                <p className="text-5xl font-black mt-4">
                  {stats.totalDoctors}
                </p>

              </div>

              <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/10 border border-yellow-400/20 rounded-3xl p-6 shadow-xl">

                <h2 className="text-gray-600 dark:text-gray-400">
                  Pending
                </h2>

                <p className="text-5xl font-black mt-4">
                  {stats.pendingDoctors}
                </p>

              </div>

              <div className="bg-gradient-to-br from-red-500/20 to-pink-500/10 border border-red-400/20 rounded-3xl p-6 shadow-xl">

                <h2 className="text-gray-600 dark:text-gray-400">
                  Appointments
                </h2>

                <p className="text-5xl font-black mt-4">
                  {stats.totalAppointments}
                </p>

              </div>

            </div>

          )
        }

        {/* USERS */}

        {
          activeSection ===
          "users" && (

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 shadow-xl overflow-x-auto">

              <h2 className="text-4xl font-black mb-8">
                All Users
              </h2>

              <table className="w-full">

                <thead>

                  <tr className="border-b border-gray-200 dark:border-white/10">

                    <th className="text-left p-5">
                      Name
                    </th>

                    <th className="text-left p-5">
                      Email
                    </th>

                    <th className="text-left p-5">
                      Role
                    </th>

                    <th className="text-left p-5">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {
                    users.map((user) => (

                      <tr
                        key={user.id}
                        className="border-b border-gray-200 dark:border-white/10"
                      >

                        <td className="p-5">
                          {user.fullName}
                        </td>

                        <td className="p-5">
                          {user.email}
                        </td>

                        <td className="p-5">
                          {user.role}
                        </td>

                        <td className="p-5">

                          <button
                            onClick={() =>
                              deleteUser(user.id)
                            }
                            className="bg-red-500/20 border border-red-400/20 text-red-400 px-5 py-2 rounded-xl hover:bg-red-500/30"
                          >
                            Delete
                          </button>

                        </td>

                      </tr>

                    ))
                  }

                </tbody>

              </table>

            </div>

          )
        }

        {/* DOCTORS */}

        {
          activeSection ===
          "doctors" && (

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 shadow-xl">

              <h2 className="text-4xl font-black mb-8">
                Pending Doctor Approvals
              </h2>

              {
                doctors.length === 0 ? (

                  <p className="text-gray-600 dark:text-gray-400">
                    No pending doctors
                  </p>

                ) : (

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {
                      doctors.map((doctor) => (

                        <div
                          key={doctor.id}
                          className="bg-black/20 border border-gray-200 dark:border-white/10 rounded-[25px] p-6"
                        >

                          <h2 className="text-3xl font-black mb-3">
                            {doctor.fullName}
                          </h2>

                          <p className="text-gray-700 dark:text-gray-300 mb-2">
                            {doctor.specialization}
                          </p>

                          <p className="text-gray-600 dark:text-gray-400 mb-2">
                            {doctor.hospitalName}
                          </p>

                          <p className="text-gray-600 dark:text-gray-400 mb-5">
                            {doctor.email}
                          </p>

                          <button
                            onClick={() =>
                              verifyDoctor(doctor.id)
                            }
                            className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3 rounded-2xl font-bold"
                          >
                            Verify Doctor
                          </button>

                        </div>

                      ))
                    }

                  </div>

                )
              }

            </div>

          )
        }

        {/* APPOINTMENTS */}

        {
          activeSection ===
          "appointments" && (

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 shadow-xl overflow-x-auto">

              <h2 className="text-4xl font-black mb-8">
                All Appointments
              </h2>

              {
                appointments.length === 0 ? (

                  <p className="text-gray-600 dark:text-gray-400">
                    No appointments found
                  </p>

                ) : (

                  <table className="w-full">

                    <thead>

                      <tr className="border-b border-gray-200 dark:border-white/10">

                        <th className="text-left p-5">
                          Patient
                        </th>

                        <th className="text-left p-5">
                          Doctor
                        </th>

                        <th className="text-left p-5">
                          Status
                        </th>

                        <th className="text-left p-5">
                          Date
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {
                        appointments.map((appointment) => (

                          <tr
                            key={appointment.id}
                            className="border-b border-gray-200 dark:border-white/10"
                          >

                            <td className="p-5">
                              {appointment.patientId}
                            </td>

                            <td className="p-5">
                              {appointment.doctorId}
                            </td>

                            <td className="p-5">
                              {appointment.status}
                            </td>

                            <td className="p-5">
                              {
                                new Date(
                                  appointment.appointmentDate
                                ).toLocaleDateString()
                              }
                            </td>

                          </tr>

                        ))
                      }

                    </tbody>

                  </table>

                )
              }

            </div>

          )
        }

        {/* ANALYTICS */}

        {
          activeSection ===
          "analytics" && stats && (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              <div className="bg-gradient-to-br from-red-500/20 to-pink-500/10 border border-red-400/20 rounded-3xl p-8">

                <h2 className="text-2xl font-black mb-4">
                  Doctors Verified
                </h2>

                <p className="text-6xl font-black">
                  {stats.totalDoctors}
                </p>

              </div>

              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-400/20 rounded-3xl p-8">

                <h2 className="text-2xl font-black mb-4">
                  Platform Users
                </h2>

                <p className="text-6xl font-black">
                  {stats.totalUsers}
                </p>

              </div>

            </div>

          )
        }

        {/* GUEST ACCESS */}

        {
          activeSection ===
          "guestAccess" && (

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-8 shadow-xl overflow-x-auto">

              <h2 className="text-4xl font-black mb-8">
                Guest Access Data
              </h2>

              {
                guestAccesses.length === 0 ? (

                  <p className="text-gray-600 dark:text-gray-400">
                    No guest access found
                  </p>

                ) : (

                  <div className="space-y-5">

                    {
                      guestAccesses.map((item) => (

                        <div
                          key={item.id}
                          className="bg-black/20 border border-gray-200 dark:border-white/10 rounded-2xl p-6"
                        >

                          <h2 className="text-2xl font-black text-pink-400 mb-3">
                            {item.doctorName}
                          </h2>

                          <p className="text-gray-700 dark:text-gray-300 mb-2">
                            Hospital:
                            {" "}
                            {item.hospitalName}
                          </p>

                          <p className="text-gray-700 dark:text-gray-300 mb-2">
                            Specialization:
                            {" "}
                            {item.specialization}
                          </p>

                          <p className="text-cyan-500 dark:text-cyan-400 mb-2">
                            Patient:
                            {" "}
                            {item.patientName}
                          </p>

                          <p className="text-gray-600 dark:text-gray-400 mb-2">
                            CNIC:
                            {" "}
                            {item.patientCNIC}
                          </p>

                          <p className="text-yellow-500 dark:text-yellow-400 mt-4">
                            {
                              new Date(
                                item.accessTime
                              ).toLocaleString()
                            }
                          </p>

                        </div>

                      ))
                    }

                  </div>

                )
              }

            </div>

          )
        }

      </div>

    </div>
  );
}

export default AdminDashboard;