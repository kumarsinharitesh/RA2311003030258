"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Box, CircularProgress, MenuItem, Select, FormControl, InputLabel, Button } from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../services/api";
import { useReadNotifications } from "../hooks/useReadNotifications";
import { Notification } from "../utils/priority";
import { Log } from "../utils/logger";

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [type, setType] = useState<string>("All");
  const { isRead, markAsRead } = useReadNotifications();

  const loadData = async (currentPage: number, currentType: string) => {
    setLoading(true);
    const data = await fetchNotifications(10, currentPage, currentType);
    setNotifications(data);
    setLoading(false);
  };

  useEffect(() => {
    Log("frontend", "info", "page", "User visited All Notifications page");
    loadData(page, type);
  }, [page, type]);

  const handleTypeChange = (event: any) => {
    const newType = event.target.value as string;
    setType(newType);
    setPage(1); // Reset page on filter change
    Log("frontend", "info", "component", `User filtered notifications by ${newType}`);
  };

  const handleMarkRead = (id: string) => {
    if (!isRead(id)) {
      markAsRead(id);
      Log("frontend", "debug", "state", `Marked notification ${id} as read`);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1e293b" }}>
          All Notifications
        </Typography>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Filter by Type</InputLabel>
          <Select value={type} label="Filter by Type" onChange={handleTypeChange}>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Typography sx={{ textAlign: "center", color: "text.secondary", mt: 5 }}>
          No notifications found.
        </Typography>
      ) : (
        <>
          {notifications.map((notif) => (
            <NotificationCard
              key={notif.ID}
              notification={notif}
              isRead={isRead(notif.ID)}
              onMarkRead={handleMarkRead}
            />
          ))}
          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
            <Button
              variant="outlined"
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
               Previous
            </Button>
            <Typography variant="body1" sx={{ alignSelf: "center" }}>
              Page {page}
            </Typography>
            <Button
              variant="outlined"
              disabled={notifications.length < 10}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
}
