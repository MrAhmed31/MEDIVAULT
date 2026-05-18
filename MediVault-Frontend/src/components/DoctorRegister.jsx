import { useState } from "react";
import axios from "axios";

function DoctorRegister() {

  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [cnic, setCnic] = useState("");

  const [password, setPassword] = useState("");

  const [hospitalName, setHospitalName] = useState("");

  const [specialization, setSpecialization] = useState("");

  const [licenseNumber, setLicenseNumber] = useState("");

  const [message, setMessage] = useState("");

  const registerDoctor = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5288/api/Auth/register",
        {
          fullName: fullName,

          email: email,

          cnic: cnic,

          password: password,

          role: "Doctor",

          hospitalName: hospitalName,

          specialization: specialization,

          licenseNumber: licenseNumber
        }
      );

      setMessage(response.data.message);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Registration failed"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#030712] overflow-hidden relative flex items-center justify-center px-6 py-10 transition-all duration-500">

      {/* GRID */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* GLOW EFFECTS */}

      <div className="absolute top-[-120px] left-[-120px] w-[220px] h-[220px] bg-purple-500/20 blur-xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[220px] h-[220px] bg-pink-500/20 blur-xl rounded-full" />

      {/* MAIN CONTAINER */}

      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[40px] border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-md shadow-2xl">

        {/* LEFT PANEL */}

        <div className="hidden lg:flex flex-col justify-center p-14 border-r border-gray-200 dark:border-white/10 bg-gradient-to-br from-purple-500/10 to-pink-500/10">

          <div className="inline-flex w-fit px-4 py-2 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-500 dark:text-purple-300 text-sm mb-8">
            Professional Healthcare Network
          </div>

          <h1 className="text-6xl font-black leading-tight mb-8 text-black dark:text-white">
            Doctor
            <br />
            Registration
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Join MediVault as a verified
            healthcare professional and
            securely manage appointments,
            prescriptions,
            medical records,
            and patient interactions.
          </p>

          {/* FEATURE CARDS */}

          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-black dark:text-white font-bold mb-2">
                Verified Access
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Admin-approved healthcare portal
              </p>

            </div>

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-black dark:text-white font-bold mb-2">
                Smart Dashboard
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Manage patients efficiently
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="p-10 md:p-16 flex flex-col justify-center">

          <h2 className="text-5xl font-black text-black dark:text-white mb-3">
            Create Doctor Account
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Register as a healthcare professional.
          </p>

          {/* FULL NAME */}

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) =>
              setFullName(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* EMAIL */}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* CNIC */}

          <input
            type="text"
            placeholder="17301-1234567-1"
            value={cnic}
            onChange={(e) =>
              setCnic(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* PASSWORD */}

          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* HOSPITAL */}

          <input
            type="text"
            placeholder="Hospital Name"
            value={hospitalName}
            onChange={(e) =>
              setHospitalName(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* SPECIALIZATION */}

          <input
            type="text"
            placeholder="Specialization"
            value={specialization}
            onChange={(e) =>
              setSpecialization(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* LICENSE */}

          <input
            type="text"
            placeholder="License Number"
            value={licenseNumber}
            onChange={(e) =>
              setLicenseNumber(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-purple-400 text-black dark:text-white p-5 rounded-2xl mb-6 outline-none transition-all duration-300"
          />

          {/* BUTTON */}

          <button
            onClick={registerDoctor}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-purple-500/20"
          >
            Register Doctor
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

export default DoctorRegister;