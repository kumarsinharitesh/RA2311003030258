"use client";

import { Card, CardContent, Typography, Box, Chip, Avatar } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import EventIcon from "@mui/icons-material/Event";
import { Notification, NotificationType } from "../utils/priority";
import { formatDistanceToNow } from "date-fns";

interface Props {
  notification: Notification;
  isRead: boolean;
  onMarkRead: (id: string) => void;
}

const getTypeConfig = (type: NotificationType) => {
  switch (type) {
    case "Placement":
      return { color: "#4caf50", icon: <WorkIcon />, label: "Placement" };
    case "Result":
      return { color: "#2196f3", icon: <EmojiEventsIcon />, label: "Result" };
    case "Event":
      return { color: "#ff9800", icon: <EventIcon />, label: "Event" };
    default:
      return { color: "#9e9e9e", icon: <EventIcon />, label: "Unknown" };
  }
};

export default function NotificationCard({ notification, isRead, onMarkRead }: Props) {
  const config = getTypeConfig(notification.Type);

  return (
    <Card
      onClick={() => onMarkRead(notification.ID)}
      elevation={isRead ? 1 : 4}
      sx={{
        mb: 2,
        cursor: "pointer",
        transition: "0.2s",
        borderLeft: `6px solid ${config.color}`,
        backgroundColor: isRead ? "#ffffff" : "#f0f7ff",
        "&:hover": { transform: "translateY(-2px)", boxShadow: 6 },
      }}
    >
      <CardContent sx={{ pb: "16px !important" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar sx={{ bgcolor: config.color, width: 32, height: 32 }}>
              {config.icon}
            </Avatar>
            <Chip
              label={config.label}
              size="small"
              sx={{ backgroundColor: `${config.color}20`, color: config.color, fontWeight: "bold" }}
            />
          </Box>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {formatDistanceToNow(new Date(notification.Timestamp), { addSuffix: true })}
          </Typography>
        </Box>
        <Typography
          variant="body1"
          sx={{ fontWeight: isRead ? "normal" : "bold", color: "#334155" }}
        >
          {notification.Message}
        </Typography>
        {!isRead && (
          <Box sx={{ mt: 1 }}>
            <Chip label="New" size="small" color="error" sx={{ height: 20, fontSize: "0.7rem" }} />
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
