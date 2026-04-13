import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import InputBase from "@mui/material/InputBase";
import CircularProgress from "@mui/material/CircularProgress";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import TagIcon from "@mui/icons-material/Tag";
import VerifiedIcon from "@mui/icons-material/Verified";
import LiveTvIcon from "@mui/icons-material/LiveTv";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";

const RESULT_TABS = ["Top", "Videos", "Users", "Sounds", "Hashtags", "Live"];

const VIDEO_RESULTS = [
  {
    id: "v1",
    thumbnail: "https://picsum.photos/seed/cook1/300/400",
    views: "4.2M views",
    caption: "#cookinghacks Life-changing kitchen tips you need to know",
    author: "tasty",
    sound: "Original Sound - tasty",
    likes: "312K",
  },
  {
    id: "v2",
    thumbnail: "https://picsum.photos/seed/cook2/300/400",
    views: "8.1M views",
    caption: "The BEST cooking hacks I learned in culinary school",
    author: "gordonramsay",
    sound: "Cooking Vibes - Chef Mix",
    likes: "1.2M",
  },
  {
    id: "v3",
    thumbnail: "https://picsum.photos/seed/cook3/300/400",
    views: "2.7M views",
    caption: "5 cooking hacks that will save you time every week",
    author: "kitchenwizard",
    sound: "Kitchen Radio - LoFi",
    likes: "198K",
  },
  {
    id: "v4",
    thumbnail: "https://picsum.photos/seed/cook4/300/400",
    views: "1.5M views",
    caption: "Budget cooking hacks for college students 🍳",
    author: "budgetchef",
    sound: "Chill Beats - StudyMix",
    likes: "87K",
  },
];

const USER_RESULTS = [
  {
    id: "u1",
    avatar: "https://picsum.photos/seed/tasty/80/80",
    displayName: "Tasty",
    username: "tasty",
    followers: "32.1M followers",
    verified: true,
  },
  {
    id: "u2",
    avatar: "https://picsum.photos/seed/gordonr/80/80",
    displayName: "Gordon Ramsay",
    username: "gordonramsay",
    followers: "21.4M followers",
    verified: true,
  },
  {
    id: "u3",
    avatar: "https://picsum.photos/seed/kitchenwiz/80/80",
    displayName: "Kitchen Wizard",
    username: "kitchenwizard",
    followers: "3.4M followers",
    verified: false,
  },
  {
    id: "u4",
    avatar: "https://picsum.photos/seed/cookmaster/80/80",
    displayName: "Cook Master Pro",
    username: "cookmasterpro",
    followers: "1.2M followers",
    verified: false,
  },
  {
    id: "u5",
    avatar: "https://picsum.photos/seed/shereen/80/80",
    displayName: "Cooking with Shereen",
    username: "cookingwithshereen",
    followers: "2.1M followers",
    verified: false,
  },
];

const HASHTAG_RESULTS = [
  { id: "h1", tag: "#CookingHacks", count: "1.2B videos" },
  { id: "h2", tag: "#KitchenTips", count: "540M videos" },
  { id: "h3", tag: "#CookingTips", count: "800M videos" },
  { id: "h4", tag: "#FoodHacks", count: "430M videos" },
  { id: "h5", tag: "#EasyRecipes", count: "910M videos" },
];

const SOUND_RESULTS = [
  {
    id: "s1",
    art: "https://picsum.photos/seed/sound1/80/80",
    name: "Cooking Vibes",
    artist: "Chef Music",
    videoCount: "42K videos",
  },
  {
    id: "s2",
    art: "https://picsum.photos/seed/sound2/80/80",
    name: "Kitchen Radio - LoFi",
    artist: "LoFi Beats",
    videoCount: "18K videos",
  },
  {
    id: "s3",
    art: "https://picsum.photos/seed/sound3/80/80",
    name: "Gourmet Dreams",
    artist: "FoodSoundtrack",
    videoCount: "9.3K videos",
  },
];

