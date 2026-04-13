import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CheckIcon from "@mui/icons-material/Check";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";

const ONLINE_SOUNDS = [
  {
    id: "espresso",
    title: "Espresso",
    artist: "Sabrina Carpenter",
    duration: "0:15",
    art: "https://picsum.photos/seed/espresso/80/80",
    favorited: true,
  },
  {
    id: "good-luck",
    title: "Good Luck, Babe!",
    artist: "Chappell Roan",
    duration: "0:30",
    art: "https://picsum.photos/seed/goodluck/80/80",
    favorited: false,
  },
  {
    id: "birds",
    title: "BIRDS OF A FEATHER",
    artist: "Billie Eilish",
    duration: "0:28",
    art: "https://picsum.photos/seed/birds/80/80",
    favorited: true,
  },
  {
    id: "too-sweet",
    title: "Too Sweet",
    artist: "Hozier",
    duration: "0:30",
    art: "https://picsum.photos/seed/toosweet/80/80",
    favorited: false,
  },
  {
    id: "flowers",
    title: "Flowers",
    artist: "Miley Cyrus",
    duration: "0:30",
    art: "https://picsum.photos/seed/flowers-album/80/80",
    favorited: false,
  },
  {
    id: "cruel-summer",
    title: "Cruel Summer",
    artist: "Taylor Swift",
    duration: "0:30",
    art: "https://picsum.photos/seed/cruel/80/80",
    favorited: false,
  },
  {
    id: "blinding",
    title: "Blinding Lights",
    artist: "The Weeknd",
    duration: "0:28",
    art: "https://picsum.photos/seed/blinding/80/80",
    favorited: false,
  },
  {
    id: "levitating",
    title: "Levitating",
    artist: "Dua Lipa",
    duration: "0:30",
    art: "https://picsum.photos/seed/levitating/80/80",
    favorited: true,
  },
];

const MY_SOUNDS = [
  {
    id: "original-1",
    title: "original sound - @user123",
    artist: "@user123",
    duration: "0:12",
    art: "https://picsum.photos/seed/original1/80/80",
    favorited: true,
  },
  {
    id: "flowers-saved",
    title: "Flowers",
    artist: "Miley Cyrus",
    duration: "0:30",
    art: "https://picsum.photos/seed/flowers-album/80/80",
    favorited: true,
  },
];

const CATEGORIES = ["Trending", "New", "Pop", "Hip-Hop", "Chill", "Dance"];

