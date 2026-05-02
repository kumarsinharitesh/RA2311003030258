"use client";

import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import InboxIcon from "@mui/icons-material/Inbox";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  return (
    <AppBar position="static" sx={{ backgroundColor: "#0f766e", paddingX: 2 }}>
      <Toolbar>
        <NotificationsActiveIcon sx={{ mr: 2, color: "#a5f3fc" }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: "bold", letterSpacing: 1 }}>
          Campus Hiring Evax
        </Typography>
        <Box sx={{ display: "flex", gap: { xs: 1, sm: 2 } }}>
          <Link href="/" passHref>
            <Button
              sx={{
                color: "white",
                borderBottom: pathname === "/" ? "2px solid #a5f3fc" : "none",
                borderRadius: 0,
                display: { xs: "none", sm: "block" }
              }}
            >
              Home
            </Button>
          </Link>
          <Link href="/notifications" passHref>
            <Button
              startIcon={<NotificationsActiveIcon />}
              sx={{
                color: "white",
                borderBottom: pathname === "/notifications" ? "2px solid #a5f3fc" : "none",
                borderRadius: 0,
              }}
            >
              Feed
            </Button>
          </Link>
          <Link href="/priority" passHref>
            <Button
              startIcon={<InboxIcon />}
              sx={{
                color: "white",
                borderBottom: pathname === "/priority" ? "2px solid #a5f3fc" : "none",
                borderRadius: 0,
              }}
            >
              Priority
            </Button>
          </Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
