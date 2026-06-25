const BASE_URL ="/evaluation-service";

const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

export async function fetchNotifications() {
  const response = await fetch(`${BASE_URL}/notifications`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch notifications");
  }

  const data = await response.json();

  // Handle both possible API response formats
  if (Array.isArray(data)) {
    return {
      notifications: data,
    };
  }

  return {
    notifications: data.notifications || [],
  };
}