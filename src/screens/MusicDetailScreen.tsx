import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Slider from "@mui/material/Slider";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShareIcon from "@mui/icons-material/Share";
import DownloadIcon from "@mui/icons-material/Download";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";

const TRACK = {
  id: "flowers",
  title: "Flowers",
  artist: "Miley Cyrus",
  artistAvatar: "https://picsum.photos/seed/miley/80/80",
  albumArt: "https://picsum.photos/seed/flowers-album/300/300",
  duration: "3:20",
  clipDuration: "0:30",
  stats: { videos: "4.8M", favorites: "1.2M" },
  chartRank: "#4 on TikTok Weekly Chart",
  tags: ["Commercial sound", "Trending"],
  lyrics: [
    "I can buy myself flowers",
    "Write my name in the sand",
    "Talk to myself for hours",
    "Say things you don't understand",
    "I can take myself dancing",
    "And I can hold my own hand",
    "Yeah, I can love me better than you can",
  ],
};

const SIMILAR_SOUNDS = [
  {
    id: "cruel-summer",
    title: "Cruel Summer",
    artist: "Taylor Swift",
    art: "https://picsum.photos/seed/cruel/80/80",
  },
  {
    id: "watermelon",
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    art: "https://picsum.photos/seed/watermelon/80/80",
  },
  {
    id: "levitating",
    title: "Levitating",
    artist: "Dua Lipa",
    art: "https://picsum.photos/seed/levitating/80/80",
  },
  {
    id: "blinding",
    title: "Blinding Lights",
    artist: "The Weeknd",
    art: "https://picsum.photos/seed/blinding/80/80",
  },
];

const VIDEOS = [
  {
    id: "v1",
    thumb: "https://picsum.photos/seed/dance1/200/300",
    creator: "@dancequeen99",
    plays: "1.2M",
  },
  {
    id: "v2",
    thumb: "https://picsum.photos/seed/viral1/200/300",
    creator: "@viralmoments",
    plays: "840K",
  },
  {
    id: "v3",
    thumb: "https://picsum.photos/seed/sunset1/200/300",
    creator: "@sunsetvibes",
    plays: "612K",
  },
  {
    id: "v4",
    thumb: "https://picsum.photos/seed/dance2/200/300",
    creator: "@trendyhub",
    plays: "430K",
  },
  {
    id: "v5",
    thumb: "https://picsum.photos/seed/viral2/200/300",
    creator: "@moodboard",
    plays: "310K",
  },
  {
    id: "v6",
    thumb: "https://picsum.photos/seed/sunset2/200/300",
    creator: "@aesthetics",
    plays: "295K",
  },
];

