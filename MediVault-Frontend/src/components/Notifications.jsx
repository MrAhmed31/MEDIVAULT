import { useEffect, useState } from "react";
import axios from "axios";

function Notifications({ userId }) {

  const [notifications,
    setNotifications] =
    useState([]);

  useEffect(() => {

    fetchNotifications();

    const interval = setInterval(
      () => {

        fetchNotifications();

      },
      5000
    );

    return () =>
      clearInterval(interval);

  }, []);

  const fetchNotifications =
    async () => {

      try {

        const response =
          await axios.get(
            `http://localhost:5288/api/Notification/${userId}`
          );

        setNotifications(
          response.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  const markAsRead =
    async (id) => {

      try {

        await axios.put(
          `http://localhost:5288/api/Notification/mark-read/${id}`
        );

        fetchNotifications();

      } catch (error) {

        console.log(error);
      }
    };

  const unreadCount =
    notifications.filter(
      x => !x.isRead
    ).length;

  return (

    <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shadow-xl rounded-[30px] p-6 mb-8 backdrop-blur-xl transition-all duration-500">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-black text-blue-600 dark:text-cyan-300">
          🔔 Notifications
        </h2>

        <div className="bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
          {unreadCount}
        </div>

      </div>

      {/* NOTIFICATIONS */}

      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">

        {
          notifications.length === 0 && (

            <div className="bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5 text-gray-500 dark:text-gray-400">
              No notifications yet
            </div>

          )
        }

        {
          notifications.map(
            (notification) => (

            <div
              key={notification.id}
              className={`rounded-2xl p-5 border transition-all duration-300 ${
                notification.isRead

                ? "bg-gray-100 dark:bg-black/20 border-gray-200 dark:border-white/10"

                : "bg-blue-50 dark:bg-cyan-500/10 border-blue-300 dark:border-cyan-400/20"
              }`}
            >

              <div className="flex justify-between items-start gap-4">

                <div>

                  <p className="text-gray-800 dark:text-white font-semibold leading-relaxed">
                    {notification.message}
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {
                      new Date(
                        notification.createdAt
                      ).toLocaleString()
                    }
                  </p>

                </div>

                {
                  !notification.isRead && (

                    <button
                      onClick={() =>
                        markAsRead(
                          notification.id
                        )
                      }
                      className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg whitespace-nowrap"
                    >
                      Mark Read
                    </button>

                  )
                }

              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Notifications;