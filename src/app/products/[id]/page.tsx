"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import Link from "next/link";

import {
  Container,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

export default function ProductDetailPage() {
  const params = useParams();

  const [product, setProduct] =
    useState<any>(null);

  useEffect(() => {
    fetch(
      `https://dummyjson.com/products/${params.id}`
    )
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [params.id]);

  if (!product) {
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
          href="/products"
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
            ← Back to Products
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

            {/* Image Gallery */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                overflowX: "auto",
                marginBottom: "20px",
              }}
            >
              {product.images?.map(
                (img: string, index: number) => (
                  <img
                    key={index}
                    src={img}
                    alt={product.title}
                    style={{
                      width: "220px",
                      height: "220px",
                      objectFit: "cover",
                      borderRadius: "12px",
                    }}
                  />
                )
              )}
            </div>

            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#0f172a",
                mb: 2,
              }}
            >
              {product.title}
            </Typography>

            {/* Description */}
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
                Product Description
              </Typography>

              <Typography
                sx={{
                  color: "#334155",
                  lineHeight: "1.8",
                }}
              >
                {product.description}
              </Typography>
            </div>

            <Typography sx={{ mb: 2 }}>
              💰 <strong>Price:</strong> $
              {product.price}
            </Typography>

            <Typography sx={{ mb: 2 }}>
              ⭐ <strong>Rating:</strong>{" "}
              {product.rating}
            </Typography>

            <Typography sx={{ mb: 2 }}>
              📦 <strong>Category:</strong>{" "}
              {product.category}
            </Typography>

            <Typography>
              📊 <strong>Stock:</strong>{" "}
              {product.stock}
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}