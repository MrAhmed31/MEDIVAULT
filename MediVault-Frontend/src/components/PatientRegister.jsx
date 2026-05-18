import { useState } from "react";
import axios from "axios";

function PatientRegister() {

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [cnic, setCnic] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const registerPatient = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5288/api/Auth/register",
        {
          fullName,
          email,
          cnic,
          password,
          role: "Patient"
        }
      );

      setMessage(response.data.message);

      setFullName("");
      setEmail("");
      setCnic("");
      setPassword("");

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

      {/* GLOW */}

      <div className="absolute top-[-120px] left-[-120px] w-[220px] h-[220px] bg-cyan-500/20 blur-xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[220px] h-[220px] bg-blue-500/20 blur-xl rounded-full" />

      {/* MAIN CARD */}

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[40px] border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-md shadow-2xl">

        {/* LEFT SECTION */}

        <div className="hidden lg:flex flex-col justify-center p-14 border-r border-gray-200 dark:border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">

          <div className="inline-flex w-fit px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-500 dark:text-cyan-300 text-sm mb-8">
            Patient Healthcare Access
          </div>

          <h1 className="text-6xl font-black leading-tight mb-8 text-black dark:text-white">
            Create
            <br />
            Account
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Join MediVault to securely manage
            your healthcare records,
            appointments,
            prescriptions,
            and doctor interactions
            in one protected ecosystem.
          </p>

          {/* FEATURE CARDS */}

          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-black dark:text-white font-bold mb-2">
                Secure Records
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Encrypted medical storage
              </p>

            </div>

            <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-black dark:text-white font-bold mb-2">
                Smart Access
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                OTP-protected doctor access
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="p-10 md:p-16 flex flex-col justify-center">

          <h2 className="text-5xl font-black text-black dark:text-white mb-3">
            Patient Registration
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Create your secure healthcare account.
          </p>

          {/* FULL NAME */}

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) =>
              setFullName(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* EMAIL */}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* CNIC */}

          <input
            type="text"
            placeholder="17301-1234567-1"
            value={cnic}
            onChange={(e) =>
              setCnic(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* PASSWORD */}

          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-cyan-400 text-black dark:text-white p-5 rounded-2xl mb-6 outline-none transition-all duration-300"
          />

          {/* BUTTON */}

          <button
            onClick={registerPatient}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-cyan-500/20"
          >
            Create Patient Account
          </button>

          {/* MESSAGE */}

          {
            message && (

              <div className="mt-6 bg-cyan-500/10 border border-cyan-400/20 text-cyan-500 dark:text-cyan-300 px-5 py-4 rounded-2xl text-center">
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

export default PatientRegister;