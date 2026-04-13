import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import FiberNewIcon from "@mui/icons-material/FiberNew";
import FilterListIcon from "@mui/icons-material/FilterList";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";

const CHART_TRACKS = [
  {
    id: "espresso",
    rank: 1,
    title: "Espresso",
    artist: "Sabrina Carpenter",
    duration: "3:06",
    movement: "up",
    movementCount: 2,
    art: "https://picsum.photos/seed/espresso/100/100",
    plays: "8.2M",
  },
  {
    id: "beautiful",
    rank: 2,
    title: "Beautiful Things",
    artist: "Benson Boone",
    duration: "3:45",
    movement: "up",
    movementCount: 1,
    art: "https://picsum.photos/seed/beautiful/100/100",
    plays: "6.7M",
  },
  {
    id: "too-sweet",
    rank: 3,
    title: "Too Sweet",
    artist: "Hozier",
    duration: "3:58",
    movement: "stable",
    movementCount: 0,
    art: "https://picsum.photos/seed/toosweet/100/100",
    plays: "5.9M",
  },
  {
    id: "birds",
    rank: 4,
    title: "BIRDS OF A FEATHER",
    artist: "Billie Eilish",
    duration: "3:30",
    movement: "down",
    movementCount: 1,
    art: "https://picsum.photos/seed/birds/100/100",
    plays: "5.1M",
  },
  {
    id: "good-luck",
    rank: 5,
    title: "Good Luck, Babe!",
    artist: "Chappell Roan",
    duration: "3:37",
    movement: "new",
    movementCount: 0,
    art: "https://picsum.photos/seed/goodluck/100/100",
    plays: "4.3M",
  },
  {
    id: "flowers",
    rank: 6,
    title: "Flowers",
    artist: "Miley Cyrus",
    duration: "3:20",
    movement: "down",
    movementCount: 2,
    art: "https://picsum.photos/seed/flowers-album/100/100",
    plays: "4.1M",
  },
  {
    id: "cruel-summer",
    rank: 7,
    title: "Cruel Summer",
    artist: "Taylor Swift",
    duration: "2:58",
    movement: "up",
    movementCount: 3,
    art: "https://picsum.photos/seed/cruel/100/100",
    plays: "3.8M",
  },
  {
    id: "blinding",
    rank: 8,
    title: "Blinding Lights",
    artist: "The Weeknd",
    duration: "3:22",
    movement: "stable",
    movementCount: 0,
    art: "https://picsum.photos/seed/blinding/100/100",
    plays: "3.5M",
  },
  {
    id: "levitating",
    rank: 9,
    title: "Levitating",
    artist: "Dua Lipa",
    duration: "3:23",
    movement: "up",
    movementCount: 1,
    art: "https://picsum.photos/seed/levitating/100/100",
    plays: "3.2M",
  },
  {
    id: "watermelon",
    rank: 10,
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    duration: "2:54",
    movement: "new",
    movementCount: 0,
    art: "https://picsum.photos/seed/watermelon/100/100",
    plays: "2.9M",
  },
];

const CATEGORIES = ["All", "Pop", "Hip-Hop", "R&B", "Dance", "Global"];

function MovementIndicator({ movement, count }: { movement: string; count: number }) {
  if (movement === "new") {
    return <FiberNewIcon sx={{ color: "#00C853", fontSize: 20 }} />;
  }
  if (movement === "up") {
    return (
      <Stack direction="row" alignItems="center" spacing={0.25}>
        <TrendingUpIcon sx={{ color: "#00C853", fontSize: 16 }} />
        <Typography variant="caption" sx={{ color: "#00C853", fontWeight: 700, fontSize: "0.65rem" }}>
          {count}
        </Typography>
      </Stack>
    );
  }
  if (movement === "down") {
    return (
      <Stack direction="row" alignItems="center" spacing={0.25}>
        <TrendingDownIcon sx={{ color: "#FF3D00", fontSize: 16 }} />
        <Typography variant="caption" sx={{ color: "#FF3D00", fontWeight: 700, fontSize: "0.65rem" }}>
          {count}
        </Typography>
      </Stack>
    );
  }
  return <TrendingFlatIcon sx={{ color: "rgba(255,255,255,0.4)", fontSize: 16 }} />;
}

