import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNotifications() {
      try {
        setLoading(true);

        const data = await fetchNotifications();

        const priority = {
          Placement: 3,
          Result: 2,
          Event: 1,
        };

        const sortedNotifications = [...data.notifications].sort((a, b) => {
          if (priority[a.Type] !== priority[b.Type]) {
            return priority[b.Type] - priority[a.Type];
          }

          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setNotifications(sortedNotifications);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();
  }, []);

  return {
    notifications,
    loading,
    error,
  };
}