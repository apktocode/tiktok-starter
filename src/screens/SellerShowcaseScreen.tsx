import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VerifiedIcon from "@mui/icons-material/Verified";
import StarIcon from "@mui/icons-material/Star";
import TuneIcon from "@mui/icons-material/Tune";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import NewReleasesIcon from "@mui/icons-material/NewReleases";
import { alpha } from "@mui/material/styles";

const SELLER = {
  name: "GlowBySophie",
  handle: "@glowbysophie",
  tagline: "✨ Skincare & Beauty | Ships from LA",
  avatar: "https://picsum.photos/seed/seller1/120/120",
  followers: "284K",
  rating: 4.9,
  reviews: 3812,
  verified: true,
  banner: "https://picsum.photos/seed/glowbanner/800/300",
};

const CATEGORIES = ["All", "Skincare", "Makeup", "Sets", "New Arrivals"];

const PRODUCTS = [
  {
    id: "p1",
    name: "Vitamin C Glow Serum (30ml)",
    price: "$18.99",
    originalPrice: null,
    tag: "Best Seller",
    tagIcon: "fire",
    image: "https://picsum.photos/seed/serum1/300/300",
    rating: 4.9,
    sold: "12K sold",
    category: "Skincare",
  },
  {
    id: "p2",
    name: "Hydrating Face Mask Set (5-pack)",
    price: "$12.49",
    originalPrice: "$15.99",
    tag: "20% OFF",
    tagIcon: "discount",
    image: "https://picsum.photos/seed/mask1/300/300",
    rating: 4.8,
    sold: "8.2K sold",
    category: "Sets",
  },
  {
    id: "p3",
    name: "SPF 50 Daily Moisturizer",
    price: "$24.99",
    originalPrice: null,
    tag: "New",
    tagIcon: "new",
    image: "https://picsum.photos/seed/spf1/300/300",
    rating: 4.7,
    sold: "2.1K sold",
    category: "Skincare",
  },
  {
    id: "p4",
    name: "Rose Lip Oil",
    price: "$9.99",
    originalPrice: null,
    tag: null,
    tagIcon: null,
    image: "https://picsum.photos/seed/lipoil1/300/300",
    rating: 4.8,
    sold: "5.6K sold",
    category: "Makeup",
  },
  {
    id: "p5",
    name: "Brightening Eye Cream",
    price: "$21.00",
    originalPrice: null,
    tag: "Limited",
    tagIcon: "limited",
    image: "https://picsum.photos/seed/eyecream1/300/300",
    rating: 4.6,
    sold: "1.4K sold",
    category: "Skincare",
  },
  {
    id: "p6",
    name: "Retinol Night Repair Serum",
    price: "$29.99",
    originalPrice: "$39.99",
    tag: "25% OFF",
    tagIcon: "discount",
    image: "https://picsum.photos/seed/retinol1/300/300",
    rating: 4.9,
    sold: "3.3K sold",
    category: "Skincare",
  },
  {
    id: "p7",
    name: "Niacinamide Pore Minimizer",
    price: "$14.99",
    originalPrice: null,
    tag: null,
    tagIcon: null,
    image: "https://picsum.photos/seed/niacin1/300/300",
    rating: 4.7,
    sold: "6.7K sold",
    category: "Skincare",
  },
  {
    id: "p8",
    name: "Glow Starter Bundle",
    price: "$44.99",
    originalPrice: "$59.99",
    tag: "Best Value",
    tagIcon: "fire",
    image: "https://picsum.photos/seed/bundle1/300/300",
    rating: 4.9,
    sold: "4.0K sold",
    category: "Sets",
  },
];

const SORT_OPTIONS = ["Trending", "Latest", "Price: Low to High", "Price: High to Low"];

function getTagColor(tagIcon: string | null) {
  if (tagIcon === "fire") return { bg: "#FF4D00", color: "#fff" };
  if (tagIcon === "discount") return { bg: "#FE2C55", color: "#fff" };
  if (tagIcon === "new") return { bg: "#00B37E", color: "#fff" };
  if (tagIcon === "limited") return { bg: "#9747FF", color: "#fff" };
  return { bg: "#333", color: "#fff" };
}