export default function SoundChartScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set(["espresso", "birds"]));
  const [activeCategory, setActiveCategory] = useState("All");
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const handleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast("Removed from Favorites");
      } else {
        next.add(id);
        showToast("Added to Favorites");
      }
      return next;
    });
  };

  const handlePlay = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPlayingId(playingId === id ? null : id);
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return "#FFD700";
    if (rank === 2) return "#C0C0C0";
    if (rank === 3) return "#CD7F32";
    return "rgba(255,255,255,0.4)";
  };

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "#0a0a0a", color: "#fff", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 2,
          pb: 1,
          bgcolor: "#111",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flex: 1, textAlign: "center" }}>
          <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1rem" }}>
            TikTok Billboard Chart
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            Updated weekly
          </Typography>
        </Box>
        <IconButton sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <FilterListIcon />
        </IconButton>
      </Box>

      {/* Chart Header Banner */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #1a0a2e 0%, #16213e 50%, #0f3460 100%)",
          px: 3,
          py: 2.5,
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: 2,
            bgcolor: alpha("#FE2C55", 0.2),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <MusicNoteIcon sx={{ color: "#FE2C55", fontSize: 32 }} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.25 }}>
            Hot 100
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.6)" }}>
            The week's most popular songs across all genres
          </Typography>
        </Box>
      </Box>

      {/* Category Filters */}
      <Box
        sx={{
          display: "flex",
          overflowX: "auto",
          px: 2,
          py: 1.5,
          gap: 1,
          bgcolor: "#111",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {CATEGORIES.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            size="small"
            onClick={() => setActiveCategory(cat)}
            sx={{
              bgcolor: activeCategory === cat ? "#FE2C55" : alpha("#fff", 0.1),
              color: "#fff",
              fontWeight: activeCategory === cat ? 700 : 400,
              flexShrink: 0,
              cursor: "pointer",
              "&:hover": { bgcolor: activeCategory === cat ? "#d4234a" : alpha("#fff", 0.15) },
            }}
          />
        ))}
      </Box>

      {/* Chart List */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {CHART_TRACKS.map((track, index) => {
          const isPlaying = playingId === track.id;
          const isFav = favorites.has(track.id);

          return (
            <Box key={track.id}>
              <Box
                onClick={() => navigate("MusicDetailScreen")}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 1.5,
                  gap: 1.5,
                  cursor: "pointer",
                  bgcolor: isPlaying ? alpha("#FE2C55", 0.08) : "transparent",
                  "&:active": { bgcolor: alpha("#fff", 0.05) },
                  position: "relative",
                }}
              >
                {/* Rank */}
                <Box sx={{ width: 32, flexShrink: 0, textAlign: "center" }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 900,
                      fontSize: track.rank <= 3 ? "1.25rem" : "1rem",
                      color: getRankColor(track.rank),
                      lineHeight: 1,
                    }}
                  >
                    {track.rank}
                  </Typography>
                </Box>

                {/* Album Art */}
                <Box sx={{ position: "relative", flexShrink: 0 }}>
                  <Avatar
                    src={track.art}
                    variant="rounded"
                    sx={{ width: 52, height: 52, borderRadius: 1.5 }}
                  />
                  {isPlaying && (
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "rgba(0,0,0,0.5)",
                        borderRadius: 1.5,
                      }}
                    >
                      <GraphicEqIcon sx={{ color: "#FE2C55", fontSize: 24 }} />
                    </Box>
                  )}
                </Box>

                {/* Track Info */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.25 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: "#fff",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        flex: 1,
                      }}
                    >
                      {track.title}
                    </Typography>
                    <MovementIndicator movement={track.movement} count={track.movementCount} />
                  </Stack>
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
                    {track.artist} · {track.duration}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)", display: "block", fontSize: "0.65rem" }}>
                    {track.plays} videos
                  </Typography>
                </Box>

                {/* Actions */}
                <Stack direction="row" alignItems="center" spacing={0.25}>
                  <IconButton
                    size="small"
                    onClick={(e) => handleFavorite(track.id, e)}
                    sx={{ color: isFav ? "#FE2C55" : "rgba(255,255,255,0.4)", minWidth: 36, minHeight: 36 }}
                  >
                    {isFav ? <FavoriteIcon sx={{ fontSize: 18 }} /> : <FavoriteBorderIcon sx={{ fontSize: 18 }} />}
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={(e) => handlePlay(track.id, e)}
                    sx={{
                      bgcolor: isPlaying ? "#FE2C55" : alpha("#fff", 0.1),
                      color: "#fff",
                      minWidth: 36,
                      minHeight: 36,
                      borderRadius: "50%",
                    }}
                  >
                    {isPlaying ? <PauseIcon sx={{ fontSize: 18 }} /> : <PlayArrowIcon sx={{ fontSize: 18 }} />}
                  </IconButton>
                </Stack>
              </Box>
              {index < CHART_TRACKS.length - 1 && (
                <Divider sx={{ borderColor: "rgba(255,255,255,0.05)", ml: 11 }} />
              )}
            </Box>
          );
        })}

        {/* Use Button Row for each (visible on tap, shown as separate bottom action) */}
        <Box sx={{ px: 3, py: 3, textAlign: "center" }}>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)" }}>
            Tap any track to view details and use it in your video
          </Typography>
        </Box>
      </Box>

      {/* Toast */}
      {toast !== "" && (
        <Box
          sx={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: "rgba(0,0,0,0.9)",
            color: "#fff",
            px: 3,
            py: 1.5,
            borderRadius: 3,
            zIndex: 1000,
            fontSize: "0.875rem",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          {toast}
        </Box>
      )}
    </Box>
  );
}