const LIVE_RESULTS = [
  {
    id: "l1",
    thumbnail: "https://picsum.photos/seed/live1/300/200",
    creator: "Chef Maria",
    viewers: "12.4K",
    category: "Cooking",
  },
  {
    id: "l2",
    thumbnail: "https://picsum.photos/seed/live2/300/200",
    creator: "Street Food King",
    viewers: "8.7K",
    category: "Food",
  },
  {
    id: "l3",
    thumbnail: "https://picsum.photos/seed/live3/300/200",
    creator: "Baking with Mia",
    viewers: "5.1K",
    category: "Baking",
  },
];

const TOP_HASHTAG = { tag: "#CookingHacks", count: "1.2B videos" };

export default function SearchResultsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("cooking hacks");
  const [activeTab, setActiveTab] = useState(0);
  const [followedUsers, setFollowedUsers] = useState<Record<string, boolean>>({});
  const [loading] = useState(false);

  const toggleFollow = (id: string) => {
    setFollowedUsers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTopTab = () => (
    <Box sx={{ px: 2, pb: 2 }}>
      {/* Hashtag highlight */}
      <Box
        onClick={() => navigate("SearchScreen")}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          py: 1.5,
          cursor: "pointer",
          borderBottom: "1px solid",
          borderColor: alpha("#fff", 0.08),
        }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            bgcolor: alpha("#fe2c55", 0.15),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TagIcon sx={{ color: "#fe2c55", fontSize: 24 }} />
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 600 }}>
            {TOP_HASHTAG.tag}
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {TOP_HASHTAG.count}
          </Typography>
        </Box>
      </Box>

      {/* Top user */}
      {USER_RESULTS.slice(0, 1).map((user) => (
        <Box
          key={user.id}
          onClick={() => navigate("ProfileScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            py: 1.5,
            cursor: "pointer",
            borderBottom: "1px solid",
            borderColor: alpha("#fff", 0.08),
          }}
        >
          <Avatar src={user.avatar} sx={{ width: 48, height: 48 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>
                {user.displayName}
              </Typography>
              {user.verified && <VerifiedIcon sx={{ fontSize: 14, color: "#20d5ec" }} />}
            </Box>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              @{user.username} · {user.followers}
            </Typography>
          </Box>
          <Button
            size="small"
            variant={followedUsers[user.id] ? "outlined" : "contained"}
            onClick={(e) => { e.stopPropagation(); toggleFollow(user.id); }}
            sx={{
              borderRadius: 5,
              textTransform: "none",
              minWidth: 80,
              height: 36,
              fontWeight: 600,
              bgcolor: followedUsers[user.id] ? "transparent" : "#fe2c55",
              borderColor: followedUsers[user.id] ? alpha("#fff", 0.3) : undefined,
              color: followedUsers[user.id] ? "text.primary" : "white",
              "&:hover": { bgcolor: followedUsers[user.id] ? alpha("#fff", 0.1) : "#e0253f" },
            }}
          >
            {followedUsers[user.id] ? "Following" : "Follow"}
          </Button>
        </Box>
      ))}

      {/* Top videos grid */}
      <Typography variant="subtitle2" sx={{ color: "text.secondary", fontWeight: 600, mt: 2, mb: 1.5 }}>
        Videos
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
        {VIDEO_RESULTS.slice(0, 4).map((v) => (
          <Box
            key={v.id}
            onClick={() => navigate("VideoPlayerScreen")}
            sx={{ position: "relative", borderRadius: 1, overflow: "hidden", aspectRatio: "9/16", cursor: "pointer" }}
          >
            <Box
              component="img"
              src={v.thumbnail}
              sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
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
              <Typography variant="caption" sx={{ color: "white", fontWeight: 600, fontSize: "0.7rem" }}>
                {v.views}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );

  const renderVideosTab = () => (
    <Box sx={{ pb: 2 }}>
      {VIDEO_RESULTS.map((v) => (
        <Box
          key={v.id}
          onClick={() => navigate("VideoPlayerScreen")}
          sx={{
            display: "flex",
            gap: 1.5,
            px: 2,
            py: 1.5,
            cursor: "pointer",
            borderBottom: "1px solid",
            borderColor: alpha("#fff", 0.06),
            "&:hover": { bgcolor: alpha("#fff", 0.04) },
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: 80,
              height: 110,
              borderRadius: 1,
              overflow: "hidden",
              flexShrink: 0,
              bgcolor: "grey.900",
            }}
          >
            <Box
              component="img"
              src={v.thumbnail}
              sx={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <PlayCircleOutlineIcon
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "rgba(255,255,255,0.8)",
                fontSize: 28,
              }}
            />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="body2"
              sx={{
                color: "text.primary",
                fontWeight: 500,
                mb: 0.5,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {v.caption}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.5 }}>
              @{v.author}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {v.views}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.25 }}>
                <FavoriteIcon sx={{ fontSize: 12, color: "text.secondary" }} />
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {v.likes}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
              <MusicNoteIcon sx={{ fontSize: 12, color: "text.secondary" }} />
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
              >
                {v.sound}
              </Typography>
            </Box>
          </Box>
        </Box>
      ))}
      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
          <CircularProgress size={24} sx={{ color: "#fe2c55" }} />
        </Box>
      )}
    </Box>
  );

  const renderUsersTab = () => (
    <Box sx={{ pb: 2 }}>
      {USER_RESULTS.map((user) => (
        <Box
          key={user.id}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            px: 2,
            py: 1.5,
            borderBottom: "1px solid",
            borderColor: alpha("#fff", 0.06),
          }}
        >
          <Avatar
            src={user.avatar}
            sx={{ width: 52, height: 52, cursor: "pointer" }}
            onClick={() => navigate("ProfileScreen")}
          />
          <Box sx={{ flex: 1, minWidth: 0, cursor: "pointer" }} onClick={() => navigate("ProfileScreen")}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: "text.primary" }}>
                {user.displayName}
              </Typography>
              {user.verified && <VerifiedIcon sx={{ fontSize: 15, color: "#20d5ec" }} />}
            </Box>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
              @{user.username}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {user.followers}
            </Typography>
          </Box>
          <Button
            size="small"
            variant={followedUsers[user.id] ? "outlined" : "contained"}
            onClick={() => toggleFollow(user.id)}
            sx={{
              borderRadius: 5,
              textTransform: "none",
              minWidth: 88,
              height: 36,
              fontWeight: 600,
              bgcolor: followedUsers[user.id] ? "transparent" : "#fe2c55",
              borderColor: followedUsers[user.id] ? alpha("#fff", 0.3) : undefined,
              color: followedUsers[user.id] ? "text.primary" : "white",
              "&:hover": { bgcolor: followedUsers[user.id] ? alpha("#fff", 0.1) : "#e0253f" },
            }}
          >
            {followedUsers[user.id] ? "Following" : "Follow"}
          </Button>
        </Box>
      ))}
    </Box>
  );

  const renderHashtagsTab = () => (
    <Box sx={{ pb: 2 }}>
      {HASHTAG_RESULTS.map((h) => (
        <Box
          key={h.id}
          onClick={() => navigate("SearchScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            px: 2,
            py: 1.5,
            cursor: "pointer",
            borderBottom: "1px solid",
            borderColor: alpha("#fff", 0.06),
            "&:hover": { bgcolor: alpha("#fff", 0.04) },
            minHeight: 60,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              bgcolor: alpha("#fe2c55", 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <TagIcon sx={{ color: "#fe2c55", fontSize: 24 }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 600 }}>
              {h.tag}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {h.count}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  const renderSoundsTab = () => (
    <Box sx={{ pb: 2 }}>
      {SOUND_RESULTS.map((s) => (
        <Box
          key={s.id}
          onClick={() => navigate("MusicDetailScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            px: 2,
            py: 1.5,
            cursor: "pointer",
            borderBottom: "1px solid",
            borderColor: alpha("#fff", 0.06),
            "&:hover": { bgcolor: alpha("#fff", 0.04) },
            minHeight: 60,
          }}
        >
          <Box
            component="img"
            src={s.art}
            sx={{ width: 52, height: 52, borderRadius: 1, objectFit: "cover", flexShrink: 0 }}
          />
          <Box>
            <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 600 }}>
              {s.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
              {s.artist}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {s.videoCount}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  const renderLiveTab = () => (
    <Box sx={{ px: 2, pb: 2 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, mt: 1.5 }}>
        {LIVE_RESULTS.map((l) => (
          <Box
            key={l.id}
            onClick={() => navigate("VideoPlayerScreen")}
            sx={{ position: "relative", borderRadius: 1.5, overflow: "hidden", cursor: "pointer" }}
          >
            <Box
              component="img"
              src={l.thumbnail}
              sx={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }}
            />
            <Box
              sx={{
                position: "absolute",
                top: 6,
                left: 6,
                bgcolor: "#fe2c55",
                color: "white",
                px: 0.75,
                py: 0.25,
                borderRadius: 0.5,
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700, fontSize: "0.65rem", letterSpacing: 0.5 }}>
                LIVE
              </Typography>
            </Box>
            <Box
              sx={{
                position: "absolute",
                top: 6,
                right: 6,
                bgcolor: "rgba(0,0,0,0.6)",
                color: "white",
                px: 0.75,
                py: 0.25,
                borderRadius: 0.5,
                display: "flex",
                alignItems: "center",
                gap: 0.25,
              }}
            >
              <LiveTvIcon sx={{ fontSize: 10 }} />
              <Typography variant="caption" sx={{ fontSize: "0.65rem" }}>
                {l.viewers}
              </Typography>
            </Box>
            <Box sx={{ p: 0.75, bgcolor: "background.paper" }}>
              <Typography variant="caption" sx={{ color: "text.primary", fontWeight: 600, display: "block" }}>
                {l.creator}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.65rem" }}>
                {l.category}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );

  const tabContent = [
    renderTopTab,
    renderVideosTab,
    renderUsersTab,
    renderSoundsTab,
    renderHashtagsTab,
    renderLiveTab,
  ];

  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: "background.default", overflow: "hidden" }}>
      {/* Search bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          py: 1,
          gap: 1,
          bgcolor: "background.default",
          borderBottom: "1px solid",
          borderColor: "divider",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            bgcolor: alpha("#fff", 0.1),
            borderRadius: 2,
            px: 1.5,
            minHeight: 44,
          }}
        >
          <SearchIcon sx={{ color: "text.secondary", mr: 1, fontSize: 20, flexShrink: 0 }} />
          <InputBase
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && navigate("SearchScreen")}
            sx={{ flex: 1, color: "text.primary", fontSize: "0.9rem" }}
          />
          {query.length > 0 && (
            <IconButton
              size="small"
              onClick={() => setQuery("")}
              sx={{ color: "text.secondary", p: 0.25, minWidth: 32, minHeight: 32 }}
            >
              <CloseIcon sx={{ fontSize: 18 }} />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: "1px solid", borderColor: "divider", bgcolor: "background.default" }}>
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          variant="scrollable"
          scrollButtons={false}
          sx={{
            "& .MuiTabs-indicator": { bgcolor: "#fe2c55", height: 3, borderRadius: 2 },
            "& .MuiTab-root": {
              color: "text.secondary",
              textTransform: "none",
              fontWeight: 500,
              minWidth: 64,
              fontSize: "0.9rem",
            },
            "& .Mui-selected": { color: "text.primary", fontWeight: 700 },
          }}
        >
          {RESULT_TABS.map((t) => (
            <Tab key={t} label={t} />
          ))}
        </Tabs>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, overflow: "auto" }}>
        {tabContent[activeTab]?.()}
      </Box>

      {/* Bottom nav spacer */}
      <Box sx={{ height: 80 }} />
    </Box>
  );
}