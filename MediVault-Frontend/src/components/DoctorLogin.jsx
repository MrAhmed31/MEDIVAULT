import { useState } from "react";
import axios from "axios";

function DoctorLogin({ onLogin }) {

  const [cnic, setCnic] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const loginDoctor = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5288/api/Auth/doctor-login",
        {
          cnic: cnic,
          password: password
        }
      );

      setMessage(
        response.data.message
      );

      onLogin(
        response.data.doctor
      );

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#030712] overflow-hidden relative flex items-center justify-center px-6 transition-all duration-500">

      {/* GRID */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* GLOW EFFECTS */}

      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-purple-500/20 blur-2xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-pink-500/20 blur-2xl rounded-full" />

      {/* MAIN CARD */}

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[40px] border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-xl shadow-2xl">

        {/* LEFT SECTION */}

        <div className="hidden lg:flex flex-col justify-center p-14 border-r border-gray-200 dark:border-white/10 bg-gradient-to-br from-purple-500/10 to-pink-500/10">

          <div className="inline-flex w-fit px-4 py-2 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-500 dark:text-purple-300 text-sm mb-8">
            Professional Healthcare Access
          </div>

          <h1 className="text-6xl font-black leading-tight mb-8 text-black dark:text-white">
            Doctor
            <br />
            Portal
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Securely access patient records,
            manage appointments,
            upload prescriptions,
            and collaborate through
            the MediVault healthcare ecosystem.
          </p>

          {/* FEATURE BOXES */}

          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-black dark:text-white font-bold mb-2">
                Secure Access
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                OTP protected medical access
              </p>

            </div>

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-black dark:text-white font-bold mb-2">
                Smart Workflow
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Modern healthcare management
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="p-10 md:p-16 flex flex-col justify-center">

          <h2 className="text-5xl font-black text-black dark:text-white mb-3">
            Doctor Login
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Login to access your professional dashboard.
          </p>

          {/* CNIC */}

          <input
            type="text"
            placeholder="17301-1234567-1"
            value={cnic}
            onChange={(e) =>
              setCnic(
                e.target.value
              )
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* PASSWORD */}

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-pink-400 text-black dark:text-white p-5 rounded-2xl mb-6 outline-none transition-all duration-300"
          />

          {/* LOGIN BUTTON */}

          <button
            onClick={loginDoctor}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-purple-500/20"
          >
            Access Doctor Portal
          </button>

          {/* MESSAGE */}

          {
            message && (

              <div className="mt-6 bg-pink-500/10 border border-pink-400/20 text-pink-500 px-5 py-4 rounded-2xl text-center">
                {message}
              </div>

            )
          }

          {/* BACK */}

          <button
            onClick={() =>
              window.location.reload()
            }
            className="mt-6 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all"
          >
            ← Back To Home
          </button>

        </div>

      </div>

    </div>
  );
}

export default DoctorLogin;