export default function MusicDetailScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [progress, setProgress] = useState(18);
  const [toast, setToast] = useState("");
  const [activeVideoSort, setActiveVideoSort] = useState("Trending");
  const [currentLyricIndex, setCurrentLyricIndex] = useState(2);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleFavorite = () => {
    const next = !isFavorited;
    setIsFavorited(next);
    showToast(next ? "Added to Favorites" : "Removed from Favorites");
  };

  const handleDownload = () => {
    showToast("Can't save video with this sound due to copyright regulations.");
  };

  const handleShare = () => {
    navigate("ShareSheetScreen");
  };

  const handlePlay = () => {
    setIsPlaying((p) => !p);
  };

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 200) {
            setIsPlaying(false);
            return 0;
          }
          return p + 1;
        });
        setCurrentLyricIndex((i) => (i + 1) % TRACK.lyrics.length);
      }, 800);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const progressPercent = (progress / 200) * 100;
  const currentTime = `0:${String(Math.floor(progress / 3)).padStart(2, "0")}`;

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#000",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        pb: 10,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 2,
          pb: 1,
          position: "sticky",
          top: 0,
          zIndex: 10,
          bgcolor: alpha("#000", 0.9),
          backdropFilter: "blur(10px)",
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography
          variant="h6"
          sx={{
            flex: 1,
            textAlign: "center",
            fontWeight: 700,
            fontSize: "1rem",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {TRACK.title}
        </Typography>
        <IconButton sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Hero Section */}
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", px: 3, pt: 2, pb: 1 }}>
        <Box
          component="img"
          src={TRACK.albumArt}
          alt={TRACK.title}
          sx={{
            width: 180,
            height: 180,
            borderRadius: "50%",
            objectFit: "cover",
            border: "3px solid",
            borderColor: "rgba(255,255,255,0.15)",
            animation: isPlaying ? "spin 8s linear infinite" : "none",
            "@keyframes spin": { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
            mb: 2,
          }}
        />
        <Typography variant="h5" sx={{ fontWeight: 800, textAlign: "center", mb: 0.5 }}>
          {TRACK.title}
        </Typography>

        {/* Artist Row */}
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
          <Avatar
            src={TRACK.artistAvatar}
            sx={{ width: 28, height: 28, cursor: "pointer" }}
            onClick={() => navigate("ProfileScreen")}
          />
          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.7)", cursor: "pointer" }}
            onClick={() => navigate("ProfileScreen")}
          >
            {TRACK.artist}
          </Typography>
        </Stack>

        {/* Tags */}
        <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" sx={{ mb: 1 }}>
          {TRACK.tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                bgcolor: alpha("#FE2C55", 0.2),
                color: "#FE2C55",
                fontWeight: 600,
                fontSize: "0.7rem",
              }}
            />
          ))}
        </Stack>

        {/* Chart Rank */}
        <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 2 }}>
          <EmojiEventsIcon sx={{ color: "#FFD700", fontSize: 16 }} />
          <Typography variant="caption" sx={{ color: "#FFD700", fontWeight: 600 }}>
            {TRACK.chartRank}
          </Typography>
        </Stack>
      </Box>

      {/* Player */}
      <Box
        sx={{
          mx: 2,
          mb: 2,
          p: 2,
          borderRadius: 3,
          bgcolor: alpha("#fff", 0.07),
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        {/* Progress */}
        <Slider
          value={progressPercent}
          onChange={(_e, val) => setProgress(((val as number) / 100) * 200)}
          sx={{
            color: "#FE2C55",
            height: 3,
            "& .MuiSlider-thumb": { width: 12, height: 12 },
            mb: 0,
          }}
        />
        <Stack direction="row" justifyContent="space-between" sx={{ mt: -0.5, mb: 1 }}>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            {currentTime}
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            {TRACK.clipDuration}
          </Typography>
        </Stack>

        {/* Controls */}
        <Stack direction="row" alignItems="center" justifyContent="center" spacing={2}>
          <IconButton onClick={handleFavorite} sx={{ color: isFavorited ? "#FE2C55" : "rgba(255,255,255,0.6)", minWidth: 44, minHeight: 44 }}>
            {isFavorited ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <IconButton
            onClick={handlePlay}
            sx={{
              bgcolor: "#FE2C55",
              color: "#fff",
              width: 56,
              height: 56,
              "&:hover": { bgcolor: "#e0243d" },
            }}
          >
            {isPlaying ? <PauseIcon sx={{ fontSize: 28 }} /> : <PlayArrowIcon sx={{ fontSize: 28 }} />}
          </IconButton>
          <IconButton onClick={handleShare} sx={{ color: "rgba(255,255,255,0.6)", minWidth: 44, minHeight: 44 }}>
            <ShareIcon />
          </IconButton>
          <IconButton onClick={handleDownload} sx={{ color: "rgba(255,255,255,0.6)", minWidth: 44, minHeight: 44 }}>
            <DownloadIcon />
          </IconButton>
        </Stack>
      </Box>

      {/* Stats Row */}
      <Stack direction="row" justifyContent="space-around" sx={{ px: 2, mb: 2 }}>
        <Stack alignItems="center" spacing={0.5}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <VideoLibraryIcon sx={{ fontSize: 16, color: "#FE2C55" }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {TRACK.stats.videos}
            </Typography>
          </Stack>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            Videos
          </Typography>
        </Stack>
        <Divider orientation="vertical" flexItem sx={{ bgcolor: "rgba(255,255,255,0.1)" }} />
        <Stack alignItems="center" spacing={0.5}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <FavoriteIcon sx={{ fontSize: 16, color: "#FE2C55" }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {TRACK.stats.favorites}
            </Typography>
          </Stack>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            Favorites
          </Typography>
        </Stack>
        <Divider orientation="vertical" flexItem sx={{ bgcolor: "rgba(255,255,255,0.1)" }} />
        <Stack alignItems="center" spacing={0.5}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <TrendingUpIcon sx={{ fontSize: 16, color: "#FE2C55" }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              +24%
            </Typography>
          </Stack>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            Trending
          </Typography>
        </Stack>
      </Stack>

      {/* Lyrics */}
      <Box sx={{ px: 2, mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
          <MusicNoteIcon sx={{ color: "#FE2C55", fontSize: 18 }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>
            Lyrics Preview
          </Typography>
        </Stack>
        <Box
          sx={{
            p: 2,
            borderRadius: 2,
            bgcolor: alpha("#fff", 0.05),
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {TRACK.lyrics.map((line, idx) => (
            <Typography
              key={idx}
              variant="body2"
              sx={{
                mb: 0.5,
                color: idx === currentLyricIndex ? "#fff" : "rgba(255,255,255,0.35)",
                fontWeight: idx === currentLyricIndex ? 700 : 400,
                fontSize: idx === currentLyricIndex ? "1rem" : "0.85rem",
                transition: "all 0.3s ease",
              }}
            >
              {line}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* Similar Sounds */}
      <Box sx={{ px: 2, mb: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: "rgba(255,255,255,0.9)" }}>
          Similar Sounds
        </Typography>
        <Stack spacing={1}>
          {SIMILAR_SOUNDS.map((sound) => (
            <Box
              key={sound.id}
              onClick={() => navigate("MusicDetailScreen")}
              sx={{
                display: "flex",
                alignItems: "center",
                p: 1,
                borderRadius: 2,
                cursor: "pointer",
                bgcolor: alpha("#fff", 0.05),
                "&:active": { bgcolor: alpha("#fff", 0.1) },
              }}
            >
              <Box
                component="img"
                src={sound.art}
                alt={sound.title}
                sx={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", mr: 1.5 }}
              />
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {sound.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
                  {sound.artist}
                </Typography>
              </Box>
              <PlayArrowIcon sx={{ color: "rgba(255,255,255,0.4)", fontSize: 20 }} />
            </Box>
          ))}
        </Stack>
      </Box>

      {/* Videos using this sound */}
      <Box sx={{ px: 2, mb: 3 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>
            Videos with this sound
          </Typography>
          <Stack direction="row" spacing={0.5}>
            {["Trending", "Latest"].map((sort) => (
              <Chip
                key={sort}
                label={sort}
                size="small"
                onClick={() => setActiveVideoSort(sort)}
                sx={{
                  bgcolor: activeVideoSort === sort ? "#FE2C55" : alpha("#fff", 0.1),
                  color: "#fff",
                  fontWeight: activeVideoSort === sort ? 700 : 400,
                  fontSize: "0.65rem",
                  cursor: "pointer",
                }}
              />
            ))}
          </Stack>
        </Stack>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 0.5,
          }}
        >
          {VIDEOS.map((video) => (
            <Box
              key={video.id}
              onClick={() => navigate("VideoFeedScreen")}
              sx={{
                position: "relative",
                borderRadius: 1,
                overflow: "hidden",
                cursor: "pointer",
                aspectRatio: "2/3",
              }}
            >
              <Box
                component="img"
                src={video.thumb}
                alt={video.creator}
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: 0.5,
                  background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                }}
              >
                <Typography variant="caption" sx={{ color: "#fff", fontSize: "0.6rem", fontWeight: 600 }}>
                  {video.plays}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Toast */}
      {toast !== "" && (
        <Box
          sx={{
            position: "fixed",
            bottom: 80,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(10px)",
            color: "#fff",
            px: 2.5,
            py: 1,
            borderRadius: 3,
            zIndex: 999,
            whiteSpace: "nowrap",
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {toast}
          </Typography>
        </Box>
      )}
    </Box>
  );
}