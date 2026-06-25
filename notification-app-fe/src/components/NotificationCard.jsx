import {
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

export function NotificationCard({ notification }) {
  const chipColor =
    notification.Type === "Placement"
      ? "success"
      : notification.Type === "Result"
      ? "primary"
      : "warning";

  return (
    <Card
      elevation={3}
      sx={{
        mb: 2,
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.01)",
        },
      }}
    >
      <CardContent>
        <Chip
          label={notification.Type}
          color={chipColor}
          size="small"
        />

        <Typography
          variant="h6"
          mt={2}
          fontWeight="bold"
        >
          {notification.Message}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          mt={1}
        >
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}