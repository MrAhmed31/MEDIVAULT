// MediVaultLanding.jsx

import { motion } from "framer-motion";

import {
  Moon,
  Sun,
  Shield,
  Activity,
  HeartPulse
} from "lucide-react";

export default function MediVaultLanding({

  theme,
  setTheme,

  onPatientLogin,
  onPatientRegister,

  onDoctorLogin,
  onDoctorRegister,

  onGuestAccess,
  onAdminAccess

}) {

  const isDark =
    theme === "dark";

  const toggleTheme = () => {

    const newTheme =
      isDark
        ? "light"
        : "dark";

    setTheme(newTheme);

    localStorage.setItem(
      "theme",
      newTheme
    );

    if (newTheme === "dark")
    {
      document.documentElement
        .classList.add("dark");
    }
    else
    {
      document.documentElement
        .classList.remove("dark");
    }
  };

  return (

    <div className="min-h-screen overflow-hidden relative transition-all duration-500 bg-[#f4f7fb] text-black dark:bg-[#030712] dark:text-white">

      {/* GRID */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* BLOBS */}

      <motion.div

        animate={{
          x: [0, 40, 0],
          y: [0, -40, 0]
        }}

        transition={{
          duration: 18,
          repeat: Infinity
        }}

        className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-cyan-500/20 blur-3xl rounded-full"
      />

      <motion.div

        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0]
        }}

        transition={{
          duration: 22,
          repeat: Infinity
        }}

        className="absolute bottom-[-140px] right-[-120px] w-[350px] h-[350px] bg-blue-500/20 blur-3xl rounded-full"
      />

      {/* NAVBAR */}

      <nav className="relative z-20 flex items-center justify-between px-8 md:px-16 py-8">

        {/* LOGO */}

        <div>

          <motion.h1

            initial={{
              opacity: 0,
              y: -20
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            transition={{
              duration: 0.7
            }}

            className="text-4xl font-black tracking-tight"

          >

            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              MediVault
            </span>

          </motion.h1>

          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Next Generation Healthcare
          </p>

        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">

          {/* THEME BUTTON */}

          <button

            onClick={toggleTheme}

            className="w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 bg-white border-gray-200 hover:bg-gray-100 shadow-lg dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 dark:shadow-none"

          >

            {
              isDark
                ? (
                  <Sun
                    size={24}
                    className="text-yellow-300"
                  />
                )
                : (
                  <Moon
                    size={24}
                    className="text-blue-700"
                  />
                )
            }

          </button>

          {/* ADMIN */}

          <button

            onClick={onAdminAccess}

            className="px-6 py-3 rounded-2xl font-semibold transition-all duration-300 bg-white border border-gray-200 hover:bg-gray-100 shadow-lg dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 dark:shadow-none"

          >

            Admin Access

          </button>

        </div>

      </nav>

      {/* HERO */}

      <section className="relative z-10 px-8 md:px-16 pt-10 pb-24">

        <div className="max-w-5xl mx-auto text-center">

          {/* BADGE */}

          <motion.div

            initial={{
              opacity: 0,
              y: 20
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            transition={{
              duration: 0.8
            }}

            className="inline-flex items-center gap-2 px-6 py-3 rounded-full backdrop-blur-xl border mb-8 bg-cyan-100 border-cyan-200 text-cyan-700 dark:bg-cyan-500/10 dark:border-cyan-400/20 dark:text-cyan-300"

          >

            <Shield size={18} />

            Developed by biggest developers in the world Muhammad Ahmed Khan

          </motion.div>

          {/* TITLE */}

          <motion.h1

            initial={{
              opacity: 0,
              y: 30
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            transition={{
              duration: 1
            }}

            className="text-6xl md:text-8xl font-black leading-tight tracking-tight"
          >

            Healthcare

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Reimagined
            </span>

          </motion.h1>

          {/* DESC */}

          <motion.p

            initial={{
              opacity: 0
            }}

            animate={{
              opacity: 1
            }}

            transition={{
              delay: 0.4,
              duration: 1
            }}

            className="text-lg md:text-xl max-w-3xl mx-auto mt-10 leading-relaxed text-gray-600 dark:text-gray-400"

          >

            Secure patient records,
            AI-enhanced healthcare workflows,
            encrypted doctor access,
            appointments,
            diagnostics,
            and modern hospital management —
            all in one futuristic platform.

          </motion.p>

        </div>

        {/* FEATURE MINI CARDS */}

        <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">

          {

            [

              {
                icon: <Shield />,
                title: "Military Grade Security"
              },

              {
                icon: <Activity />,
                title: "AI Medical Analytics"
              },

              {
                icon: <HeartPulse />,
                title: "Realtime Healthcare"
              }

            ].map((item, index) => (

              <motion.div

                key={index}

                whileHover={{
                  y: -8
                }}

                className="rounded-3xl p-6 backdrop-blur-xl border bg-white border-gray-200 shadow-lg dark:bg-white/5 dark:border-white/10 dark:shadow-none"

              >

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center mb-5 text-white">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

              </motion.div>

            ))
          }

        </div>

        {/* MAIN PORTALS */}

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mt-20">

          {/* PATIENT */}

          <motion.div

            whileHover={{
              y: -10,
              scale: 1.02
            }}

            className="relative overflow-hidden rounded-[36px] p-10 border backdrop-blur-xl transition-all duration-500 bg-white border-gray-200 shadow-2xl dark:bg-white/5 dark:border-cyan-400/20 dark:shadow-none"

          >

            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-70" />

            <div className="relative z-10">

              <div className="w-24 h-24 rounded-3xl bg-cyan-500/20 border border-cyan-400/20 flex items-center justify-center text-5xl mb-8">
                👤
              </div>

              <h2 className="text-5xl font-black mb-6">
                Patient Portal
              </h2>

              <p className="text-lg leading-relaxed mb-10 text-gray-600 dark:text-gray-400">

                Access encrypted medical records,
                prescriptions,
                appointment scheduling,
                reports,
                and secure OTP-protected healthcare services.

              </p>

              <div className="flex flex-col md:flex-row gap-5">

                <button

                  onClick={onPatientLogin}

                  className="flex-1 py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-lg font-bold text-white hover:scale-[1.03] transition-all duration-300 shadow-2xl shadow-cyan-500/20"
                >

                  Patient Login

                </button>

                <button

                  onClick={onPatientRegister}

                  className="flex-1 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:border dark:border-white/10 dark:hover:bg-white/10"

                >

                  Create Account

                </button>

              </div>

            </div>

          </motion.div>

          {/* DOCTOR */}

          <motion.div

            whileHover={{
              y: -10,
              scale: 1.02
            }}

            className="relative overflow-hidden rounded-[36px] p-10 border backdrop-blur-xl transition-all duration-500 bg-white border-gray-200 shadow-2xl dark:bg-white/5 dark:border-purple-400/20 dark:shadow-none"

          >

            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-70" />

            <div className="relative z-10">

              <div className="w-24 h-24 rounded-3xl bg-purple-500/20 border border-purple-400/20 flex items-center justify-center text-5xl mb-8">
                🩺
              </div>

              <h2 className="text-5xl font-black mb-6">
                Healthcare Provider
              </h2>

              <p className="text-lg leading-relaxed mb-10 text-gray-600 dark:text-gray-400">

                Manage appointments,
                access patient records securely,
                monitor healthcare workflows,
                and use smart AI-powered healthcare management tools.

              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <button

                  onClick={onDoctorLogin}

                  className="py-5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 text-lg font-bold text-white hover:scale-[1.03] transition-all duration-300 shadow-2xl shadow-purple-500/20"
                >

                  Doctor Login

                </button>

                <button

                  onClick={onDoctorRegister}

                  className="py-5 rounded-2xl text-lg font-semibold transition-all duration-300 bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:border dark:border-white/10 dark:hover:bg-white/10"

                >

                  Register Doctor

                </button>

                <button

                  onClick={onGuestAccess}

                  className="md:col-span-2 py-5 rounded-2xl bg-orange-100 border border-orange-200 text-orange-700 text-lg font-semibold hover:bg-orange-200 transition-all duration-300 dark:bg-orange-500/20 dark:border-orange-400/20 dark:text-orange-300 dark:hover:bg-orange-500/30"

                >

                  Guest Doctor Access

                </button>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

    </div>
  );
}