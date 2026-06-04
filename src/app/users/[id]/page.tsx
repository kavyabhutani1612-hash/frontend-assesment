"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import {
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
} from "@mui/material";

import { useUsersStore } from "../../store/usersStore";

export default function UserDetailPage() {
  const params = useParams();

  const { users, fetchUsers } =
    useUsersStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const user = users.find(
    (u: any) => u.id === Number(params.id)
  );

  if (!user) {
    return (
      <div
        style={{
          backgroundColor: "#111827",
          minHeight: "100vh",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#111827",
        minHeight: "100vh",
        padding: "40px 0",
      }}
    >
      <Container maxWidth="md">

        {/* Back Button */}
        <Link
          href="/users"
          style={{
            textDecoration: "none",
          }}
        >
          <Typography
            sx={{
              color: "#93c5fd",
              marginBottom: "20px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ← Back to Users
          </Typography>
        </Link>

        <Card
          sx={{
            borderRadius: "20px",
            background:
              "linear-gradient(to bottom right, #f8fafc, #e2e8f0)",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.25)",
            padding: "20px",
          }}
        >
          <CardContent>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginBottom: "30px",
              }}
            >
              <Avatar
                src={user.image}
                alt={user.firstName}
                sx={{
                  width: 130,
                  height: 130,
                  border: "4px solid #3b82f6",
                  marginBottom: "15px",
                }}
              />

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  color: "#0f172a",
                }}
              >
                {user.firstName} {user.lastName}
              </Typography>

              <Typography
                sx={{
                  color: "#64748b",
                  textTransform: "capitalize",
                  mt: 1,
                }}
              >
                {user.gender}
              </Typography>
            </div>

            {/* About User */}
            <div
              style={{
                background: "#eff6ff",
                padding: "20px",
                borderRadius: "14px",
                marginBottom: "25px",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  marginBottom: "10px",
                  color: "#1e3a8a",
                }}
              >
                About User
              </Typography>

              <Typography
                sx={{
                  color: "#334155",
                  lineHeight: "1.8",
                }}
              >
                {user.firstName} is a valued user
                in our platform with active
                engagement and a professional
                profile presence.
              </Typography>
            </div>

            <Typography sx={{ mb: 2 }}>
              📧 <strong>Email:</strong>{" "}
              {user.email}
            </Typography>

            <Typography sx={{ mb: 2 }}>
              📞 <strong>Phone:</strong>{" "}
              {user.phone}
            </Typography>

            <Typography sx={{ mb: 2 }}>
              👤 <strong>Username:</strong>{" "}
              {user.username}
            </Typography>

            <Typography sx={{ mb: 2 }}>
              🎂 <strong>Age:</strong>{" "}
              {user.age}
            </Typography>

            <Typography sx={{ mb: 2 }}>
              🌍 <strong>Country:</strong>{" "}
              {user.address?.country}
            </Typography>

            <Typography>
              🏢 <strong>Company:</strong>{" "}
              {user.company?.name}
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}