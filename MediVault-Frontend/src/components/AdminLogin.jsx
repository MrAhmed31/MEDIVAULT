import { useState } from "react";

function AdminLogin({
  onLogin,
  onBack
}) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [message, setMessage] =
    useState("");

  const loginAdmin = () => {

    if (
      username === "medivaultadmin" &&
      password === "admin123"
    ) {

      setMessage("");

      onLogin();

    } else {

      setMessage(
        "Invalid admin credentials"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#030712] overflow-hidden relative flex items-center justify-center px-6 py-10 transition-all duration-500">

      {/* GRID */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* GLOW EFFECTS */}

      <div className="absolute top-[-120px] left-[-120px] w-[220px] h-[220px] bg-red-500/20 blur-xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[220px] h-[220px] bg-orange-500/20 blur-xl rounded-full" />

      {/* MAIN CARD */}

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[40px] border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-md shadow-2xl">

        {/* LEFT SECTION */}

        <div className="hidden lg:flex flex-col justify-center p-14 border-r border-gray-200 dark:border-white/10 bg-gradient-to-br from-red-500/10 to-orange-500/10">

          <div className="inline-flex w-fit px-4 py-2 rounded-full bg-red-500/10 border border-red-400/20 text-red-400 text-sm mb-8">
            System Administrator Access
          </div>

          <h1 className="text-6xl font-black leading-tight mb-8 text-gray-900 dark:text-white">
            Control
            <br />
            Center
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Access the MediVault administration
            panel to manage users,
            verify doctors,
            monitor appointments,
            supervise records,
            and maintain platform security.
          </p>

          {/* FEATURE BOXES */}

          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-gray-900 dark:text-white font-bold mb-2">
                Full Control
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Manage the entire ecosystem
              </p>

            </div>

            <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5">

              <h3 className="text-gray-900 dark:text-white font-bold mb-2">
                Security Monitoring
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Supervise healthcare operations
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="p-10 md:p-16 flex flex-col justify-center">

          <h2 className="text-5xl font-black text-gray-900 dark:text-white mb-3">
            Admin Access
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-10">
            Secure administrator authentication required.
          </p>

          {/* USERNAME */}

          <input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) =>
              setUsername(
                e.target.value
              )
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-red-400 text-gray-900 dark:text-white p-5 rounded-2xl mb-5 outline-none transition-all duration-300"
          />

          {/* PASSWORD */}

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 focus:border-red-400 text-gray-900 dark:text-white p-5 rounded-2xl mb-6 outline-none transition-all duration-300"
          />

          {/* BUTTON */}

          <button
            onClick={loginAdmin}
            className="w-full bg-gradient-to-r from-red-500 to-orange-600 text-white py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-red-500/20"
          >
            Access Admin Panel
          </button>

          {/* MESSAGE */}

          {
            message && (

              <p className="text-red-500 mt-6 text-center font-medium">
                {message}
              </p>

            )
          }

          {/* BACK */}

          <button
            onClick={() => {

              if (onBack)
              {
                onBack();
              }
              else
              {
                window.location.reload();
              }

            }}
            className="mt-6 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all"
          >
            ← Back To Home
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;