export default function SellerShowcaseScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState("Trending");
  const [showSortSheet, setShowSortSheet] = useState(false);

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const sorted = [...filtered].sort((a, b) => {
    if (activeSort === "Price: Low to High") {
      return parseFloat(a.price.replace("$", "")) - parseFloat(b.price.replace("$", ""));
    }
    if (activeSort === "Price: High to Low") {
      return parseFloat(b.price.replace("$", "")) - parseFloat(a.price.replace("$", ""));
    }
    return 0;
  });

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100dvh",
        bgcolor: "#0a0a0a",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Banner */}
      <Box sx={{ position: "relative", width: "100%", height: 180, flexShrink: 0 }}>
        <Box
          component="img"
          src={SELLER.banner}
          alt="banner"
          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.7) 100%)",
          }}
        />
        {/* Back button */}
        <IconButton
          onClick={() => navigate("HomeScreen")}
          sx={{
            position: "absolute",
            top: 44,
            left: 12,
            bgcolor: alpha("#000", 0.5),
            color: "#fff",
            width: 40,
            height: 40,
            "&:hover": { bgcolor: alpha("#000", 0.7) },
          }}
        >
          <ArrowBackIcon />
        </IconButton>
      </Box>

      {/* Seller Profile Header */}
      <Box
        sx={{
          px: 2,
          pb: 2,
          pt: 0,
          mt: "-48px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Stack direction="row" alignItems="flex-end" spacing={2} sx={{ mb: 1.5 }}>
          <Box
            sx={{
              border: "3px solid #FE2C55",
              borderRadius: "50%",
              flexShrink: 0,
            }}
          >
            <Avatar
              src={SELLER.avatar}
              sx={{ width: 80, height: 80 }}
              alt={SELLER.name}
            />
          </Box>
          <Box sx={{ flex: 1, pb: 0.5 }}>
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: "1.15rem",
                  color: "#fff",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: 180,
                  textShadow: "0 1px 4px rgba(0,0,0,0.8)",
                }}
              >
                {SELLER.name}
              </Typography>
              {SELLER.verified && (
                <VerifiedIcon sx={{ color: "#20D5EC", fontSize: 18 }} />
              )}
            </Stack>
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem" }}>
              {SELLER.handle}
            </Typography>
            <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 0.3 }}>
              <StarIcon sx={{ color: "#FFD700", fontSize: 14 }} />
              <Typography sx={{ color: "#FFD700", fontSize: "0.8rem", fontWeight: 600 }}>
                {SELLER.rating}
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>
                ({SELLER.reviews.toLocaleString()} reviews)
              </Typography>
            </Stack>
          </Box>
          <Button
            variant="contained"
            size="small"
            onClick={() => navigate("ProfileScreen")}
            sx={{
              bgcolor: "#FE2C55",
              color: "#fff",
              fontWeight: 700,
              borderRadius: 5,
              px: 2,
              py: 0.8,
              fontSize: "0.8rem",
              textTransform: "none",
              "&:hover": { bgcolor: "#e01f45" },
              flexShrink: 0,
              mb: 0.5,
            }}
          >
            Follow
          </Button>
        </Stack>

        <Typography
          sx={{
            color: "rgba(255,255,255,0.85)",
            fontSize: "0.85rem",
            mb: 1,
            lineHeight: 1.5,
          }}
        >
          {SELLER.tagline}
        </Typography>

        <Stack direction="row" spacing={3}>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#fff" }}>
              {SELLER.followers}
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem" }}>
              Followers
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#fff" }}>
              {PRODUCTS.length}+
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem" }}>
              Products
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#fff" }}>
              {SELLER.rating}★
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem" }}>
              Rating
            </Typography>
          </Box>
        </Stack>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      {/* Category Tabs */}
      <Box
        sx={{
          px: 2,
          pt: 1.5,
          pb: 1,
          overflowX: "auto",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        <Stack direction="row" spacing={1} sx={{ width: "max-content" }}>
          {CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              onClick={() => setActiveCategory(cat)}
              sx={{
                bgcolor: activeCategory === cat ? "#FE2C55" : "rgba(255,255,255,0.1)",
                color: activeCategory === cat ? "#fff" : "rgba(255,255,255,0.7)",
                fontWeight: activeCategory === cat ? 700 : 400,
                fontSize: "0.82rem",
                border: "none",
                height: 34,
                cursor: "pointer",
                "&:hover": {
                  bgcolor: activeCategory === cat ? "#e01f45" : "rgba(255,255,255,0.18)",
                },
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* Sort/Filter Bar */}
      <Box
        sx={{
          px: 2,
          pb: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>
          {sorted.length} products
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<TuneIcon sx={{ fontSize: 16 }} />}
            sx={{
              color: "rgba(255,255,255,0.8)",
              borderColor: "rgba(255,255,255,0.2)",
              borderRadius: 5,
              fontSize: "0.75rem",
              px: 1.5,
              py: 0.5,
              minHeight: 32,
              textTransform: "none",
              "&:hover": { borderColor: "rgba(255,255,255,0.5)", bgcolor: "rgba(255,255,255,0.05)" },
            }}
          >
            Filter
          </Button>
          <Button
            variant="outlined"
            size="small"
            endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
            onClick={() => setShowSortSheet(true)}
            sx={{
              color: "rgba(255,255,255,0.8)",
              borderColor: "rgba(255,255,255,0.2)",
              borderRadius: 5,
              fontSize: "0.75rem",
              px: 1.5,
              py: 0.5,
              minHeight: 32,
              textTransform: "none",
              "&:hover": { borderColor: "rgba(255,255,255,0.5)", bgcolor: "rgba(255,255,255,0.05)" },
            }}
          >
            {activeSort}
          </Button>
        </Stack>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 1 }} />

      {/* Product Grid */}
      <Box
        sx={{
          px: 1.5,
          pb: 4,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 1.5,
        }}
      >
        {sorted.map((product) => (
          <Card
            key={product.id}
            onClick={() => navigate("InAppWebScreen")}
            sx={{
              bgcolor: "#1a1a1a",
              borderRadius: 2,
              overflow: "hidden",
              cursor: "pointer",
              border: "1px solid rgba(255,255,255,0.06)",
              transition: "transform 0.15s",
              "&:active": { transform: "scale(0.97)" },
            }}
          >
            {/* Product Image */}
            <Box sx={{ position: "relative", width: "100%", paddingTop: "100%" }}>
              <Box
                component="img"
                src={product.image}
                alt={product.name}
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              {product.tag && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    bgcolor: getTagColor(product.tagIcon).bg,
                    color: getTagColor(product.tagIcon).color,
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    px: 0.8,
                    py: 0.3,
                    borderRadius: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.3,
                  }}
                >
                  {product.tagIcon === "fire" && (
                    <LocalFireDepartmentIcon sx={{ fontSize: 11 }} />
                  )}
                  {product.tagIcon === "new" && (
                    <NewReleasesIcon sx={{ fontSize: 11 }} />
                  )}
                  {product.tag}
                </Box>
              )}
            </Box>

            {/* Product Info */}
            <Box sx={{ p: 1 }}>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  fontSize: "0.78rem",
                  lineHeight: 1.35,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  mb: 0.6,
                  minHeight: "2.1em",
                }}
              >
                {product.name}
              </Typography>

              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 0.4 }}>
                <Typography
                  sx={{
                    color: "#FE2C55",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                  }}
                >
                  {product.price}
                </Typography>
                {product.originalPrice && (
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.35)",
                      fontSize: "0.72rem",
                      textDecoration: "line-through",
                    }}
                  >
                    {product.originalPrice}
                  </Typography>
                )}
              </Stack>

              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" alignItems="center" spacing={0.3}>
                  <StarIcon sx={{ color: "#FFD700", fontSize: 12 }} />
                  <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "0.7rem" }}>
                    {product.rating}
                  </Typography>
                </Stack>
                <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: "0.68rem" }}>
                  {product.sold}
                </Typography>
              </Stack>
            </Box>
          </Card>
        ))}
      </Box>

      {/* See All Button */}
      <Box sx={{ px: 2, pb: 3, textAlign: "center" }}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => navigate("InAppWebScreen")}
          sx={{
            color: "rgba(255,255,255,0.8)",
            borderColor: "rgba(255,255,255,0.2)",
            borderRadius: 5,
            py: 1.2,
            fontSize: "0.9rem",
            textTransform: "none",
            fontWeight: 600,
            "&:hover": { borderColor: "rgba(255,255,255,0.5)", bgcolor: "rgba(255,255,255,0.05)" },
          }}
        >
          See All Products
        </Button>
      </Box>

      {/* Sort Sheet Overlay */}
      {showSortSheet && (
        <Box
          onClick={() => setShowSortSheet(false)}
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.6)",
            zIndex: 100,
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              width: "100%",
              bgcolor: "#1a1a1a",
              borderRadius: "16px 16px 0 0",
              p: 2,
              pb: 4,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 4,
                bgcolor: "rgba(255,255,255,0.2)",
                borderRadius: 2,
                mx: "auto",
                mb: 2,
              }}
            />
            <Typography
              sx={{ fontWeight: 700, fontSize: "1rem", color: "#fff", mb: 1.5, textAlign: "center" }}
            >
              Sort By
            </Typography>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 1 }} />
            {SORT_OPTIONS.map((opt) => (
              <Box
                key={opt}
                onClick={() => {
                  setActiveSort(opt);
                  setShowSortSheet(false);
                }}
                sx={{
                  py: 1.5,
                  px: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  borderRadius: 1,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                }}
              >
                <Typography
                  sx={{
                    color: activeSort === opt ? "#FE2C55" : "rgba(255,255,255,0.85)",
                    fontWeight: activeSort === opt ? 700 : 400,
                    fontSize: "0.95rem",
                  }}
                >
                  {opt}
                </Typography>
                {activeSort === opt && (
                  <Box
                    sx={{
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      bgcolor: "#FE2C55",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "#fff",
                      }}
                    />
                  </Box>
                )}
              </Box>
            ))}

            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 1.5 }} />
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.6)",
                mb: 1,
                px: 1,
              }}
            >
              Filter by Price
            </Typography>
            {["Under $15", "Under $25", "Sets & Bundles"].map((filter) => (
              <Box
                key={filter}
                sx={{
                  py: 1.2,
                  px: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  borderRadius: 1,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                }}
              >
                <Typography sx={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem" }}>
                  {filter}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}