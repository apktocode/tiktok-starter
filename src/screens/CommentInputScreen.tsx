import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Badge from "@mui/material/Badge";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import ImageIcon from "@mui/icons-material/Image";
import MicIcon from "@mui/icons-material/Mic";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import SendIcon from "@mui/icons-material/Send";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import LinkIcon from "@mui/icons-material/Link";

const COMMENTS = [
  {
    id: 1,
    user: "jake_travels",
    avatar: "https://picsum.photos/seed/jake/80/80",
    text: "This is absolutely stunning! Which temple is this exactly? I need to add it to my list 🙏",
    likes: 1204,
    time: "2d",
    replies: 14,
    verified: false,
  },
  {
    id: 2,
    user: "wanderlust_sofia",
    avatar: "https://picsum.photos/seed/sofia/80/80",
    text: "Bali has been on my bucket list forever. Your content always makes me want to book a flight immediately ✈️",
    likes: 876,
    time: "1d",
    replies: 8,
    verified: true,
  },
  {
    id: 3,
    user: "foodie_adventures",
    avatar: "https://picsum.photos/seed/foodie/80/80",
    text: "The lighting in this video is 🤌 Did you use any ND filters?",
    likes: 543,
    time: "23h",
    replies: 5,
    verified: false,
  },
  {
    id: 4,
    user: "baliphotography",
    avatar: "https://picsum.photos/seed/bali99/80/80",
    text: "As someone who lives in Bali, this warms my heart 🌿 The temples are even more magical at sunrise!",
    likes: 2100,
    time: "19h",
    replies: 31,
    verified: false,
  },
  {
    id: 5,
    user: "travel_inspo_daily",
    avatar: "https://picsum.photos/seed/travel22/80/80",
    text: "Saved and shared! Your travel guides are literally the best on the app",
    likes: 389,
    time: "12h",
    replies: 2,
    verified: false,
  },
];

const SUGGESTED_QUESTIONS = [
  "Which temple is your favorite?",
  "Best time to visit Bali?",
  "Is it budget-friendly?",
];

