import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import InputBase from "@mui/material/InputBase";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import HomeIcon from "@mui/icons-material/Home";
import ExploreIcon from "@mui/icons-material/Explore";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PersonIcon from "@mui/icons-material/Person";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const trending = [
  { tag: "#LearnOnTikTok", views: "2.1B" },
  { tag: "#ScienceExperiment", views: "840M" },
  { tag: "#DrawWithMe", views: "512M" },
  { tag: "#KidsCooking", views: "310M" },
  { tag: "#FunnyAnimals", views: "1.2B" },
];

const videos = [
  { title: "Rainbow slime DIY", views: "24K", user: "@craftykids", img: "https://picsum.photos/seed/slime/200/300" },
  { title: "Baby animals compilation", views: "51K", user: "@animallover", img: "https://picsum.photos/seed/animals/200/300" },
  { title: "Kids cooking pasta", views: "18K", user: "@kidschef", img: "https://picsum.photos/seed/pasta/200/300" },
  { title: "Easy magic tricks", views: "33K", user: "@magickids", img: "https://picsum.photos/seed/magic/200/300" },
  { title: "Lego building tips", views: "9.4K", user: "@legofun", img: "https://picsum.photos/seed/lego/200/300" },
  { title: "Cartoon drawing time", views: "15K", user: "@artteacher_kids", img: "https://picsum.photos/seed/cartoon/200/300" },
];

const categories = ["All", "Cars", "Animals", "Science", "Art", "Music", "Sports", "Cooking"];

export default function KidsModeDiscoverScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [searchText, setSearchText] = useState("");
  const [feedTab, setFeedTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searching, setSearching] = useState(false);

  const handleTabChange = (_: unknown, newVal: number) => {
    if (newVal === 0) navigate("KidsModeHomeScreen");
    else if (newVal === 2) navigate("VideoRecordPermissionScreen");
    else if (newVal === 4) navigate("ProfileScreen");
  };

  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#0a0a0a", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Search Bar */}
      <Box sx={{ px: 2, pt: 5, pb: 1.5, bgcolor: "#111" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "rgba(255,255,255,0.1)",
            borderRadius: 3,
            px: 2,
            py: 0.5,
            border: searching ? "1px solid #fe2c55" : "1px solid transparent",
          }}
        >
          <SearchIcon sx={{ color: "rgba(255,255,255,0.5)", mr: 1, fontSize: 20 }} />
          <InputBase
            placeholder="Search videos, hashtags, sounds..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onFocus={() => setSearching(true)}
            onBlur={() => setSearching(false)}
            sx={{
              color: "#fff",
              flex: 1,
              fontSize: 14,
              "& input::placeholder": { color: "rgba(255,255,255,0.4)" },
            }}
          />
          {searchText ? (
            <IconButton onClick={() => setSearchText("")} sx={{ p: 0.5, color: "rgba(255,255,255,0.5)" }}>
              <ClearIcon sx={{ fontSize: 18 }} />
            </IconButton>
          ) : null}
        </Box>
      </Box>

      {/* Categories */}
      <Box sx={{ px: 2, py: 1, overflowX: "auto", display: "flex", gap: 1, bgcolor: "#111", "&::-webkit-scrollbar": { display: "none" } }}>
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            onClick={() => setSelectedCategory(cat)}
            sx={{
              bgcolor: selectedCategory === cat ? "#fe2c55" : "rgba(255,255,255,0.1)",
              color: "#fff",
              fontWeight: selectedCategory === cat ? 700 : 500,
              fontSize: 13,
              height: 34,
              flexShrink: 0,
              "&:hover": { bgcolor: selectedCategory === cat ? "#fe2c55" : "rgba(255,255,255,0.15)" },
            }}
          />
        ))}
      </Box>

      {/* Trending / Latest Tabs */}
      <Box sx={{ bgcolor: "#111", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Tabs
          value={feedTab}
          onChange={(_, v) => setFeedTab(v)}
          sx={{
            minHeight: 44,
            "& .MuiTabs-indicator": { bgcolor: "#fe2c55" },
            px: 2,
          }}
        >
          <Tab
            label="Trending"
            icon={<TrendingUpIcon sx={{ fontSize: 16 }} />}
            iconPosition="start"
            sx={{
              color: feedTab === 0 ? "#fe2c55" : "rgba(255,255,255,0.5)",
              fontSize: 13,
              fontWeight: 700,
              minHeight: 44,
              textTransform: "none",
            }}
          />
          <Tab
            label="Latest"
            sx={{
              color: feedTab === 1 ? "#fe2c55" : "rgba(255,255,255,0.5)",
              fontSize: 13,
              fontWeight: 700,
              minHeight: 44,
              textTransform: "none",
            }}
          />
        </Tabs>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, overflowY: "auto", pb: 8, "&::-webkit-scrollbar": { display: "none" } }}>
        {/* Trending Hashtags */}
        {feedTab === 0 && (
          <Box sx={{ px: 2, pt: 2, pb: 1 }}>
            <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", mb: 1.5, letterSpacing: 1 }}>
              Trending Hashtags
            </Typography>
            {trending.map((t, i) => (
              <Box
                key={i}
                onClick={() => navigate("SearchScreen")}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  py: 1.5,
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  cursor: "pointer",
                  "&:active": { opacity: 0.7 },
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    bgcolor: "rgba(254,44,85,0.15)",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                    flexShrink: 0,
                  }}
                >
                  <Typography sx={{ fontSize: 20 }}>#</Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>{t.tag}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>{t.views} views</Typography>
                </Box>
                <TrendingUpIcon sx={{ color: "#fe2c55", fontSize: 18 }} />
              </Box>
            ))}
          </Box>
        )}

        {/* Video Grid */}
        <Box sx={{ px: 2, pt: 2 }}>
          <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", mb: 1.5, letterSpacing: 1 }}>
            {feedTab === 0 ? "Popular Videos" : "Latest Videos"}
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1 }}>
            {videos.map((v, i) => (
              <Box
                key={i}
                onClick={() => navigate("VideoPlayerScreen")}
                sx={{ position: "relative", borderRadius: 2, overflow: "hidden", aspectRatio: "9/16", cursor: "pointer" }}
              >
                <Box component="img" src={v.img} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(transparent, rgba(0,0,0,0.75))",
                    p: 0.75,
                  }}
                >
                  <Typography sx={{ color: "#fff", fontSize: 10, fontWeight: 700, lineHeight: 1.2 }}>{v.title}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 9 }}>{v.views}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Bottom Navigation */}
      <BottomNavigation
        value={1}
        onChange={handleTabChange}
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "rgba(17,17,17,0.95)",
          backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          height: 64,
          zIndex: 20,
        }}
      >
        <BottomNavigationAction label="Home" icon={<HomeIcon />} sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
        <BottomNavigationAction label="Discover" icon={<ExploreIcon />} sx={{ color: "#fe2c55", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
        <BottomNavigationAction label="Create" icon={<AddCircleIcon sx={{ fontSize: 40 }} />} sx={{ color: "#fe2c55", minWidth: 0 }} />
        <BottomNavigationAction label="Liked" icon={<FavoriteIcon />} sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
        <BottomNavigationAction label="Profile" icon={<PersonIcon />} sx={{ color: "rgba(255,255,255,0.5)", "&.Mui-selected": { color: "#fe2c55" }, minWidth: 0 }} />
      </BottomNavigation>
    </Box>
  );
}