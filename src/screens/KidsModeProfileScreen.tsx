import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Divider from "@mui/material/Divider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SettingsIcon from "@mui/icons-material/Settings";
import EditIcon from "@mui/icons-material/Edit";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const myVideos = [
  { title: "My art project 🎨", plays: "1.2K", img: "https://picsum.photos/seed/myart/200/350" },
  { title: "Dancing with my dog 🐕", plays: "3.4K", img: "https://picsum.photos/seed/mydog/200/350" },
  { title: "Cake decorating 🎂", plays: "890", img: "https://picsum.photos/seed/mycake/200/350" },
];

const likedVideos = [
  { title: "Puppy training tips 🐾", plays: "3.1K", img: "https://picsum.photos/seed/puppy/200/350" },
  { title: "Easy origami butterfly ✂️", plays: "910", img: "https://picsum.photos/seed/origami/200/350" },
  { title: "Funny cat moments 😂", plays: "12K", img: "https://picsum.photos/seed/cats/200/350" },
];

export default function KidsModeProfileScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeTab, setActiveTab] = useState(0);

  const displayVideos = activeTab === 0 ? myVideos : likedVideos;

  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#0a0a0a", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          pt: 4.5,
          pb: 1,
          bgcolor: "#111",
        }}
      >
        <IconButton onClick={() => navigate("KidsModeHomeScreen")} sx={{ color: "#fff" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>@emma_draws</Typography>
        <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: "#fff" }}>
          <SettingsIcon />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", "&::-webkit-scrollbar": { display: "none" } }}>
        {/* Profile Info */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 3, pb: 2, px: 3, bgcolor: "#111" }}>
          {/* Avatar */}
          <Box sx={{ position: "relative", mb: 2 }}>
            <Avatar
              src="https://picsum.photos/seed/emmakids/160/160"
              sx={{ width: 96, height: 96, border: "3px solid #fe2c55" }}
            />
            <Box
              onClick={() => navigate("EditProfileScreen")}
              sx={{
                position: "absolute",
                bottom: 0,
                right: 0,
                bgcolor: "#fe2c55",
                borderRadius: "50%",
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                border: "2px solid #111",
              }}
            >
              <EditIcon sx={{ color: "#fff", fontSize: 14 }} />
            </Box>
          </Box>

          {/* Name */}
          <Typography sx={{ color: "#fff", fontSize: 20, fontWeight: 800, mb: 0.3 }}>Emma T.</Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 14, mb: 2.5 }}>@emma_draws</Typography>

          {/* Stats */}
          <Box sx={{ display: "flex", gap: 4, mb: 2.5 }}>
            {[
              { label: "Following", value: "5" },
              { label: "Followers", value: "12" },
              { label: "Likes", value: "47" },
            ].map((stat) => (
              <Box key={stat.label} sx={{ textAlign: "center", cursor: "pointer" }}>
                <Typography sx={{ color: "#fff", fontSize: 20, fontWeight: 800, lineHeight: 1 }}>{stat.value}</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12, mt: 0.3 }}>{stat.label}</Typography>
              </Box>
            ))}
          </Box>

          {/* Edit Profile Button */}
          <Box
            onClick={() => navigate("EditProfileScreen")}
            sx={{
              width: "100%",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: 2,
              py: 1.2,
              textAlign: "center",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              mb: 1.5,
              minHeight: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              "&:active": { bgcolor: "rgba(255,255,255,0.05)" },
            }}
          >
            Edit profile
          </Box>

          {/* Bio */}
          <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 13, textAlign: "center", lineHeight: 1.5 }}>
            I love drawing, dancing, and baking! 🎨💃🍰
          </Typography>
        </Box>

        <Divider sx={{ bgcolor: "rgba(255,255,255,0.08)" }} />

        {/* Tabs */}
        <Box sx={{ bgcolor: "#111" }}>
          <Tabs
            value={activeTab}
            onChange={(_, v) => setActiveTab(v)}
            sx={{
              "& .MuiTabs-indicator": { bgcolor: "#fe2c55" },
              minHeight: 48,
            }}
            variant="fullWidth"
          >
            <Tab
              icon={<PlayArrowIcon sx={{ fontSize: 22 }} />}
              sx={{
                color: activeTab === 0 ? "#fff" : "rgba(255,255,255,0.4)",
                minHeight: 48,
              }}
            />
            <Tab
              icon={<BookmarkBorderIcon sx={{ fontSize: 22 }} />}
              sx={{
                color: activeTab === 1 ? "#fff" : "rgba(255,255,255,0.4)",
                minHeight: 48,
              }}
            />
          </Tabs>
        </Box>

        {/* Video Grid */}
        {displayVideos.length > 0 ? (
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0.5, p: 0.5 }}>
            {displayVideos.map((v, i) => (
              <Box
                key={i}
                onClick={() => navigate("VideoPlayerScreen")}
                sx={{
                  position: "relative",
                  aspectRatio: "9/16",
                  overflow: "hidden",
                  cursor: "pointer",
                  "&:active": { opacity: 0.8 },
                }}
              >
                <Box component="img" src={v.img} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                    p: 0.75,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.3,
                  }}
                >
                  <PlayArrowIcon sx={{ color: "#fff", fontSize: 12 }} />
                  <Typography sx={{ color: "#fff", fontSize: 10, fontWeight: 700 }}>{v.plays}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: 8,
              gap: 1.5,
            }}
          >
            <FavoriteBorderIcon sx={{ color: "rgba(255,255,255,0.2)", fontSize: 48 }} />
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>No videos yet</Typography>
          </Box>
        )}

        {/* Drafts Button */}
        <Box sx={{ px: 2, py: 2 }}>
          <Box
            onClick={() => navigate("ProfileScreen")}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: "rgba(255,255,255,0.05)",
              borderRadius: 2,
              px: 2,
              py: 1.5,
              cursor: "pointer",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <BookmarkBorderIcon sx={{ color: "rgba(255,255,255,0.6)", fontSize: 20 }} />
              <Box>
                <Typography sx={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>Drafts</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>2 saved drafts</Typography>
              </Box>
            </Box>
            <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: 18 }}>›</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}