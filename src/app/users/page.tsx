"use client";

import {
  useEffect,
  useState,
  useMemo,
} from "react";

import Link from "next/link";

import {
  Typography,
  TextField,
  Container,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";

import { useUsersStore } from "../store/usersStore";

export default function UsersPage() {
  const { users, fetchUsers, loading } =
    useUsersStore();

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    return users.filter((user: any) =>
      `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [users, search]);

  if (loading) {
    return (
      <h1
        style={{
          textAlign: "center",
          marginTop: "50px",
          color: "white",
        }}
      >
        Loading...
      </h1>
    );
  }

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        padding: "30px 0",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#f8fafc",
            mb: 4,
          }}
        >
          Users List
        </Typography>

        <TextField
          label="Search Users"
          variant="outlined"
          fullWidth
          sx={{
            mb: 4,
            backgroundColor: "white",
            borderRadius: "10px",
          }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {filteredUsers.map((user: any) => (
            <Link
              href={`/users/${user.id}`}
              key={user.id}
              style={{
                textDecoration: "none",
              }}
            >
              <Card
                sx={{
                  borderRadius: "18px",
                  background:
                    "linear-gradient(to bottom right, #ffffff, #f8fafc)",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.15)",
                  transition: "0.3s",
                  border: "1px solid #1e293b",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow:
                      "0 10px 25px rgba(0,0,0,0.25)",
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      marginBottom: "18px",
                    }}
                  >
                    <Avatar
                      src={user.image}
                      alt={user.firstName}
                      sx={{
                        width: 72,
                        height: 72,
                        border: "3px solid #3b82f6",
                      }}
                    />

                    <div>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: "#0f172a",
                        }}
                      >
                        {user.firstName}{" "}
                        {user.lastName}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#64748b",
                          fontSize: "14px",
                          textTransform: "capitalize",
                        }}
                      >
                        {user.gender}
                      </Typography>
                    </div>
                  </div>

                  <Typography
                    sx={{
                      color: "#334155",
                      mb: 1,
                    }}
                  >
                    📧 {user.email}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#334155",
                    }}
                  >
                    📞 {user.phone}
                  </Typography>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}