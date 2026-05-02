"use client";

import { Box, Typography, Button, Container, Grid, Card, CardContent } from "@mui/material";
import { LocalHospital, NotificationsActive, PriorityHigh, Security } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { Log } from "./utils/logger";
import { useEffect } from "react";

export default function LandingPage() {
  const router = useRouter();

  useEffect(() => {
    Log("frontend", "info", "page", "User visited Medical Landing Page");
  }, []);

  const handleGetStarted = () => {
    Log("frontend", "info", "component", "User clicked Get Started on Landing Page");
    router.push("/notifications");
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "#f8fafc" }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0f766e 0%, #0369a1 100%)",
          color: "white",
          pt: { xs: 10, md: 15 },
          pb: { xs: 10, md: 15 },
          textAlign: "center",
          px: 2,
        }}
      >
        <Container maxWidth="lg">
          <LocalHospital sx={{ fontSize: 60, mb: 2, color: "#a5f3fc" }} />
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 3,
              fontSize: { xs: "2.5rem", md: "4rem" },
              letterSpacing: "-0.02em",
            }}
          >
            Campus Hiring Evax
          </Typography>
          <Typography
            variant="h5"
            sx={{
              mb: 5,
              opacity: 0.9,
              fontWeight: 400,
              maxWidth: "800px",
              mx: "auto",
              fontSize: { xs: "1.2rem", md: "1.5rem" },
              fontStyle: "italic"
            }}
          >
            &mdash; make hiring easy
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={handleGetStarted}
            sx={{
              bgcolor: "white",
              color: "#0f766e",
              fontWeight: "bold",
              fontSize: "1.1rem",
              px: 4,
              py: 1.5,
              borderRadius: "50px",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#f1f5f9",
              },
            }}
          >
            View My Notifications
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 }, flexGrow: 1 }}>
        <Typography
          variant="h3"
          align="center"
          sx={{ fontWeight: 700, mb: 8, color: "#1e293b", fontSize: { xs: "2rem", md: "2.5rem" } }}
        >
          Why Choose Our Platform?
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
          }}
        >
          {/* Feature 1 */}
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 4,
              bgcolor: "white",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              transition: "transform 0.2s",
              "&:hover": { transform: "translateY(-5px)" },
            }}
          >
            <CardContent sx={{ p: 4, textAlign: "center" }}>
              <Box
                sx={{
                  bgcolor: "#e0f2fe",
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <NotificationsActive sx={{ fontSize: 32, color: "#0284c7" }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#0f172a" }}>
                Real-Time Updates
              </Typography>
              <Typography variant="body1" sx={{ color: "#64748b" }}>
                Instantly receive the latest campus news regarding placements, exam results, and upcoming events.
              </Typography>
            </CardContent>
          </Card>

          {/* Feature 2 */}
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 4,
              bgcolor: "white",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              transition: "transform 0.2s",
              "&:hover": { transform: "translateY(-5px)" },
            }}
          >
            <CardContent sx={{ p: 4, textAlign: "center" }}>
              <Box
                sx={{
                  bgcolor: "#ecfdf5",
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <PriorityHigh sx={{ fontSize: 32, color: "#059669" }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#0f172a" }}>
                Intelligent Priority
              </Typography>
              <Typography variant="body1" sx={{ color: "#64748b" }}>
                Our Priority Inbox automatically bubbles up the most critical notifications using a custom Min-Heap algorithm.
              </Typography>
            </CardContent>
          </Card>

          {/* Feature 3 */}
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 4,
              bgcolor: "white",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              transition: "transform 0.2s",
              "&:hover": { transform: "translateY(-5px)" },
            }}
          >
            <CardContent sx={{ p: 4, textAlign: "center" }}>
              <Box
                sx={{
                  bgcolor: "#f3e8ff",
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <Security sx={{ fontSize: 32, color: "#7e22ce" }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#0f172a" }}>
                Secure Logging
              </Typography>
              <Typography variant="body1" sx={{ color: "#64748b" }}>
                Enterprise-grade logging middleware ensures every action is tracked securely to the evaluation server.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: "#0f172a", color: "white", py: 4, textAlign: "center" }}>
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          &copy; {new Date().getFullYear()} Campus Hiring Evax. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
