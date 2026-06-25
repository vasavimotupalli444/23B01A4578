import { useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");

  const {
    notifications,
    loading,
    error,
  } = useNotifications();

  const handleFilterChange = (_, newFilter) => {
    if (newFilter !== null) {
      setFilter(newFilter);
    }
  };

  const filteredNotifications = useMemo(() => {
    if (filter === "All") return notifications;

    return notifications.filter(
      (notification) => notification.Type === filter
    );
  }, [notifications, filter]);

  const unreadCount = filteredNotifications.length;

  return (
    <Box
      sx={{
        maxWidth: 800,
        mx: "auto",
        px: 3,
        py: 4,
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        mb={3}
      >
        <Badge
          badgeContent={unreadCount}
          color="primary"
          max={99}
        >
          <NotificationsIcon fontSize="large" />
        </Badge>

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <NotificationFilter
        value={filter}
        onChange={handleFilterChange}
      />

      {loading && (
        <Box
          display="flex"
          justifyContent="center"
          mt={5}
        >
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">
          Failed to load notifications: {error}
        </Alert>
      )}

      {!loading &&
        !error &&
        filteredNotifications.length === 0 && (
          <Alert severity="info">
            No notifications found.
          </Alert>
        )}

      {!loading &&
        !error &&
        filteredNotifications.length > 0 && (
          <Stack spacing={2} mt={3}>
            {filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.ID}
                notification={notification}
              />
            ))}
          </Stack>
        )}
    </Box>
  );
}