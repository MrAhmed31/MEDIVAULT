import { useEffect, useState } from "react";
import axios from "axios";

import Notifications from "./Notifications";
import AppointmentBooking from "./AppointmentBooking";
import PatientAppointments from "./PatientAppointments";

function Dashboard({ user, accessToken }) {

    const isGuestDoctor =
    user?.role ===
    "GuestDoctor";
  const [activeSection, setActiveSection] =
    useState("dashboard");

  const [records, setRecords] =
    useState([]);

  const [logs, setLogs] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [diagnosis, setDiagnosis] =
    useState("");

  const [prescription, setPrescription] =
    useState("");

  const [file, setFile] =
    useState(null);

  useEffect(() => {

  if (user) {

    fetchRecords();

    if (!isGuestDoctor) {
      fetchLogs();
    }
  }

}, [user]);

  const fetchRecords = async () => {

  try {

    let response;

    if (isGuestDoctor) {

      response = await axios.get(
        `http://localhost:5288/api/MedicalRecords/guest/${user.cnic}`
      );

    } else {

      response = await axios.get(
        `http://localhost:5288/api/MedicalRecords/${user.cnic}`,
        {
          headers: {
            "Access-Token": accessToken
          }
        }
      );
    }

    console.log(response.data);

    setRecords(
      Array.isArray(response.data)
        ? response.data
        : []
    );

  } catch (error) {

    console.log(
      "Records Error:",
      error.response?.data || error.message
    );

    setRecords([]);

  } finally {

    setLoading(false);
  }
};

  const fetchLogs = async () => {

    try {

      const response =
        await axios.get(
          `http://localhost:5288/api/AccessLogs/${user.cnic}`
        );

      setLogs(
        Array.isArray(response.data)
          ? response.data
          : []
      );

    } catch (error) {

      console.log(
        "Logs Error:",
        error.response?.data || error.message
      );

      setLogs([]);
    }
  };

  const uploadRecord = async () => {

    try {

      if (!diagnosis ||
          !prescription ||
          !file)
      {
        alert(
          "Please fill all fields"
        );

        return;
      }

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      const uploadResponse =
        await axios.post(
          "http://localhost:5288/api/Upload",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );

      const fileUrl =
        uploadResponse.data.fileUrl;

      await axios.post(
        "http://localhost:5288/api/MedicalRecords",
        {
          cnic: user.cnic,
          diagnosis,
          prescription,
          fileUrl,
          uploadedBy: user.fullName,
          uploadedRole:
  isGuestDoctor
    ? "GuestDoctor"
    : "Patient"
        }
      );

      alert(
        "Medical Record Uploaded Successfully"
      );

      setDiagnosis("");
      setPrescription("");
      setFile(null);

      await fetchRecords();

      setActiveSection(
        "records"
      );

    } catch (error) {

      console.log(
        "Upload Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Upload failed"
      );
    }
  };

  const deleteRecord =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete this record?"
        );

      if (!confirmDelete)
      {
        return;
      }

      try {

        await axios.delete(
          `http://localhost:5288/api/MedicalRecords/${id}`
        );

        await fetchRecords();

        alert(
          "Record deleted"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Delete failed"
        );
      }
    };

  const terminateSessions =
    async () => {

      try {

        await axios.delete(
          `http://localhost:5288/api/Auth/terminate-sessions/${user.cnic}`
        );

        alert(
          "All sessions terminated"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Failed to terminate sessions"
        );
      }
    };

  const logout = () => {

    localStorage.clear();
    sessionStorage.clear();

    window.location.href = "/";
  };

  return (

    <div className="min-h-screen bg-[#030712] text-white flex overflow-hidden">

      {/* SIDEBAR */}

      <div className="w-[280px] bg-white/5 border-r border-white/10 p-8 hidden lg:flex flex-col justify-between backdrop-blur-xl">

        <div>

          {/* LOGO */}

          <div>

            <h1 className="text-5xl font-black mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              MediVault
            </h1>

            <p className="text-gray-400 mb-12">
              Patient Portal
            </p>

          </div>

          {/* MENU */}

          <div className="space-y-4">

           {
  [
    "dashboard",
    "records",
    ...(!isGuestDoctor
      ? [
          "appointments",
          "logs",
          "security"
        ]
      : [])
  ].map((item) => (

    <button
      key={item}
      onClick={() =>
        setActiveSection(item)
      }
      className={`w-full text-left p-4 rounded-2xl transition-all duration-300 capitalize font-medium ${
        activeSection === item
        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20"
        : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
      }`}
    >
      {
        item === "records"
        ? "Medical Records"
        : item === "logs"
        ? "Access Logs"
        : item
      }
    </button>

  ))
}

          </div>

        </div>

        {/* BOTTOM */}

        <div className="space-y-4">

          <button
            onClick={terminateSessions}
            className="w-full bg-red-500/20 border border-red-400/20 text-red-400 p-4 rounded-2xl hover:bg-red-500/30 transition-all duration-300"
          >
            Terminate Sessions
          </button>

          <button
            onClick={logout}
            className="w-full bg-white/5 border border-white/10 text-gray-300 p-4 rounded-2xl hover:bg-white/10 transition-all duration-300"
          >
            Logout
          </button>

        </div>

      </div>

      {/* MAIN */}

      <div className="flex-1 overflow-y-auto p-8">

        {/* HEADER */}

        <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 mb-8 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8 backdrop-blur-xl shadow-xl">

          <div>

            <h1 className="text-5xl font-black mb-4">
              Welcome,
              {" "}
              {user.fullName}
            </h1>

            <p className="text-gray-400 text-lg">
              Secure Healthcare Dashboard
            </p>

            <p className="text-gray-500 mt-2">
              CNIC:
              {" "}
              {user.cnic}
            </p>

          </div>

          <div className="w-full xl:w-[380px]">

            <Notifications
              userId={user.id}
            />

          </div>

        </div>

        {/* DASHBOARD */}

        {
          activeSection ===
          "dashboard" && (

            <>

              {/* STATS */}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-400/20 rounded-3xl p-6 shadow-xl">

                  <h2 className="text-gray-400 mb-3">
                    Total Records
                  </h2>

                  <h1 className="text-5xl font-black">
                    {records.length}
                  </h1>

                </div>

                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-400/20 rounded-3xl p-6 shadow-xl">

                  <h2 className="text-gray-400 mb-3">
                    Access Logs
                  </h2>

                  <h1 className="text-5xl font-black">
                    {logs.length}
                  </h1>

                </div>

                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-400/20 rounded-3xl p-6 shadow-xl">

                  <h2 className="text-gray-400 mb-3">
                    OTP Security
                  </h2>

                  <h1 className="text-2xl font-black">
                    ACTIVE
                  </h1>

                </div>

                <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/10 border border-orange-400/20 rounded-3xl p-6 shadow-xl">

                  <h2 className="text-gray-400 mb-3">
                    Role
                  </h2>

                  <h1 className="text-3xl font-black">
                    {user.role}
                  </h1>

                </div>

              </div>

              <AppointmentBooking
                user={user}
              />

            </>

          )
        }

        {/* APPOINTMENTS */}

        {
          activeSection ===
          "appointments" && (

            <PatientAppointments
              user={user}
            />

          )
        }

        {/* RECORDS */}

        {
          activeSection ===
          "records" && (

            <div>

              {/* UPLOAD */}

              <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 mb-10 backdrop-blur-xl shadow-xl">

                <h2 className="text-4xl font-black mb-8">
                  Upload Medical Record
                </h2>

                <input
                  type="text"
                  placeholder="Diagnosis"
                  value={diagnosis}
                  onChange={(e) =>
                    setDiagnosis(
                      e.target.value
                    )
                  }
                  className="w-full bg-black/30 border border-white/10 p-5 rounded-2xl mb-5 outline-none text-white placeholder:text-gray-500"
                />

                <textarea
                  placeholder="Prescription"
                  value={prescription}
                  onChange={(e) =>
                    setPrescription(
                      e.target.value
                    )
                  }
                  className="w-full h-[180px] bg-black/30 border border-white/10 p-5 rounded-2xl mb-5 outline-none text-white placeholder:text-gray-500 resize-none"
                />

                <input
                  type="file"
                  onChange={(e) =>
                    setFile(
                      e.target.files[0]
                    )
                  }
                  className="mb-6 text-gray-300"
                />

                <button
                  onClick={uploadRecord}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-cyan-500/30"
                >
                  Upload Record
                </button>

              </div>

              {/* RECORDS LIST */}

              {
                loading ? (

                  <div className="text-center text-gray-400 text-xl">
                    Loading records...
                  </div>

                ) : records.length === 0 ? (

                  <div className="bg-white/5 border border-white/10 rounded-[30px] p-16 text-center">

                    <div className="text-7xl mb-6">
                      📂
                    </div>

                    <h2 className="text-4xl font-black mb-4">
                      No Medical Records
                    </h2>

                    <p className="text-gray-400 text-lg">
                      Upload your first medical record.
                    </p>

                  </div>

                ) : (

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {
                      records.map(
                        (record) => (

                        <div
                          key={record.id}
                          className="bg-white/5 border border-white/10 rounded-[30px] p-8 shadow-xl hover:border-cyan-400/30 transition-all duration-300"
                        >

                          <h2 className="text-3xl font-black mb-4">
                            {record.diagnosis}
                          </h2>

                          <p className="text-gray-300 mb-6 leading-relaxed">
                            {record.prescription}
                          </p>

                          <div className="text-gray-500 text-sm mb-6">

                            Uploaded By:
                            {" "}
                            {record.uploadedBy}

                          </div>

                          <div className="flex flex-wrap gap-4">

                            <a
                              href={record.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 rounded-2xl font-bold"
                            >
                              View File
                            </a>

                            {
  !isGuestDoctor && (

    <button
      onClick={() =>
        deleteRecord(
          record.id
        )
      }
      className="bg-red-500/20 border border-red-400/20 text-red-400 px-6 py-3 rounded-2xl font-bold hover:bg-red-500/30"
    >
      Delete
    </button>

  )
}
                          </div>

                        </div>
                      ))
                    }

                  </div>

                )
              }

            </div>

          )
        }

        {/* LOGS */}

        {
          activeSection ===
          "logs" && (

            <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 shadow-xl">

              <h2 className="text-4xl font-black mb-8">
                Access Logs
              </h2>

              {
                logs.length === 0 ? (

                  <p className="text-gray-400">
                    No logs found
                  </p>

                ) : (

                  <div className="space-y-5">

                    {
                      logs.map(
                        (log, index) => (

                        <div
                          key={index}
                          className="bg-black/20 border border-white/10 rounded-2xl p-5"
                        >

                          <p className="text-white font-semibold text-lg">
                            {log.accessedBy}
                          </p>

                          <p className="text-gray-400 mt-2">
                            {
                              new Date(
                                log.accessTime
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

        {/* SECURITY */}

        {
          activeSection ===
          "security" && (

            <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 shadow-xl">

              <h2 className="text-4xl font-black mb-8">
                Security Settings
              </h2>

              <div className="bg-green-500/10 border border-green-400/20 rounded-2xl p-6 mb-8">

                <h3 className="text-2xl font-black text-green-400 mb-3">
                  OTP Protection Enabled
                </h3>

                <p className="text-gray-300">
                  Your account is secured with
                  OTP authentication.
                </p>

              </div>

              <button
                onClick={terminateSessions}
                className="bg-red-500 px-8 py-4 rounded-2xl font-bold hover:bg-red-600 transition-all duration-300"
              >
                Terminate All Sessions
              </button>

            </div>

          )
        }

      </div>

    </div>
  );
}

export default Dashboard;