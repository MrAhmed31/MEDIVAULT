import {
  useEffect,
  useState
} from "react";

import axios from "axios";

import Dashboard from "./components/Dashboard";
import DoctorDashboard from "./components/DoctorDashboard";
import DoctorRegister from "./components/DoctorRegister";
import DoctorLogin from "./components/DoctorLogin";
import PatientRegister from "./components/PatientRegister";
import AdminDashboard from "./components/AdminDashboard";
import AdminLogin from "./components/AdminLogin";
import GuestDoctorAccess from "./components/GuestDoctorAccess";
import MediVaultLanding from "./components/MediVaultLanding";

function App() {

  const [darkMode, setDarkMode] =
    useState(
      localStorage.getItem("theme")
        ? localStorage.getItem("theme") === "dark"
        : true
    );

  const [role, setRole] =
    useState(
      localStorage.getItem("role") || ""
    );

  const [cnic, setCnic] =
    useState("");

  const [otp, setOtp] =
    useState("");

  const [step, setStep] =
    useState(() => {

      const savedUser =
        localStorage.getItem("user");

      const savedDoctor =
        localStorage.getItem("doctor");

      const savedRole =
        localStorage.getItem("role");

      if (
        savedUser ||
        savedDoctor
      ) {
        return 3;
      }

      if (
        savedRole === "Admin"
      ) {
        return 8;
      }

      return 0;
    });

  const [message, setMessage] =
    useState("");

  const [accessToken,
    setAccessToken] =
    useState(
      localStorage.getItem(
        "accessToken"
      ) || ""
    );

  const [user, setUser] =
    useState(() => {

      const savedUser =
        localStorage.getItem("user");

      return savedUser
        ? JSON.parse(savedUser)
        : null;
    });

  const [doctor, setDoctor] =
    useState(() => {

      const savedDoctor =
        localStorage.getItem("doctor");

      return savedDoctor
        ? JSON.parse(savedDoctor)
        : null;
    });

  const logout = () => {

    localStorage.clear();

    setUser(null);

    setDoctor(null);

    setAccessToken("");

    setRole("");

    setStep(0);
  };

  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add("dark");

      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      document.documentElement.classList.remove("dark");

      localStorage.setItem(
        "theme",
        "light"
      );
    }

  }, [darkMode]);

  useEffect(() => {

    const checkSession =
      setInterval(() => {

        const loginTime =
          localStorage.getItem(
            "loginTime"
          );

        if (!loginTime)
        {
          return;
        }

        const currentTime =
          Date.now();

        const oneHour =
          60 * 60 * 1000;

        if (
          currentTime -
          parseInt(loginTime)
          >
          oneHour
        ) {

          alert(
            "Session expired. Please login again."
          );

          logout();
        }

      }, 5000);

    return () =>
      clearInterval(
        checkSession
      );

  }, []);

  const sendOtp = async () => {

    try {

      const response =
        await axios.post(
          "http://localhost:5288/api/Auth/login",
          {
            cnic: cnic
          }
        );

      setMessage(
        response.data.message
      );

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

      const response =
        await axios.post(
          "http://localhost:5288/api/Auth/verify-otp",
          {
            cnic: cnic,
            otp: otp
          }
        );

      setUser(
        response.data.user
      );

      setAccessToken(
        response.data.accessToken
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          response.data.user
        )
      );

      localStorage.setItem(
        "role",
        "Patient"
      );

      localStorage.setItem(
        "accessToken",
        response.data.accessToken
      );

      localStorage.setItem(
        "loginTime",
        Date.now()
      );

      setRole("Patient");

      setStep(3);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Invalid OTP"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#030712] transition-all duration-500">

      {/* LANDING PAGE */}

      {
        step === 0 && (

          <MediVaultLanding

            theme={
              darkMode
                ? "dark"
                : "light"
            }

            setTheme={(value) => {
              setDarkMode(
                value === "dark"
              );
            }}

            onPatientLogin={() => {
              setRole("Patient");
              setStep(1);
            }}

            onPatientRegister={() => {
              setStep(6);
            }}

            onDoctorLogin={() => {
              setStep(5);
            }}

            onDoctorRegister={() => {
              setStep(4);
            }}

            onGuestAccess={() => {
              setStep(9);
            }}

            onAdminAccess={() => {
              setStep(7);
            }}

          />

        )
      }

      {/* PATIENT LOGIN */}

      {
        step === 1 && (

          <div className="min-h-screen bg-gray-100 dark:bg-[#030712] flex items-center justify-center px-6 transition-all duration-500">

            <div className="w-full max-w-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-10 shadow-2xl">

              <h1 className="text-4xl font-black text-black dark:text-white mb-4">
                Patient Login
              </h1>

              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Enter your CNIC to continue securely.
              </p>

              <input
                type="text"
                placeholder="17301-1234567-1"
                value={cnic}
                onChange={(e) =>
                  setCnic(
                    e.target.value
                  )
                }
                className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-black dark:text-white p-5 rounded-2xl mb-6 outline-none"
              />

              <button
                onClick={sendOtp}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-5 rounded-2xl font-bold text-lg"
              >
                Send OTP
              </button>

              {
                message && (

                  <p className="text-cyan-500 dark:text-cyan-300 mt-6 text-center">
                    {message}
                  </p>

                )
              }

              <button
                onClick={() =>
                  setStep(0)
                }
                className="mt-6 text-gray-600 dark:text-gray-400"
              >
                ← Back To Home
              </button>

            </div>

          </div>

        )
      }

      {/* OTP SCREEN */}

      {
        step === 2 && (

          <div className="min-h-screen bg-gray-100 dark:bg-[#030712] flex items-center justify-center px-6 transition-all duration-500">

            <div className="w-full max-w-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[30px] p-10 shadow-2xl">

              <h1 className="text-4xl font-black text-black dark:text-white mb-4">
                Verify OTP
              </h1>

              <input
                type="text"
                placeholder="••••••"
                value={otp}
                onChange={(e) =>
                  setOtp(
                    e.target.value
                  )
                }
                className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 text-black dark:text-white text-center tracking-[10px] text-2xl p-5 rounded-2xl mb-6 outline-none"
              />

              <button
                onClick={verifyOtp}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-5 rounded-2xl font-bold text-lg"
              >
                Verify OTP
              </button>

            </div>

          </div>

        )
      }

      {/* PATIENT DASHBOARD */}

      {
        step === 3 &&
        role === "Patient" &&
        user && (

          <Dashboard
            user={user}
            accessToken={accessToken}
          />

        )
      }

      {/* DOCTOR DASHBOARD */}

      {
        step === 3 &&
        role === "Doctor" &&
        doctor && (

          <DoctorDashboard
            doctor={doctor}
          />

        )
      }

      {/* DOCTOR REGISTER */}

      {
        step === 4 && (
          <DoctorRegister />
        )
      }

      {/* DOCTOR LOGIN */}

      {
        step === 5 && (

          <DoctorLogin
            onLogin={(doctorData) => {

              setDoctor(
                doctorData
              );

              localStorage.setItem(
                "doctor",
                JSON.stringify(
                  doctorData
                )
              );

              localStorage.setItem(
                "role",
                "Doctor"
              );

              localStorage.setItem(
                "loginTime",
                Date.now()
              );

              setRole("Doctor");

              setStep(3);
            }}
          />

        )
      }

      {/* PATIENT REGISTER */}

      {
        step === 6 && (
          <PatientRegister />
        )
      }

      {/* ADMIN LOGIN */}

      {
        step === 7 && (

          <AdminLogin
            onLogin={() => {

              localStorage.setItem(
                "role",
                "Admin"
              );

              localStorage.setItem(
                "loginTime",
                Date.now()
              );

              setRole("Admin");

              setStep(8);
            }}
          />

        )
      }

      {/* ADMIN DASHBOARD */}

      {
        step === 8 && (
          <AdminDashboard />
        )
      }

           {/* GUEST ACCESS */}

      {
        step === 9 && (
          <GuestDoctorAccess
            setStep={setStep}
            setRole={setRole}
            setDoctor={setDoctor}
          />
        )
      }

      {/* GUEST PATIENT ACCESS */}

      {
       step === 10 && (

  <Dashboard
    user={{
      id: 0,
      cnic: localStorage.getItem(
        "guestPatientCnic"
      ),
      fullName: "Guest Doctor",
      role: "GuestDoctor"
    }}
    accessToken={null}
  />

)
      }

    </div>
  );
}

export default App;