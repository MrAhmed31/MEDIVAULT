import { useState } from "react";
import axios from "axios";

import Notifications from "./Notifications";
import DoctorAppointments from "./DoctorAppointments";
import DoctorAvailability from "./DoctorAvailability";

function DoctorDashboard({ doctor }) {

  const [mode, setMode] = useState("");

  const [cnic, setCnic] = useState("");

  const [otp, setOtp] = useState("");

  const [step, setStep] = useState(1);

  const [message, setMessage] = useState("");

  const [records, setRecords] = useState([]);

  const [accessToken, setAccessToken] = useState("");

  const [diagnosis, setDiagnosis] = useState("");

  const [prescription, setPrescription] = useState("");

  const [file, setFile] = useState(null);

  const requestOtp = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5288/api/Auth/login",
        {
          cnic: cnic
        }
      );

      setMessage(response.data.message);

      setStep(2);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  const verifyOtp = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5288/api/Auth/verify-access",
        {
          cnic: cnic,

          otp: otp,

          doctorName: doctor.fullName,

          hospitalName: doctor.hospitalName,

          specialization: doctor.specialization
        }
      );

      const token = response.data.accessToken;

      setAccessToken(token);

      const recordsResponse = await axios.get(
        `http://localhost:5288/api/MedicalRecords/${cnic}`,
        {
          headers: {
            "Access-Token": token
          }
        }
      );

      setRecords(recordsResponse.data);

      setMessage("Access Granted Successfully");

      setStep(3);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Invalid OTP"
      );
    }
  };

  const uploadRecord = async () => {

    try {

      if (!file) {

        alert("Please select file");

        return;
      }

      const formData = new FormData();

      formData.append("file", file);

      const uploadResponse = await axios.post(
        "http://localhost:5288/api/Upload",
        formData
      );

      const fileUrl = uploadResponse.data.fileUrl;

      await axios.post(
        "http://localhost:5288/api/MedicalRecords",
        {
          cnic: cnic,

          diagnosis: diagnosis,

          prescription: prescription,

          fileUrl: fileUrl,

          uploadedBy: doctor.fullName,

          uploadedRole: "Doctor"
        }
      );

      alert("Medical Record Uploaded");

      setDiagnosis("");

      setPrescription("");

      setFile(null);

      const recordsResponse = await axios.get(
        `http://localhost:5288/api/MedicalRecords/${cnic}`,
        {
          headers: {
            "Access-Token": accessToken
          }
        }
      );

      setRecords(recordsResponse.data);

    } catch (error) {

      console.log(error);

      alert("Upload failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#030712] text-black dark:text-white transition-all duration-500">

      {/* TOP HEADER */}

      <div className="border-b border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-xl px-8 py-6 flex flex-col lg:flex-row justify-between lg:items-center gap-6">

        {/* LEFT */}

        <div>

          <div className="inline-flex px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm mb-4">
            Healthcare Provider Portal
          </div>

          <h1 className="text-5xl font-black mb-2">
            Doctor Dashboard
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Welcome back, {doctor.fullName}
          </p>

          <div className="flex flex-wrap gap-3 mt-4">

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 px-5 py-3 rounded-2xl">
              {doctor.specialization}
            </div>

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 px-5 py-3 rounded-2xl">
              {doctor.hospitalName}
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex flex-col lg:items-end gap-4">

          <Notifications userId={doctor.id} />

          {
            doctor.isVerified ? (

              <div className="bg-green-500/10 border border-green-400/20 text-green-500 px-5 py-3 rounded-2xl font-bold">
                Verified Doctor ✅
              </div>

            ) : (

              <div className="bg-yellow-500/10 border border-yellow-400/20 text-yellow-500 px-5 py-3 rounded-2xl font-bold">
                Pending Verification ⏳
              </div>

            )
          }

        </div>

      </div>

      {/* MAIN */}

      <div className="p-8">

        {/* QUICK ACTIONS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

          <button
            onClick={() => setMode("appointments")}
            className={`rounded-[30px] p-10 text-left transition-all duration-300 border hover:scale-[1.02]
            ${
              mode === "appointments"

              ? "bg-gradient-to-r from-blue-500 to-cyan-600 text-white border-blue-400 shadow-xl shadow-blue-500/20"

              : "bg-white dark:bg-white/5 border-gray-200 dark:border-white/10"
            }`}
          >

            <div className="text-5xl mb-6">
              📅
            </div>

            <h2 className="text-3xl font-black mb-3">
              Appointments
            </h2>

            <p className="text-gray-600 dark:text-gray-300">
              Manage patient appointment requests.
            </p>

          </button>

          <button
            onClick={() => setMode("access")}
            className={`rounded-[30px] p-10 text-left transition-all duration-300 border hover:scale-[1.02]
            ${
              mode === "access"

              ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white border-green-400 shadow-xl shadow-green-500/20"

              : "bg-white dark:bg-white/5 border-gray-200 dark:border-white/10"
            }`}
          >

            <div className="text-5xl mb-6">
              🔐
            </div>

            <h2 className="text-3xl font-black mb-3">
              Patient Access
            </h2>

            <p className="text-gray-600 dark:text-gray-300">
              Secure OTP based medical access system.
            </p>

          </button>

          <button
            onClick={() => setMode("availability")}
            className={`rounded-[30px] p-10 text-left transition-all duration-300 border hover:scale-[1.02]
            ${
              mode === "availability"

              ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white border-purple-400 shadow-xl shadow-purple-500/20"

              : "bg-white dark:bg-white/5 border-gray-200 dark:border-white/10"
            }`}
          >

            <div className="text-5xl mb-6">
              ⏰
            </div>

            <h2 className="text-3xl font-black mb-3">
              Availability
            </h2>

            <p className="text-gray-600 dark:text-gray-300">
              Configure your working schedule.
            </p>

          </button>

        </div>

        {/* AVAILABILITY */}

        {
          mode === "availability" && (
            <DoctorAvailability doctor={doctor} />
          )
        }

        {/* APPOINTMENTS */}

        {
          mode === "appointments" && (
            <DoctorAppointments doctor={doctor} />
          )
        }

        {/* ACCESS */}

        {
          mode === "access" && (

            <div>

              {/* STEP 1 */}

              {
                step === 1 && (

                  <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-10 max-w-3xl shadow-xl">

                    <div className="inline-flex px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-sm mb-6">
                      OTP Based Access
                    </div>

                    <h2 className="text-5xl font-black mb-4">
                      Request Patient Access
                    </h2>

                    <p className="text-gray-600 dark:text-gray-400 text-lg mb-10">
                      Enter the patient CNIC to request secure OTP-based access.
                    </p>

                    <input
                      type="text"
                      placeholder="17301-1234567-1"
                      value={cnic}
                      onChange={(e) => setCnic(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-blue-400 text-black dark:text-white p-5 rounded-2xl mb-6 outline-none transition-all duration-300"
                    />

                    <button
                      onClick={requestOtp}
                      className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-8 py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-blue-500/20"
                    >
                      Send OTP Request
                    </button>

                  </div>

                )
              }

            </div>

          )
        }

        {/* MESSAGE */}

        {
          message && (

            <div className="mt-8 bg-cyan-500/10 border border-cyan-400/20 text-cyan-500 px-6 py-5 rounded-2xl font-medium">
              {message}
            </div>

          )
        }

      </div>

    </div>
  );
}

export default DoctorDashboard;