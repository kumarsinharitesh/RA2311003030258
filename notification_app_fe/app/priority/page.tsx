"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Box, CircularProgress, Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../services/api";
import { useReadNotifications } from "../hooks/useReadNotifications";
import { Notification, getTopPriorityNotifications } from "../utils/priority";
import { Log } from "../utils/logger";

export default function PriorityInbox() {
  const [priorityNotifications, setPriorityNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [topN, setTopN] = useState<number>(10);
  const { isRead, markAsRead } = useReadNotifications();

  useEffect(() => {
    Log("frontend", "info", "page", "User visited Priority Inbox page");
    const loadPriorityData = async () => {
      setLoading(true);
      // Fetch notifications. API limits to max 10 per request.
      const data = await fetchNotifications(10, 1);
      
      const topData = getTopPriorityNotifications(data, topN);
      setPriorityNotifications(topData);
      setLoading(false);
    };

    loadPriorityData();
  }, [topN]);

  const handleMarkRead = (id: string) => {
    if (!isRead(id)) {
      markAsRead(id);
      Log("frontend", "debug", "state", `Marked priority notification ${id} as read`);
    }
  };

  const handleTopNChange = (event: any) => {
    const value = parseInt(event.target.value, 10);
    setTopN(value);
    Log("frontend", "info", "component", `User changed priority limit to ${value}`);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1e293b" }}>
            Priority Inbox
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Most critical updates based on weight and recency.
          </Typography>
        </Box>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Top N</InputLabel>
          <Select value={topN} label="Top N" onChange={handleTopNChange}>
            <MenuItem value={5}>Top 5</MenuItem>
            <MenuItem value={10}>Top 10</MenuItem>
            <MenuItem value={15}>Top 15</MenuItem>
            <MenuItem value={20}>Top 20</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <CircularProgress />
        </Box>
      ) : priorityNotifications.length === 0 ? (
        <Typography sx={{ textAlign: "center", color: "text.secondary", mt: 5 }}>
          No priority notifications found.
        </Typography>
      ) : (
        <Box>
          {priorityNotifications.map((notif) => (
            <NotificationCard
              key={notif.ID}
              notification={notif}
              isRead={isRead(notif.ID)}
              onMarkRead={handleMarkRead}
            />
          ))}
        </Box>
      )}
    </Container>
  );
}