export default function SoundPickerScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [playingId, setPlayingId] = useState<string | null>("espresso");
  const [selectedSound, setSelectedSound] = useState<typeof ONLINE_SOUNDS[0] | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set(["espresso", "birds", "levitating", "original-1", "flowers-saved"]));
  const [activeCategory, setActiveCategory] = useState("Trending");
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const handleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        showToast("Added to Favorites");
      }
      return next;
    });
  };

  const handleUse = (sound: typeof ONLINE_SOUNDS[0]) => {
    setSelectedSound(sound);
    setPlayingId(sound.id);
  };

  const handleConfirm = () => {
    navigate("VideoRecordPermissionScreen");
  };

  const getFilteredSounds = () => {
    const list = activeTab === 0 ? ONLINE_SOUNDS : MY_SOUNDS;
    if (!searchQuery) return list;
    return list.filter(
      (s) =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.artist.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const displayedSounds = getFilteredSounds();

  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "#121212", color: "#fff", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 2,
          pb: 1,
          bgcolor: "#1a1a1a",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <IconButton onClick={() => navigate("VideoRecordPermissionScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, textAlign: "center", fontWeight: 700, fontSize: "1rem" }}>
          Add Sound
        </Typography>
        <Box sx={{ width: 44 }} />
      </Box>

      {/* Search Bar */}
      <Box sx={{ px: 2, py: 1.5, bgcolor: "#1a1a1a" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: alpha("#fff", 0.1),
            borderRadius: 3,
            px: 2,
            height: 44,
            gap: 1,
          }}
        >
          <SearchIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20 }} />
          <Box
            component="input"
            placeholder="Search sounds"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            sx={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              color: "#fff",
              fontSize: "0.875rem",
              "&::placeholder": { color: "rgba(255,255,255,0.4)" },
            }}
          />
          {searchQuery && (
            <IconButton
              size="small"
              onClick={() => setSearchQuery("")}
              sx={{ color: "rgba(255,255,255,0.5)", p: 0 }}
            >
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* Tab Bar */}
      <Tabs
        value={activeTab}
        onChange={(_, v) => setActiveTab(v)}
        sx={{
          bgcolor: "#1a1a1a",
          "& .MuiTabs-indicator": { bgcolor: "#FE2C55" },
          "& .MuiTab-root": { color: "rgba(255,255,255,0.5)", fontWeight: 600, fontSize: "0.875rem", minHeight: 44 },
          "& .Mui-selected": { color: "#fff" },
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Tab label="Online Sound Library" sx={{ flex: 1 }} />
        <Tab label="My Sound" sx={{ flex: 1 }} />
      </Tabs>

      {/* Category Chips (Online tab only) */}
      {activeTab === 0 && !searchQuery && (
        <Box
          sx={{
            display: "flex",
            overflowX: "auto",
            px: 2,
            py: 1.5,
            gap: 1,
            bgcolor: "#1a1a1a",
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
                "&:hover": { bgcolor: activeCategory === cat ? "#d4234a" : alpha("#fff", 0.15) },
                flexShrink: 0,
                cursor: "pointer",
              }}
            />
          ))}
        </Box>
      )}

      {/* Sound List */}
      <Box sx={{ flex: 1, overflowY: "auto", pb: selectedSound ? 14 : 2 }}>
        {activeTab === 1 && MY_SOUNDS.length === 0 && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 8, px: 4 }}>
            <MusicNoteIcon sx={{ fontSize: 64, color: "rgba(255,255,255,0.2)", mb: 2 }} />
            <Typography sx={{ color: "rgba(255,255,255,0.5)", textAlign: "center" }}>
              No saved sounds yet. Browse the online library to find sounds you love!
            </Typography>
          </Box>
        )}

        {displayedSounds.length === 0 && searchQuery && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 8, px: 4 }}>
            <SearchIcon sx={{ fontSize: 64, color: "rgba(255,255,255,0.2)", mb: 2 }} />
            <Typography sx={{ color: "rgba(255,255,255,0.5)", textAlign: "center" }}>
              No results for "{searchQuery}". Try different keywords.
            </Typography>
          </Box>
        )}

        {displayedSounds.map((sound, index) => {
          const isPlaying = playingId === sound.id;
          const isSelected = selectedSound?.id === sound.id;
          const isFav = favorites.has(sound.id);

          return (
            <Box key={sound.id}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 1.5,
                  bgcolor: isSelected ? alpha("#FE2C55", 0.1) : "transparent",
                  gap: 1.5,
                  cursor: "pointer",
                  "&:active": { bgcolor: alpha("#fff", 0.05) },
                }}
                onClick={() => handleUse(sound)}
              >
                {/* Album Art */}
                <Box sx={{ position: "relative", flexShrink: 0 }}>
                  <Avatar
                    src={sound.art}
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
                      <GraphicEqIcon sx={{ color: "#FE2C55", fontSize: 24, animation: "pulse 0.8s ease infinite", "@keyframes pulse": { "0%,100%": { transform: "scaleY(1)" }, "50%": { transform: "scaleY(1.4)" } } }} />
                    </Box>
                  )}
                </Box>

                {/* Track Info */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 700,
                      color: isSelected ? "#FE2C55" : "#fff",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      mb: 0.25,
                    }}
                  >
                    {sound.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
                    {sound.artist} · {sound.duration}
                  </Typography>
                </Box>

                {/* Actions */}
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFavorite(sound.id);
                    }}
                    sx={{ color: isFav ? "#FE2C55" : "rgba(255,255,255,0.4)", minWidth: 36, minHeight: 36 }}
                  >
                    {isFav ? <FavoriteIcon sx={{ fontSize: 18 }} /> : <FavoriteBorderIcon sx={{ fontSize: 18 }} />}
                  </IconButton>

                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPlayingId(isPlaying ? null : sound.id);
                    }}
                    sx={{
                      bgcolor: isSelected ? "#FE2C55" : alpha("#fff", 0.1),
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
              {index < displayedSounds.length - 1 && (
                <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 9 }} />
              )}
            </Box>
          );
        })}
      </Box>

      {/* Selected Sound Bar */}
      {selectedSound && (
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: "#1a1a1a",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Avatar
            src={selectedSound.art}
            variant="rounded"
            sx={{ width: 40, height: 40, borderRadius: 1 }}
          />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {selectedSound.title}
            </Typography>
            <Typography variant="caption" sx={{ color: "#FE2C55", fontWeight: 600 }}>
              Added sound
            </Typography>
          </Box>
          <IconButton
            size="small"
            onClick={() => setSelectedSound(null)}
            sx={{ color: "rgba(255,255,255,0.5)", minWidth: 36, minHeight: 36 }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
          <Box
            onClick={handleConfirm}
            sx={{
              bgcolor: "#FE2C55",
              color: "#fff",
              borderRadius: 2,
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: "0.875rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              minHeight: 44,
            }}
          >
            <CheckIcon sx={{ fontSize: 18 }} />
            Confirm
          </Box>
        </Box>
      )}

      {/* Toast */}
      {toast !== "" && (
        <Box
          sx={{
            position: "fixed",
            bottom: selectedSound ? 100 : 20,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: "rgba(0,0,0,0.85)",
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