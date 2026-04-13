import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShareIcon from "@mui/icons-material/Share";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import CloseIcon from "@mui/icons-material/Close";
import HomeIcon from "@mui/icons-material/Home";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { alpha } from "@mui/material/styles";

const EFFECT_NAME = "Neon Butterfly";
const CREATOR = "@VisualStudio_Effects";
const USAGE_COUNT = "3.1M uses";

const VARIANTS = [
  { id: "blue", color: "#4FC3F7", label: "Blue", seed: 101 },
  { id: "pink", color: "#F48FB1", label: "Pink", seed: 102 },
  { id: "gold", color: "#FFD54F", label: "Gold", seed: 103 },
  { id: "white", color: "#E0E0E0", label: "White", seed: 104 },
];

const FILTERS = ["Normal", "Black/White", "Arts", "Vintage", "Retrolux", "Saturated", "Chrome"];

const TRENDING_VIDEOS = [
  { id: 1, seed: 201, user: "@dance.trends", likes: "42K" },
  { id: 2, seed: 202, user: "@kpop.edits", likes: "28K" },
  { id: 3, seed: 203, user: "@visual.magic", likes: "19K" },
  { id: 4, seed: 204, user: "@aesthetic.vibes", likes: "15K" },
  { id: 5, seed: 205, user: "@neon.world", likes: "11K" },
  { id: 6, seed: 206, user: "@butterfly.edit", likes: "9K" },
  { id: 7, seed: 207, user: "@glowup.daily", likes: "8K" },
  { id: 8, seed: 208, user: "@trendy.clips", likes: "7K" },
  { id: 9, seed: 209, user: "@color.dreams", likes: "6K" },
  { id: 10, seed: 210, user: "@night.mode", likes: "5K" },
  { id: 11, seed: 211, user: "@pastel.fx", likes: "4.5K" },
  { id: 12, seed: 212, user: "@light.leaks", likes: "3.9K" },
];

const LATEST_VIDEOS = [
  { id: 13, seed: 301, user: "@new.creator1", likes: "120" },
  { id: 14, seed: 302, user: "@just.posted", likes: "89" },
  { id: 15, seed: 303, user: "@fresh.content", likes: "67" },
  { id: 16, seed: 304, user: "@today.vibes", likes: "45" },
  { id: 17, seed: 305, user: "@upload.now", likes: "32" },
  { id: 18, seed: 306, user: "@live.moment", likes: "21" },
];

