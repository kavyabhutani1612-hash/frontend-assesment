"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import Link from "next/link";

import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";

export default function DashboardPage() {
  return (
    <div
      style={{
        backgroundColor: "#111827",
        minHeight: "100vh",
        padding: "50px 20px",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            color: "#f8fafc",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          Admin Dashboard
        </Typography>

        <Typography
          sx={{
            color: "#94a3b8",
            marginBottom: "40px",
            fontSize: "18px",
          }}
        >
          Manage users and products efficiently.
        </Typography>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
          }}
        >
          {/* USERS CARD */}

          <Card
            sx={{
              background:
                "linear-gradient(to bottom right, #f8fafc, #e2e8f0)",
              borderRadius: "20px",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.25)",
              transition: "0.3s",

              "&:hover": {
                transform: "translateY(-6px)",
              },
            }}
          >
            <CardContent sx={{ padding: "30px" }}>
              <Typography
                variant="h4"
                sx={{
                  marginBottom: "15px",
                }}
              >
                👥 Users
              </Typography>

              <Typography
                sx={{
                  color: "#475569",
                  marginBottom: "25px",
                  lineHeight: "1.7",
                }}
              >
                View user profiles, search users,
                and manage detailed information.
              </Typography>

              <Link
                href="/users"
                style={{
                  textDecoration: "none",
                }}
              >
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#3b82f6",

                    "&:hover": {
                      backgroundColor: "#2563eb",
                    },

                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: "bold",
                    padding: "10px 20px",
                  }}
                >
                  Manage Users
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* PRODUCTS CARD */}

          <Card
            sx={{
              background:
                "linear-gradient(to bottom right, #f8fafc, #e2e8f0)",
              borderRadius: "20px",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.25)",
              transition: "0.3s",

              "&:hover": {
                transform: "translateY(-6px)",
              },
            }}
          >
            <CardContent sx={{ padding: "30px" }}>
              <Typography
                variant="h4"
                sx={{
                  marginBottom: "15px",
                }}
              >
                📦 Products
              </Typography>

              <Typography
                sx={{
                  color: "#475569",
                  marginBottom: "25px",
                  lineHeight: "1.7",
                }}
              >
                Browse products, search inventory,
                and explore detailed product data.
              </Typography>

              <Link
                href="/products"
                style={{
                  textDecoration: "none",
                }}
              >
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#3b82f6",

                    "&:hover": {
                      backgroundColor: "#2563eb",
                    },

                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: "bold",
                    padding: "10px 20px",
                  }}
                >
                  Manage Products
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </Container>
    </div>
  );
}