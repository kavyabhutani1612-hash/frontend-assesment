"use client";

import {
  useEffect,
  useState,
  useMemo,
} from "react";

import Link from "next/link";

import {
  Card,
  CardContent,
  Typography,
  TextField,
  Container,
  Button,
} from "@mui/material";

import { useProductStore } from "../store/productsStore";

export default function ProductsPage() {
  const {
    products,
    fetchProducts,
    loading,
    nextPage,
    prevPage,
    page,
  } = useProductStore();

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    return products.filter((product: any) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  if (loading) {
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
        Loading Products...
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
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#f8fafc",
            mb: 4,
            letterSpacing: "0.5px",
          }}
        >
          Products List
        </Typography>

        <TextField
          label="Search Products"
          variant="outlined"
          fullWidth
          sx={{
            mb: 4,
            backgroundColor: "#f8fafc",
            borderRadius: "12px",

            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
            },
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
          {filteredProducts.map((product: any) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              style={{
                textDecoration: "none",
              }}
            >
              <Card
                sx={{
                  borderRadius: "18px",
                  background:
                    "linear-gradient(to bottom right, #f8fafc, #e2e8f0)",
                  boxShadow:
                    "0 6px 18px rgba(0,0,0,0.18)",
                  transition: "0.3s",
                  border: "1px solid #334155",

                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow:
                      "0 12px 28px rgba(0,0,0,0.28)",
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    width="100%"
                    style={{
                      borderRadius: "14px",
                      marginBottom: "16px",
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "#0f172a",
                      mb: 1,
                    }}
                  >
                    {product.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#475569",
                      mb: 1,
                    }}
                  >
                    💰 Price: ${product.price}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#475569",
                      mb: 1,
                    }}
                  >
                    ⭐ Rating: {product.rating}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#475569",
                    }}
                  >
                    📦 Category: {product.category}
                  </Typography>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <Button
            variant="contained"
            onClick={prevPage}
            sx={{
              backgroundColor: "#3b82f6",

              "&:hover": {
                backgroundColor: "#2563eb",
              },

              borderRadius: "10px",
              textTransform: "none",
              fontWeight: "bold",
              px: 3,
            }}
          >
            Previous
          </Button>

          <Typography
            sx={{
              color: "white",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            Page {page}
          </Typography>

          <Button
            variant="contained"
            onClick={nextPage}
            sx={{
              backgroundColor: "#3b82f6",

              "&:hover": {
                backgroundColor: "#2563eb",
              },

              borderRadius: "10px",
              textTransform: "none",
              fontWeight: "bold",
              px: 3,
            }}
          >
            Next
          </Button>
        </div>
      </Container>
    </div>
  );
}