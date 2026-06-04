"use client";

import React from "react";

import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const UserCard = React.memo(({ user }: any) => {
  return (
    <Card
      sx={{
        cursor: "pointer",
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.02)",
        },
      }}
    >
      <CardContent>
        <Typography variant="h6">
          {user.firstName} {user.lastName}
        </Typography>

        <Typography>
          Email: {user.email}
        </Typography>

        <Typography>
          Phone: {user.phone}
        </Typography>

        <Typography>
          Gender: {user.gender}
        </Typography>
      </CardContent>
    </Card>
  );
});

export default UserCard;