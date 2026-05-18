import { useState } from "react";
import axios from "axios";

function GuestDoctorAccess({
  setStep,
  setUser,
  setAccessToken,
  setRole
}) {

  const [doctorName, setDoctorName] = useState("");

  const [hospitalName, setHospitalName] = useState("");

  const [specialization, setSpecialization] = useState("");

  const [cnic, setCnic] = useState("");

  const [otp, setOtp] = useState("");

  const [guestStep, setGuestStep] = useState(1);

  const [message, setMessage] = useState("");

  const requestOtp = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5288/api/Auth/login",
        {
          cnic: cnic
        }
      );

      setMessage(response.data.message);

      setGuestStep(2);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Request failed"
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
        doctorName: doctorName,
        hospitalName: hospitalName,
        specialization: specialization
      }
    );

    setMessage(response.data.message);

    

    console.log(cnic);

localStorage.setItem(
  "guestPatientCnic",
  cnic.trim()
);

    setStep(10);

  } catch (error) {

    setMessage(
      error.response?.data?.message ||
      "OTP verification failed"
    );
  }
};

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#030712] overflow-hidden relative flex items-center justify-center px-6 py-10 transition-all duration-500">

      {/* GRID */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* GLOW */}

      <div className="absolute top-[-120px] left-[-120px] w-[220px] h-[220px] bg-orange-500/20 blur-xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[220px] h-[220px] bg-yellow-500/20 blur-xl rounded-full" />

      {/* MAIN CARD */}

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[40px] border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-md shadow-2xl">

        {/* LEFT */}

        <div className="hidden lg:flex flex-col justify-center p-14 border-r border-gray-200 dark:border-white/10 bg-gradient-to-br from-orange-500/10 to-yellow-500/10">

          <div className="inline-flex w-fit px-4 py-2 rounded-full bg-orange-500/10 border border-orange-400/20 text-orange-500 dark:text-orange-300 text-sm mb-8">
            Emergency Healthcare Access
          </div>

          <h1 className="text-6xl font-black leading-tight mb-8 text-black dark:text-white">
            Guest
            <br />
            Doctor Access
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Temporary healthcare access
            for emergency consultations,
            visiting doctors,
            and external specialists
            through secure OTP verification.
          </p>

        </div>

        {/* RIGHT */}

        <div className="p-10 md:p-16 flex flex-col justify-center">

          {
            guestStep === 1 && (

              <>

                <h2 className="text-5xl font-black text-black dark:text-white mb-3">
                  Request Access
                </h2>

                <p className="text-gray-600 dark:text-gray-400 mb-10">
                  Fill in doctor and patient information.
                </p>

                <input
                  type="text"
                  placeholder="Doctor Name"
                  value={doctorName}
                  onChange={(e) =>
                    setDoctorName(e.target.value)
                  }
                  className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-orange-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none"
                />

                <input
                  type="text"
                  placeholder="Hospital Name"
                  value={hospitalName}
                  onChange={(e) =>
                    setHospitalName(e.target.value)
                  }
                  className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-orange-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none"
                />

                <input
                  type="text"
                  placeholder="Specialization"
                  value={specialization}
                  onChange={(e) =>
                    setSpecialization(e.target.value)
                  }
                  className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-orange-400 text-black dark:text-white p-5 rounded-2xl mb-5 outline-none"
                />

                <input
                  type="text"
                  placeholder="17301-1234567-1"
                  value={cnic}
                  onChange={(e) =>
                    setCnic(e.target.value)
                  }
                  className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-orange-400 text-black dark:text-white p-5 rounded-2xl mb-6 outline-none"
                />

                <button
                  onClick={requestOtp}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-5 rounded-2xl font-bold text-lg"
                >
                  Request OTP Access
                </button>

              </>

            )
          }

          {
            guestStep === 2 && (

              <>

                <h2 className="text-5xl font-black text-black dark:text-white mb-3">
                  Verify OTP
                </h2>

                <p className="text-gray-600 dark:text-gray-400 mb-10">
                  Enter the secure OTP sent to patient email.
                </p>

                <input
                  type="text"
                  placeholder="••••••"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value)
                  }
                  className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-green-400 text-black dark:text-white text-center tracking-[10px] text-2xl p-5 rounded-2xl mb-6 outline-none"
                />

                <button
                  onClick={verifyOtp}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-5 rounded-2xl font-bold text-lg"
                >
                  Verify & Continue
                </button>

              </>

            )
          }

          {
            message && (

              <div className="mt-6 bg-orange-500/10 border border-orange-400/20 text-orange-500 px-5 py-4 rounded-2xl text-center">
                {message}
              </div>

            )
          }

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

export default GuestDoctorAccess;