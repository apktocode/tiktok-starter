import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Snackbar from "@mui/material/Snackbar";
import HomeIcon from "@mui/icons-material/Home";
import ExploreIcon from "@mui/icons-material/Explore";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ShareIcon from "@mui/icons-material/Share";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

const videos = [
  {
    id: 1,
    title: "How to draw a cartoon dog 🐶",
    author: "@artteacher_kids",
    likes: "24K",
    comments: "1.2K",
    shares: "3.4K",
    avatar: "https://picsum.photos/seed/artteacher/80/80",
    bg: "https://picsum.photos/seed/dog/400/800",
    music: "Drawing Time - Kids Beats",
  },
  {
    id: 2,
    title: "Easy science experiment at home 🔬",
    author: "@scienceforkids",
    likes: "8.2K",
    comments: "430",
    shares: "1.1K",
    avatar: "https://picsum.photos/seed/science/80/80",
    bg: "https://picsum.photos/seed/science2/400/800",
    music: "Curious Minds - Edu Beats",
  },
  {
    id: 3,
    title: "#DanceChallenge for kids 💃",
    author: "@kidsdance",
    likes: "51K",
    comments: "4.8K",
    shares: "12K",
    avatar: "https://picsum.photos/seed/dance/80/80",
    bg: "https://picsum.photos/seed/dance2/400/800",
    music: "Dance Party - Kids Mix",
  },
];

