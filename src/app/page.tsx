"use client";

import Link from "next/link";

import {
  Box,
  Typography,
  Button,
  Stack,
} from "@mui/material";

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #0f172a, #1e293b)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: 2,
      }}
    >
      <Box>
        <Typography
          variant="h2"
          sx={{
            color: "white",
            fontWeight: "bold",
            mb: 2,
            fontSize: {
              xs: "2.2rem",
              md: "4rem",
            },
          }}
        >
          Frontend Technical Assessment
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: "#cbd5e1",
            mb: 5,
          }}
        >
          Kavya's Admin Dashboard Project
        </Typography>

        <Stack
          direction="column"
          spacing={3}
          sx={{
            alignItems: "center",
          }}
        >
          <Link
            href="/login"
            style={{
              textDecoration: "none",
            }}
          >
            <Button
              variant="contained"
              size="large"
              sx={{
                width: "260px",
                py: 1.5,
                borderRadius: "12px",
                fontWeight: "bold",
                backgroundColor: "#2563eb",
                fontSize: "16px",
                textTransform: "none",

                "&:hover": {
                  backgroundColor: "#1d4ed8",
                },
              }}
            >
              Admin Login
            </Button>
          </Link>

          <Link
            href="/dashboard"
            style={{
              textDecoration: "none",
            }}
          >
            <Button
              variant="outlined"
              size="large"
              sx={{
                width: "260px",
                py: 1.5,
                borderRadius: "12px",
                fontWeight: "bold",
                borderColor: "#94a3b8",
                color: "white",
                fontSize: "16px",
                textTransform: "none",

                "&:hover": {
                  borderColor: "white",
                  backgroundColor:
                    "rgba(255,255,255,0.08)",
                },
              }}
            >
              Open Dashboard
            </Button>
          </Link>
        </Stack>
      </Box>
    </Box>
  );
}