export default function EffectDetailScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [selectedVariant, setSelectedVariant] = useState("blue");
  const [bookmarked, setBookmarked] = useState(false);
  const [videoTab, setVideoTab] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState("Normal");
  const [showBanner, setShowBanner] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);

  const activeVariant = VARIANTS.find((v) => v.id === selectedVariant) || VARIANTS[0];
  const videos = videoTab === 0 ? TRENDING_VIDEOS : LATEST_VIDEOS;

  const handleBookmark = () => {
    if (!bookmarked) {
      setShowToast(true);
    }
    setBookmarked((prev) => !prev);
  };

  const handleUseEffect = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("VideoRecordPermissionScreen");
    }, 1200);
  };

  return (
    <Box sx={{ bgcolor: "#0a0a0a", minHeight: "100dvh", display: "flex", flexDirection: "column", position: "relative" }}>
      {/* Loading overlay */}
      {loading && (
        <Box sx={{
          position: "fixed", inset: 0, bgcolor: alpha("#000", 0.7),
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }}>
          <CircularProgress sx={{ color: "#FE2C55" }} />
        </Box>
      )}

      {/* Top bar */}
      <Box sx={{
        position: "sticky", top: 0, zIndex: 100,
        bgcolor: alpha("#0a0a0a", 0.95),
        display: "flex", alignItems: "center",
        px: 1, py: 0.5, minHeight: 56
      }}>
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ flex: 1, textAlign: "center", fontWeight: 700, fontSize: 16, color: "#fff" }}>
          {EFFECT_NAME}
        </Typography>
        <IconButton onClick={() => navigate("ShareSheetScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ShareIcon />
        </IconButton>
      </Box>

      {/* Scrollable content */}
      <Box sx={{ flex: 1, overflowY: "auto", pb: 2 }}>
        {/* Preview area */}
        <Box sx={{ position: "relative", mx: 2, mt: 1, borderRadius: 3, overflow: "hidden", height: 260 }}>
          <Box
            component="img"
            src={`https://picsum.photos/seed/${activeVariant.seed}/400/260`}
            alt={EFFECT_NAME}
            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Gradient overlay */}
          <Box sx={{
            position: "absolute", inset: 0,
            background: `linear-gradient(180deg, transparent 40%, ${alpha("#000", 0.7)} 100%)`
          }} />
          {/* Shimmer accent */}
          <Box sx={{
            position: "absolute", inset: 0,
            background: `radial-gradient(circle at 30% 30%, ${alpha(activeVariant.color, 0.35)} 0%, transparent 65%)`,
            pointerEvents: "none"
          }} />
          {/* Effect title on preview */}
          <Typography sx={{
            position: "absolute", bottom: 14, left: 14,
            color: "#fff", fontWeight: 800, fontSize: 22,
            textShadow: "0 2px 8px rgba(0,0,0,0.6)"
          }}>
            {EFFECT_NAME}
          </Typography>
          {/* Bookmark on preview */}
          <IconButton
            onClick={handleBookmark}
            sx={{
              position: "absolute", top: 10, right: 10,
              bgcolor: alpha("#000", 0.4), color: bookmarked ? "#FFD54F" : "#fff",
              minWidth: 44, minHeight: 44,
              "&:hover": { bgcolor: alpha("#000", 0.6) }
            }}
          >
            {bookmarked ? <BookmarkIcon /> : <BookmarkBorderIcon />}
          </IconButton>
        </Box>

        {/* Creator info row */}
        <Box sx={{ display: "flex", alignItems: "center", px: 2, mt: 2, gap: 1 }}>
          <Avatar
            src="https://picsum.photos/seed/creator99/80/80"
            sx={{ width: 36, height: 36, cursor: "pointer", border: "2px solid #FE2C55" }}
            onClick={() => navigate("ProfileScreen")}
          />
          <Typography
            sx={{ color: "#aaa", fontSize: 14, cursor: "pointer", "&:hover": { color: "#fff" } }}
            onClick={() => navigate("ProfileScreen")}
          >
            {CREATOR}
          </Typography>
          <Chip label="Creator" size="small" sx={{ bgcolor: alpha("#FE2C55", 0.15), color: "#FE2C55", fontSize: 11, height: 20 }} />
        </Box>

        {/* Stats */}
        <Typography sx={{ px: 2, mt: 0.5, color: "#888", fontSize: 13 }}>
          {USAGE_COUNT}
        </Typography>

        {/* Variant selector */}
        <Box sx={{ px: 2, mt: 2 }}>
          <Typography sx={{ color: "#888", fontSize: 12, mb: 1 }}>VARIANTS</Typography>
          <Box sx={{ display: "flex", gap: 1.5 }}>
            {VARIANTS.map((v) => (
              <Box
                key={v.id}
                onClick={() => setSelectedVariant(v.id)}
                sx={{
                  width: 64, height: 64, borderRadius: 2, overflow: "hidden", cursor: "pointer",
                  border: selectedVariant === v.id ? `2px solid ${v.color}` : "2px solid transparent",
                  boxShadow: selectedVariant === v.id ? `0 0 10px ${alpha(v.color, 0.6)}` : "none",
                  transition: "all 0.2s"
                }}
              >
                <Box
                  component="img"
                  src={`https://picsum.photos/seed/${v.seed}/64/64`}
                  alt={v.label}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
            ))}
          </Box>
        </Box>

        {/* Bookmark + Use Effect buttons */}
        <Box sx={{ px: 2, mt: 3, display: "flex", gap: 2, alignItems: "center" }}>
          <Box
            onClick={handleBookmark}
            sx={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", minWidth: 70 }}
          >
            {bookmarked
              ? <BookmarkIcon sx={{ color: "#FFD54F", fontSize: 28 }} />
              : <BookmarkBorderIcon sx={{ color: "#fff", fontSize: 28 }} />
            }
            <Typography sx={{ color: bookmarked ? "#FFD54F" : "#aaa", fontSize: 11, mt: 0.5 }}>
              {bookmarked ? "Added to Favorites" : "Add to Favorites"}
            </Typography>
          </Box>

          <Button
            onClick={handleUseEffect}
            variant="contained"
            startIcon={<CameraAltIcon />}
            fullWidth
            sx={{
              bgcolor: "#FE2C55", color: "#fff", borderRadius: 3,
              fontWeight: 700, fontSize: 15, py: 1.4,
              "&:hover": { bgcolor: "#e0253c" },
              textTransform: "none"
            }}
          >
            Use {EFFECT_NAME}
          </Button>
        </Box>

        {/* Filter row */}
        <Box sx={{ mt: 3, px: 2 }}>
          <Typography sx={{ color: "#888", fontSize: 12, mb: 1 }}>STYLES</Typography>
          <Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 1, "&::-webkit-scrollbar": { display: "none" } }}>
            {FILTERS.map((f) => (
              <Chip
                key={f}
                label={f}
                onClick={() => setSelectedFilter(f)}
                sx={{
                  flexShrink: 0,
                  bgcolor: selectedFilter === f ? "#FE2C55" : alpha("#fff", 0.08),
                  color: selectedFilter === f ? "#fff" : "#aaa",
                  fontWeight: selectedFilter === f ? 700 : 400,
                  fontSize: 13,
                  cursor: "pointer",
                  height: 34,
                  "&:hover": { bgcolor: selectedFilter === f ? "#FE2C55" : alpha("#fff", 0.14) }
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Effect House Banner */}
        {showBanner && (
          <Box sx={{
            mx: 2, mt: 3, borderRadius: 3, overflow: "hidden", position: "relative",
            background: "linear-gradient(135deg, #1a0533 0%, #2d0a5e 50%, #0d1a4a 100%)",
            border: `1px solid ${alpha("#9C27B0", 0.3)}`
          }}>
            <Box
              component="img"
              src="https://picsum.photos/seed/effecthouse/400/120"
              alt="Effect House"
              sx={{ width: "100%", height: 120, objectFit: "cover", opacity: 0.3 }}
            />
            <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", px: 2, gap: 2 }}>
              <HomeIcon sx={{ color: "#CE93D8", fontSize: 36, flexShrink: 0 }} />
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                  Create your own effect
                </Typography>
                <Typography sx={{ color: "#CE93D8", fontSize: 12, mt: 0.25 }}>
                  Use Effect House to build AR effects
                </Typography>
              </Box>
              <IconButton
                onClick={() => setShowBanner(false)}
                sx={{ color: "#aaa", minWidth: 36, minHeight: 36, p: 0.5 }}
              >
                <CloseIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          </Box>
        )}

        {/* Video feed */}
        <Box sx={{ mt: 3 }}>
          <Tabs
            value={videoTab}
            onChange={(_e, v) => setVideoTab(v)}
            sx={{
              px: 2,
              "& .MuiTab-root": { color: "#888", fontWeight: 600, fontSize: 14, textTransform: "none", minWidth: 80 },
              "& .Mui-selected": { color: "#fff" },
              "& .MuiTabs-indicator": { bgcolor: "#FE2C55" }
            }}
          >
            <Tab label="Trending" />
            <Tab label="Latest" />
          </Tabs>

          <Box sx={{
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
            gap: 0.5, px: 1, mt: 1
          }}>
            {videos.map((video) => (
              <Box
                key={video.id}
                onClick={() => navigate("VideoPlayerScreen")}
                sx={{ position: "relative", borderRadius: 1.5, overflow: "hidden", cursor: "pointer", aspectRatio: "9/16" }}
              >
                <Box
                  component="img"
                  src={`https://picsum.photos/seed/${video.seed}/200/355`}
                  alt={video.user}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <Box sx={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.75) 100%)"
                }} />
                <Box sx={{ position: "absolute", bottom: 4, left: 4, display: "flex", alignItems: "center", gap: 0.5 }}>
                  <PlayArrowIcon sx={{ color: "#fff", fontSize: 14 }} />
                  <Typography sx={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>
                    {video.likes}
                  </Typography>
                </Box>
                <Box sx={{ position: "absolute", top: 4, right: 4, display: "flex", alignItems: "center", gap: 0.3 }}>
                  <FavoriteIcon sx={{ color: "#FE2C55", fontSize: 12 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Toast */}
      <Snackbar
        open={showToast}
        autoHideDuration={3000}
        onClose={() => setShowToast(false)}
        message="Added to Favorites"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ mb: 2 }}
      />
    </Box>
  );
}