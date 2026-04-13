import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Slider from "@mui/material/Slider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import ShareIcon from "@mui/icons-material/Share";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";

const VIDEO_DATA = {
  id: "v1",
  thumbnail: "https://picsum.photos/seed/player1/400/700",
  author: "dancequeen_mia",
  authorAvatar: "https://picsum.photos/seed/mia/100/100",
  caption: "This dance trend is taking over 🔥 Can you do it? Drop a 👏 if you nailed it! #fyp #dance #viral #trending",
  likes: "2.1M",
  comments: "18.4K",
  shares: "45.2K",
  music: "Original Sound - dancequeen_mia",
  effectName: "Glow Filter",
  views: "14.3M",
  duration: 28,
};

const COMMENTS = [
  { id: "c1", user: "user_sam", avatar: "https://picsum.photos/seed/sam/40/40", text: "Omg this is everything 😍", likes: "12.3K", time: "2h" },
  { id: "c2", user: "tiktok_fan99", avatar: "https://picsum.photos/seed/fan/40/40", text: "I tried this and failed 😭 #relatable", likes: "8.1K", time: "3h" },
  { id: "c3", user: "dance_pro_liz", avatar: "https://picsum.photos/seed/liz/40/40", text: "Tutorial please!! 🙏🙏🙏", likes: "5.7K", time: "4h" },
  { id: "c4", user: "vibes_only_raj", avatar: "https://picsum.photos/seed/raj/40/40", text: "The music choice is perfect for this", likes: "3.2K", time: "5h" },
];

const VideoPlayerScreen: React.FC<{ navigate: (screen: string) => void }> = ({ navigate }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(35);
  const [showComments, setShowComments] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#000", position: "relative", overflow: "hidden" }}>
      {/* Video background */}
      <Box
        sx={{ position: "absolute", inset: 0, cursor: "pointer" }}
        onClick={() => setIsPlaying(!isPlaying)}
      >
        <Box
          component="img"
          src={VIDEO_DATA.thumbnail}
          alt="video"
          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </Box>

      {/* Play/Pause overlay */}
      {!isPlaying && (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            bgcolor: "rgba(0,0,0,0.5)",
            borderRadius: "50%",
            p: 2,
            zIndex: 5,
          }}
        >
          <PlayArrowIcon sx={{ fontSize: 48, color: "#fff" }} />
        </Box>
      )}

      {/* Top bar */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          pt: 1.5,
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#fff" }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
          {VIDEO_DATA.views} views
        </Typography>
        <IconButton onClick={() => setIsMuted(!isMuted)} sx={{ color: "#fff" }}>
          {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
        </IconButton>
      </Box>

      {/* Right actions */}
      <Box
        sx={{
          position: "absolute",
          right: 8,
          bottom: showComments ? "55vh" : 120,
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          transition: "bottom 0.3s",
        }}
      >
        <Avatar
          src={VIDEO_DATA.authorAvatar}
          onClick={() => navigate("ProfileScreen")}
          sx={{ width: 48, height: 48, border: "2px solid #fff", cursor: "pointer" }}
        />
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton
            onClick={() => setLiked(!liked)}
            sx={{ color: liked ? "#fe2c55" : "#fff", p: 0.5 }}
          >
            <FavoriteIcon sx={{ fontSize: 32 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12 }}>
            {liked ? "2.1M+" : VIDEO_DATA.likes}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton onClick={() => setShowComments(!showComments)} sx={{ color: "#fff", p: 0.5 }}>
            <ChatBubbleIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12 }}>{VIDEO_DATA.comments}</Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton sx={{ color: "#fff", p: 0.5 }}>
            <BookmarkIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12 }}>Save</Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton onClick={() => navigate("ShareSheetScreen")} sx={{ color: "#fff", p: 0.5 }}>
            <ShareIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12 }}>{VIDEO_DATA.shares}</Typography>
        </Box>
      </Box>

      {/* Bottom info */}
      {!showComments && (
        <Box
          sx={{
            position: "absolute",
            bottom: 20,
            left: 12,
            right: 80,
            zIndex: 10,
          }}
        >
          <Typography
            onClick={() => navigate("ProfileScreen")}
            sx={{ color: "#fff", fontWeight: 700, fontSize: 16, mb: 0.5, cursor: "pointer" }}
          >
            @{VIDEO_DATA.author}
          </Typography>
          <Typography sx={{ color: "#fff", fontSize: 14, mb: 1, lineHeight: 1.4 }}>
            {VIDEO_DATA.caption}
          </Typography>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 13, color: "#25f4ee !important" }} />}
            label={VIDEO_DATA.effectName}
            onClick={() => navigate("EffectDetailScreen")}
            size="small"
            sx={{
              bgcolor: "rgba(0,0,0,0.5)",
              color: "#25f4ee",
              border: "1px solid #25f4ee",
              mb: 1,
              cursor: "pointer",
              fontSize: 12,
            }}
          />
          <Box
            onClick={() => navigate("MusicDetailScreen")}
            sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "pointer" }}
          >
            <MusicNoteIcon sx={{ fontSize: 14, color: "#fff" }} />
            <Typography sx={{ color: "#fff", fontSize: 13, flex: 1, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
              {VIDEO_DATA.music}
            </Typography>
          </Box>
          {/* Progress bar */}
          <Slider
            value={progress}
            onChange={(_, v) => setProgress(v as number)}
            sx={{
              color: "#fe2c55",
              mt: 1,
              "& .MuiSlider-thumb": { width: 12, height: 12 },
              "& .MuiSlider-rail": { bgcolor: "rgba(255,255,255,0.3)" },
            }}
          />
        </Box>
      )}

      {/* Comments panel */}
      {showComments && (
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "55vh",
            bgcolor: "#1a1a1a",
            borderRadius: "16px 16px 0 0",
            zIndex: 20,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ p: 2, borderBottom: "1px solid #2a2a2a", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
              {VIDEO_DATA.comments} comments
            </Typography>
            <IconButton onClick={() => setShowComments(false)} sx={{ color: "#fff", p: 0.5 }}>
              <ArrowBackIcon sx={{ transform: "rotate(270deg)" }} />
            </IconButton>
          </Box>
          <Box sx={{ flex: 1, overflow: "auto", px: 2, py: 1 }}>
            {COMMENTS.map((c) => (
              <Box key={c.id} sx={{ display: "flex", gap: 1.5, mb: 2 }}>
                <Avatar src={c.avatar} sx={{ width: 36, height: 36 }} />
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: "#888", fontSize: 12, mb: 0.3 }}>
                    {c.user} · {c.time}
                  </Typography>
                  <Typography sx={{ color: "#fff", fontSize: 14 }}>{c.text}</Typography>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <IconButton sx={{ color: "#888", p: 0.3 }}>
                    <FavoriteIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                  <Typography sx={{ color: "#888", fontSize: 11 }}>{c.likes}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ px: 2, py: 1.5, borderTop: "1px solid #2a2a2a", display: "flex", gap: 1 }}>
            <TextField
              placeholder="Add comment..."
              size="small"
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#fff",
                  bgcolor: "#2a2a2a",
                  borderRadius: 3,
                  "& fieldset": { border: "none" },
                },
                "& input::placeholder": { color: "#888" },
              }}
            />
            <Button
              variant="contained"
              sx={{ bgcolor: "#fe2c55", borderRadius: 3, textTransform: "none", minWidth: 60 }}
            >
              Post
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default VideoPlayerScreen;