export default function CommentInputScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [comment, setComment] = useState("");
  const [sortMode, setSortMode] = useState<"Trending" | "Latest">("Trending");
  const [showMentionSearch, setShowMentionSearch] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [imageAttached, setImageAttached] = useState(false);

  const charCount = 280 - comment.length;

  const handleSend = () => {
    if (comment.trim()) {
      setComment("");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#121212",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          pt: 2,
          pb: 1,
          bgcolor: "#121212",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <IconButton
          onClick={() => navigate("VideoPlayerScreen")}
          sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>
          847 Comments
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          {(["Trending", "Latest"] as const).map((m) => (
            <Chip
              key={m}
              label={m}
              size="small"
              onClick={() => setSortMode(m)}
              sx={{
                bgcolor: sortMode === m ? "#fe2c55" : "#2a2a2a",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.75rem",
                height: 28,
                cursor: "pointer",
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Suggested Questions Bar */}
      <Box
        sx={{
          px: 2,
          py: 1,
          display: "flex",
          gap: 1,
          overflowX: "auto",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {SUGGESTED_QUESTIONS.map((q) => (
          <Chip
            key={q}
            label={q}
            onClick={() => setComment(q)}
            sx={{
              bgcolor: "#1e1e1e",
              color: "#ccc",
              fontSize: "0.78rem",
              border: "1px solid #333",
              cursor: "pointer",
              whiteSpace: "nowrap",
              flexShrink: 0,
              "&:hover": { bgcolor: "#2a2a2a" },
            }}
          />
        ))}
      </Box>

      <Divider sx={{ borderColor: "#2a2a2a" }} />

      {/* Comments List */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 2, py: 1 }}>
        {COMMENTS.map((c) => (
          <Box key={c.id} sx={{ display: "flex", gap: 1.5, mb: 3 }}>
            <Avatar
              src={c.avatar}
              sx={{ width: 36, height: 36, cursor: "pointer", flexShrink: 0 }}
              onClick={() => navigate("ProfileScreen")}
            />
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.3 }}>
                <Typography
                  sx={{ color: "#ddd", fontWeight: 700, fontSize: "0.85rem", cursor: "pointer" }}
                  onClick={() => navigate("ProfileScreen")}
                >
                  {c.user}
                </Typography>
                {c.verified && (
                  <Box
                    sx={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      bgcolor: "#20d5ec",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography sx={{ color: "#fff", fontSize: "0.55rem", fontWeight: 900 }}>✓</Typography>
                  </Box>
                )}
                <Typography sx={{ color: "#666", fontSize: "0.75rem" }}>{c.time}</Typography>
              </Box>
              <Typography sx={{ color: "#eee", fontSize: "0.9rem", lineHeight: 1.5 }}>
                {c.text}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
                <Typography
                  sx={{
                    color: "#888",
                    fontSize: "0.78rem",
                    cursor: "pointer",
                    "&:hover": { color: "#fe2c55" },
                  }}
                >
                  Reply
                </Typography>
                {c.replies > 0 && (
                  <Typography sx={{ color: "#888", fontSize: "0.78rem", cursor: "pointer" }}>
                    View {c.replies} replies
                  </Typography>
                )}
                <IconButton sx={{ color: "#888", p: 0.3, ml: "auto" }}>
                  <MoreHorizIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>
            </Box>
            {/* Like */}
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.3 }}>
              <IconButton sx={{ color: "#888", p: 0.5, minWidth: 36, minHeight: 36 }}>
                <FavoriteIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <Typography sx={{ color: "#888", fontSize: "0.7rem" }}>
                {c.likes >= 1000 ? `${(c.likes / 1000).toFixed(1)}K` : c.likes}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Mention Search Overlay */}
      {showMentionSearch && (
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            height: "60%",
            bgcolor: "#1a1a1a",
            borderRadius: "16px 16px 0 0",
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ px: 2, pt: 2, pb: 1 }}>
            <TextField
              fullWidth
              autoFocus
              placeholder="Search for an account to mention"
              value={mentionQuery}
              onChange={(e) => setMentionQuery(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#fff",
                  bgcolor: "#2a2a2a",
                  borderRadius: 2,
                  "& fieldset": { borderColor: "#444" },
                },
                "& .MuiInputBase-input::placeholder": { color: "#666" },
              }}
            />
          </Box>
          <Box sx={{ flex: 1, overflow: "auto", px: 2 }}>
            {["travel_with_mia", "jake_travels", "wanderlust_sofia"].map((u) => (
              <Box
                key={u}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  py: 1.5,
                  cursor: "pointer",
                  "&:hover": { bgcolor: alpha("#fff", 0.05), borderRadius: 2, px: 1 },
                }}
                onClick={() => {
                  setComment((prev) => prev + `@${u} `);
                  setShowMentionSearch(false);
                }}
              >
                <Avatar src={`https://picsum.photos/seed/${u}/80/80`} sx={{ width: 40, height: 40 }} />
                <Typography sx={{ color: "#fff", fontSize: "0.9rem" }}>@{u}</Typography>
              </Box>
            ))}
          </Box>
          <IconButton
            sx={{ position: "absolute", top: 12, right: 12, color: "#888" }}
            onClick={() => setShowMentionSearch(false)}
          >
            <ArrowBackIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      )}

      {/* Comment Input Area */}
      <Box
        sx={{
          position: "sticky",
          bottom: 0,
          bgcolor: "#1a1a1a",
          borderTop: "1px solid #2a2a2a",
          pb: 2,
        }}
      >
        {/* Toolbar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 1.5,
            pt: 1,
            pb: 0.5,
          }}
        >
          <Stack direction="row" spacing={0} alignItems="center">
            <IconButton
              sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}
              onClick={() => setShowMentionSearch(true)}
            >
              <AlternateEmailIcon sx={{ fontSize: 21 }} />
            </IconButton>
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <EmojiEmotionsIcon sx={{ fontSize: 21 }} />
            </IconButton>
            <IconButton
              sx={{ color: imageAttached ? "#fe2c55" : "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}
              onClick={() => setImageAttached(!imageAttached)}
            >
              <Badge badgeContent={imageAttached ? 1 : 0} color="error" sx={{ "& .MuiBadge-badge": { fontSize: "0.6rem", height: 14, minWidth: 14 } }}>
                <ImageIcon sx={{ fontSize: 21 }} />
              </Badge>
            </IconButton>
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <LinkIcon sx={{ fontSize: 21 }} />
            </IconButton>
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <MicIcon sx={{ fontSize: 21 }} />
            </IconButton>
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <CardGiftcardIcon sx={{ fontSize: 21 }} />
            </IconButton>
          </Stack>
          <Box
            sx={{
              bgcolor: "#2a2a2a",
              px: 1.5,
              py: 0.4,
              borderRadius: 10,
              cursor: "pointer",
            }}
          >
            <Typography sx={{ color: charCount < 50 ? "#fe2c55" : "#888", fontSize: "0.73rem", fontWeight: 600 }}>
              {charCount}
            </Typography>
          </Box>
        </Box>

        {/* Image preview row */}
        {imageAttached && (
          <Box sx={{ px: 2, pb: 1 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                overflow: "hidden",
                border: "2px solid #fe2c55",
                position: "relative",
              }}
            >
              <Box
                component="img"
                src="https://picsum.photos/seed/attached/100/100"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  top: 1,
                  right: 1,
                  bgcolor: alpha("#000", 0.7),
                  borderRadius: "50%",
                  width: 16,
                  height: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                onClick={() => setImageAttached(false)}
              >
                <Typography sx={{ color: "#fff", fontSize: "0.55rem", lineHeight: 1 }}>✕</Typography>
              </Box>
            </Box>
          </Box>
        )}

        {/* Text input row */}
        <Box sx={{ display: "flex", alignItems: "center", px: 2, gap: 1.5 }}>
          <Avatar
            src="https://picsum.photos/seed/mia/80/80"
            sx={{ width: 36, height: 36, flexShrink: 0 }}
          />
          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => {
              if (e.target.value.length <= 280) setComment(e.target.value);
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                bgcolor: "#2a2a2a",
                borderRadius: 10,
                px: 2,
                py: 0.8,
                "& fieldset": { border: "none" },
              },
              "& .MuiInputBase-input::placeholder": { color: "#666" },
            }}
          />
          {comment.trim().length > 0 && (
            <IconButton
              onClick={handleSend}
              sx={{
                bgcolor: "#fe2c55",
                color: "#fff",
                minWidth: 40,
                minHeight: 40,
                "&:hover": { bgcolor: "#d92044" },
              }}
            >
              <SendIcon sx={{ fontSize: 18 }} />
            </IconButton>
          )}
        </Box>
      </Box>
    </Box>
  );
}