export default function KidsModeHomeScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [tab, setTab] = useState(0);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [liked, setLiked] = useState<boolean[]>([false, false, false]);
  const [backPressCount, setBackPressCount] = useState(0);
  const [snackOpen, setSnackOpen] = useState(false);
  const [showBreak, setShowBreak] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowBreak(true), 30000);
    return () => clearTimeout(timer);
  }, []);

  const handleLike = (idx: number) => {
    setLiked((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleTabChange = (_: unknown, newVal: number) => {
    if (newVal === 0) {
      setTab(0);
      setCurrentVideo(0);
    } else if (newVal === 1) {
      setTab(1);
      navigate("SearchScreen");
    } else if (newVal === 2) {
      navigate("VideoRecordPermissionScreen");
    } else if (newVal === 3) {
      setTab(3);
    } else if (newVal === 4) {
      setTab(4);
      navigate("ProfileScreen");
    }
  };

  const video = videos[currentVideo];

  if (tab === 3) {
    // Liked Videos inline
    return (
      <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#000", display: "flex", flexDirection: "column" }}>
        <Box sx={{ display: "flex", alignItems: "center", px: 2, pt: 4, pb: 2, bgcolor: "#111" }}>
          <IconButton onClick={() => setTab(0)} sx={{ color: "#fff", mr: 1 }}>
            <ExitToAppIcon />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 18, fontWeight: 700 }}>Liked Videos</Typography>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, p: 1, overflowY: "auto", flex: 1 }}>
          {[
            { title: "Puppy training tips 🐾", views: "3.1K", img: "https://picsum.photos/seed/puppy/200/300" },
            { title: "Easy origami butterfly ✂️", views: "910", img: "https://picsum.photos/seed/origami/200/300" },
            { title: "Funny cat moments 😂", views: "12K", img: "https://picsum.photos/seed/cat/200/300" },
          ].map((v, i) => (
            <Box
              key={i}
              onClick={() => navigate("VideoPlayerScreen")}
              sx={{ position: "relative", borderRadius: 2, overflow: "hidden", cursor: "pointer", aspectRatio: "9/16" }}
            >
              <Box component="img" src={v.img} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(0,0,0,0.7))", p: 1 }}>
                <Typography sx={{ color: "#fff", fontSize: 11, fontWeight: 600, lineHeight: 1.2 }}>{v.title}</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>{v.views} views</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <BottomNavigation
          value={3}
          onChange={handleTabChange}
          sx={{ bgcolor: "#111", borderTop: "1px solid rgba(255,255,255,0.1)", height: 60 }}
        >
          <BottomNavigationAction label="Home" icon={<HomeIcon />} sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
          <BottomNavigationAction label="Discover" icon={<ExploreIcon />} sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
          <BottomNavigationAction label="Create" icon={<AddCircleIcon sx={{ fontSize: 36, color: "#fe2c55" }} />} sx={{ minWidth: 0 }} />
          <BottomNavigationAction label="Liked" icon={<FavoriteIcon />} sx={{ color: "#fe2c55", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
          <BottomNavigationAction label="Profile" icon={<PersonIcon />} sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
        </BottomNavigation>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#000", position: "relative", overflow: "hidden" }}>
      {/* Video Background */}
      <Box
        component="img"
        src={video.bg}
        sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      {/* Gradient overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Top bar */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pt: 5,
          pb: 1,
          zIndex: 10,
        }}
      >
        <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
          <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 16, fontWeight: 600 }}>Following</Typography>
          <Typography sx={{ color: "#fff", fontSize: 16, fontWeight: 700, borderBottom: "2px solid #fff", pb: 0.5 }}>For You</Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 16, fontWeight: 600 }}>Kids</Typography>
        </Box>
      </Box>

      {/* Right Action Sidebar */}
      <Box
        sx={{
          position: "absolute",
          right: 12,
          bottom: 120,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
          zIndex: 10,
        }}
      >
        {/* Author Avatar */}
        <Box sx={{ position: "relative" }}>
          <Avatar
            src={video.avatar}
            sx={{ width: 48, height: 48, border: "2px solid #fff", cursor: "pointer" }}
            onClick={() => navigate("ProfileScreen")}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: -8,
              left: "50%",
              transform: "translateX(-50%)",
              bgcolor: "#fe2c55",
              borderRadius: "50%",
              width: 18,
              height: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography sx={{ color: "#fff", fontSize: 12, lineHeight: 1, fontWeight: 900 }}>+</Typography>
          </Box>
        </Box>

        {/* Like */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5 }}>
          <IconButton
            onClick={() => handleLike(currentVideo)}
            sx={{ color: liked[currentVideo] ? "#fe2c55" : "#fff", p: 0.5 }}
          >
            {liked[currentVideo] ? <FavoriteIcon sx={{ fontSize: 32 }} /> : <FavoriteBorderIcon sx={{ fontSize: 32 }} />}
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{video.likes}</Typography>
        </Box>

        {/* Comment */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5 }}>
          <IconButton sx={{ color: "#fff", p: 0.5 }}>
            <ChatBubbleOutlineIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{video.comments}</Typography>
        </Box>

        {/* Share */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5 }}>
          <IconButton onClick={() => navigate("ShareSheetScreen")} sx={{ color: "#fff", p: 0.5 }}>
            <ShareIcon sx={{ fontSize: 28 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{video.shares}</Typography>
        </Box>

        {/* Music disc */}
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "3px solid rgba(255,255,255,0.6)",
            overflow: "hidden",
            animation: "spin 3s linear infinite",
            "@keyframes spin": { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
          }}
        >
          <Box component="img" src={video.avatar} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Box>
      </Box>

      {/* Bottom info */}
      <Box
        sx={{
          position: "absolute",
          bottom: 72,
          left: 12,
          right: 80,
          zIndex: 10,
        }}
      >
        <Typography
          onClick={() => navigate("ProfileScreen")}
          sx={{ color: "#fff", fontSize: 15, fontWeight: 800, mb: 0.5, cursor: "pointer" }}
        >
          {video.author}
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.9)", fontSize: 13, mb: 1, lineHeight: 1.4 }}>
          {video.title}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            bgcolor: "rgba(255,255,255,0.15)",
            borderRadius: 10,
            px: 1.5,
            py: 0.5,
            backdropFilter: "blur(4px)",
            width: "fit-content",
          }}
          onClick={() => navigate("MusicDetailScreen")}
        >
          <MusicNoteIcon sx={{ color: "#fff", fontSize: 14 }} />
          <Typography sx={{ color: "#fff", fontSize: 12, fontWeight: 500 }}>{video.music}</Typography>
        </Box>
      </Box>

      {/* Swipe indicators */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        {videos.map((_, i) => (
          <Box
            key={i}
            sx={{
              width: 4,
              height: i === currentVideo ? 24 : 4,
              borderRadius: 2,
              bgcolor: i === currentVideo ? "#fff" : "rgba(255,255,255,0.4)",
              transition: "all 0.3s",
            }}
          />
        ))}
      </Box>

      {/* Swipe touch areas */}
      <Box
        sx={{ position: "absolute", top: 80, left: 0, right: 80, bottom: 130, zIndex: 8, cursor: "pointer" }}
        onClick={() => navigate("VideoPlayerScreen")}
        onTouchEnd={(e) => {
          // Simple swipe detection via touch
          const touch = e.changedTouches[0];
          if (touch) {
            setCurrentVideo((prev) => (prev + 1) % videos.length);
          }
        }}
      />

      {/* Bottom Navigation */}
      <BottomNavigation
        value={tab}
        onChange={handleTabChange}
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          height: 64,
          zIndex: 20,
        }}
      >
        <BottomNavigationAction
          label="Home"
          icon={<HomeIcon />}
          sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }}
        />
        <BottomNavigationAction
          label="Discover"
          icon={<ExploreIcon />}
          sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }}
        />
        <BottomNavigationAction
          label="Create"
          icon={<AddCircleIcon sx={{ fontSize: 40 }} />}
          sx={{ color: "#fe2c55", minWidth: 0, "& .MuiBottomNavigationAction-label": { display: "none" } }}
        />
        <BottomNavigationAction
          label="Liked"
          icon={<FavoriteIcon />}
          sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }}
        />
        <BottomNavigationAction
          label="Profile"
          icon={<PersonIcon />}
          sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }}
        />
      </BottomNavigation>

      {/* Screen Time Break Popup */}
      {showBreak && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.85)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 3,
          }}
        >
          <Box
            sx={{
              bgcolor: "#1a1a2e",
              borderRadius: 4,
              p: 4,
              width: "100%",
              maxWidth: 340,
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <Typography sx={{ fontSize: 48, mb: 1 }}>⏰</Typography>
            <Typography sx={{ color: "#fff", fontSize: 22, fontWeight: 800, mb: 1 }}>
              Time's up for today!
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14, mb: 3, lineHeight: 1.6 }}>
              You've reached your screen time limit. Come back tomorrow!
            </Typography>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
              <Box
                onClick={() => setShowBreak(false)}
                sx={{
                  flex: 1,
                  bgcolor: "#fe2c55",
                  color: "#fff",
                  borderRadius: 3,
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                  textAlign: "center",
                  minHeight: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                OK
              </Box>
              <Box
                onClick={() => navigate("SettingsScreen")}
                sx={{
                  flex: 1,
                  bgcolor: "rgba(255,255,255,0.1)",
                  color: "#fff",
                  borderRadius: 3,
                  py: 1.5,
                  fontWeight: 600,
                  fontSize: 16,
                  cursor: "pointer",
                  textAlign: "center",
                  minHeight: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                Edit
              </Box>
            </Box>
          </Box>
        </Box>
      )}

      <Snackbar
        open={snackOpen}
        autoHideDuration={2000}
        onClose={() => setSnackOpen(false)}
        message="Press back again to exit"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}