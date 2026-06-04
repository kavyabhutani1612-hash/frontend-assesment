"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import {
  Container,
  TextField,
  Typography,
  Button,
  Card,
  CardContent,
} from "@mui/material";

import { useAuthStore } from "../store/authStore";
export default function LoginPage() {
  const router = useRouter();

  const { login } = useAuthStore();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const success = await login(
      username,
      password
    );

    setLoading(false);

    if (success) {
      router.push("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div
      style={{
        background:
          "linear-gradient(to bottom right, #111827, #1e293b)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: "24px",
            background:
              "linear-gradient(to bottom right, #f8fafc, #e2e8f0)",
            boxShadow:
              "0 15px 35px rgba(0,0,0,0.35)",
            padding: "20px",
          }}
        >
          <CardContent>
            {/* Heading */}
            <div
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  color: "#0f172a",
                  marginBottom: "10px",
                }}
              >
                Admin Login
              </Typography>

              <Typography
                sx={{
                  color: "#64748b",
                  fontSize: "16px",
                }}
              >
                Login using DummyJSON credentials
              </Typography>
            </div>

            {/* Username */}
            <TextField
              label="Username"
              variant="outlined"
              fullWidth
              sx={{
                marginBottom: "20px",
                backgroundColor: "white",
                borderRadius: "12px",

                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
              }}
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />

            {/* Password */}
            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              sx={{
                marginBottom: "25px",
                backgroundColor: "white",
                borderRadius: "12px",

                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
              }}
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            {/* Login Button */}
            <Button
              variant="contained"
              fullWidth
              onClick={handleLogin}
              disabled={loading}
              sx={{
                backgroundColor: "#3b82f6",

                "&:hover": {
                  backgroundColor: "#2563eb",
                },

                padding: "14px",
                borderRadius: "12px",
                fontWeight: "bold",
                fontSize: "16px",
                textTransform: "none",
              }}
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </Button>

            {/* Demo Credentials */}
            <div
              style={{
                marginTop: "25px",
                background: "#eff6ff",
                padding: "15px",
                borderRadius: "12px",
              }}
            >
              <Typography
                sx={{
                  fontWeight: "bold",
                  color: "#1e3a8a",
                  marginBottom: "8px",
                }}
              >
                Demo Credentials
              </Typography>

              <Typography
                sx={{
                  color: "#334155",
                }}
              >
                Username: emilys
              </Typography>

              <Typography
                sx={{
                  color: "#334155",
                }}
              >
                Password: emilyspass
              </Typography>
            </div>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}