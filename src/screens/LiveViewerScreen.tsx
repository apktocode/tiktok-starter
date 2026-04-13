import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Drawer from "@mui/material/Drawer";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import ShareIcon from "@mui/icons-material/Share";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import SendIcon from "@mui/icons-material/Send";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import DiamondIcon from "@mui/icons-material/Diamond";
import AddCircleIcon from "@mui/icons-material/AddCircle";

const CHAT_MESSAGES = [
  { id: 1, avatar: "https://picsum.photos/32/32?random=21", username: "@cosmic_jay", text: "when is your next upload??", color: "#4ECDC4", isSystem: false },
  { id: 2, avatar: "https://picsum.photos/32/32?random=22", username: "@neon_panda", text: "LOVEEE your energy 🌟", color: "#FFE66D", isSystem: false },
  { id: 3, avatar: null, username: "System", text: "@newviewer joined the stream", color: "#aaa", isSystem: true },
  { id: 4, avatar: "https://picsum.photos/32/32?random=24", username: "@gifter_max", text: "sent a Universe 🌌 × 1", color: "#B39DDB", isGift: true, isSystem: false },
  { id: 5, avatar: "https://picsum.photos/32/32?random=25", username: "@beachvibes22", text: "omg love your content!!!", color: "#FF6B6B", isSystem: false },
  { id: 6, avatar: "https://picsum.photos/32/32?random=26", username: "@techvibes", text: "first time here, love it 🔥", color: "#A8E6CF", isSystem: false },
  { id: 7, avatar: null, username: "System", text: "@luna77 followed @sarahcreates", color: "#aaa", isSystem: true },
];

const TOP_FANS = [
  { id: 1, avatar: "https://picsum.photos/40/40?random=31", username: "@gifter_max", rank: "🥇" },
  { id: 2, avatar: "https://picsum.photos/40/40?random=32", username: "@luna77", rank: "🥈" },
  { id: 3, avatar: "https://picsum.photos/40/40?random=33", username: "@topviewer", rank: "🥉" },
];

const GIFTS = [
  { id: 1, name: "Rose", icon: "🌹", coins: 1 },
  { id: 2, name: "TikTok", icon: "🎵", coins: 1 },
  { id: 3, name: "Perfume", icon: "💐", coins: 20 },
  { id: 4, name: "Drama Queen", icon: "👑", coins: 299 },
  { id: 5, name: "Galaxy", icon: "🌌", coins: 999 },
  { id: 6, name: "Universe", icon: "✨", coins: 34999 },
  { id: 7, name: "Lion", icon: "🦁", coins: 29999 },
  { id: 8, name: "Rocket", icon: "🚀", coins: 100 },
];

export default function LiveViewerScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [following, setFollowing] = useState(false);
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [chatMessages, setChatMessages] = useState(CHAT_MESSAGES);
  const [likeCount, setLikeCount] = useState(12600);
  const [showFollowToast, setShowFollowToast] = useState(false);
  const [giftAnimation, setGiftAnimation] = useState<string | null>(null);

  const handleFollow = () => {
    setFollowing(true);
    setShowFollowToast(true);
    setTimeout(() => setShowFollowToast(false), 2500);
  };

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    const newMsg = {
      id: Date.now(),
      avatar: "https://picsum.photos/32/32?random=99",
      username: "@me",
      text: commentText,
      color: "#FE2C55",
      isSystem: false,
    };
    setChatMessages((prev) => [...prev, newMsg]);
    setCommentText("");
    setShowCommentInput(false);
  };

  const handleSendGift = (gift: typeof GIFTS[0]) => {
    setGiftAnimation(`${gift.icon} ${gift.name}`);
    const newMsg = {
      id: Date.now(),
      avatar: "https://picsum.photos/32/32?random=99",
      username: "@me",
      text: `sent a ${gift.name} ${gift.icon} × 1`,
      color: "#FFD700",
      isSystem: false,
      isGift: true,
    };
    setChatMessages((prev) => [...prev, newMsg]);
    setShowGiftPanel(false);
    setTimeout(() => setGiftAnimation(null), 3000);
  };

  const handleLike = () => {
    setLikeCount((c) => c + 1);
  };

  return (
    <Box sx={{ width: "100%", height: "100dvh", position: "relative", bgcolor: "#000", overflow: "hidden" }}>
      {/* Background video stream */}
      <Box
        component="img"
        src="https://picsum.photos/400/800?random=60"
        sx={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
      />
      {/* Gradient overlay */}
      <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 25%, transparent 55%, rgba(0,0,0,0.75) 100%)" }} />

      {/* Top Bar */}
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, pt: 5, px: 1.5, display: "flex", alignItems: "center", gap: 1, zIndex: 10 }}>
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#fff", width: 40, height: 40 }}>
          <ArrowBackIcon />
        </IconButton>
        <Avatar
          src="https://picsum.photos/40/40?random=70"
          sx={{ width: 36, height: 36, border: "2px solid #FE2C55", cursor: "pointer" }}
          onClick={() => navigate("ProfileScreen")}
        />
        <Box sx={{ flex: 1 }}>
          <Typography
            onClick={() => navigate("ProfileScreen")}
            sx={{ color: "#fff", fontWeight: 700, fontSize: "0.85rem", cursor: "pointer", lineHeight: 1.2 }}
          >
            @sarahcreates
          </Typography>
          <Typography sx={{ color: alpha("#fff", 0.7), fontSize: "0.7rem" }}>Sarah Lee</Typography>
        </Box>
        {!following ? (
          <Button
            onClick={handleFollow}
            size="small"
            sx={{ bgcolor: "#FE2C55", color: "#fff", borderRadius: 2, px: 1.5, py: 0.5, fontSize: "0.75rem", fontWeight: 700, minWidth: 72, height: 32 }}
          >
            Follow
          </Button>
        ) : (
          <Chip label="Following ✓" size="small" sx={{ bgcolor: alpha("#fff", 0.2), color: "#fff", fontSize: "0.7rem", height: 28 }} />
        )}
        <IconButton onClick={() => navigate("ShareSheetScreen")} sx={{ color: "#fff", width: 40, height: 40 }}>
          <ShareIcon sx={{ fontSize: 20 }} />
        </IconButton>
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#fff", width: 40, height: 40 }}>
          <CloseIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>

      {/* Live Badge + Stats */}
      <Box sx={{ position: "absolute", top: 110, left: 16, display: "flex", alignItems: "center", gap: 1, zIndex: 10 }}>
        <Chip label="LIVE" size="small" sx={{ bgcolor: "#FE2C55", color: "#fff", fontWeight: 800, fontSize: "0.7rem", height: 22 }} />
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.4, bgcolor: alpha("#000", 0.4), borderRadius: 99, px: 1, py: 0.3 }}>
          <Typography sx={{ color: "#fff", fontSize: "0.72rem" }}>👁 4,831</Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.3, bgcolor: alpha("#000", 0.4), borderRadius: 99, px: 1, py: 0.3 }}>
          <FavoriteIcon sx={{ fontSize: 11, color: "#FE2C55" }} />
          <Typography sx={{ color: "#fff", fontSize: "0.72rem" }}>{(likeCount / 1000).toFixed(1)}K</Typography>
        </Box>
      </Box>

      {/* Top Fans Rail */}
      <Box sx={{ position: "absolute", top: 145, left: 16, display: "flex", gap: 1, zIndex: 10 }}>
        {TOP_FANS.map((fan) => (
          <Box key={fan.id} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Box sx={{ position: "relative" }}>
              <Avatar src={fan.avatar} sx={{ width: 34, height: 34, border: "2px solid rgba(255,215,0,0.7)" }} />
              <Typography sx={{ position: "absolute", bottom: -6, left: "50%", transform: "translateX(-50%)", fontSize: "0.65rem" }}>
                {fan.rank}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Gift Animation */}
      {giftAnimation && (
        <Box
          sx={{
            position: "absolute",
            bottom: "40%",
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: alpha("#000", 0.7),
            borderRadius: 3,
            px: 3,
            py: 2,
            zIndex: 30,
            textAlign: "center",
            animation: "fadeIn 0.3s ease",
          }}
        >
          <Typography sx={{ fontSize: "2.5rem" }}>{giftAnimation.split(" ")[0]}</Typography>
          <Typography sx={{ color: "#FFD700", fontWeight: 700, fontSize: "0.9rem" }}>Gift sent!</Typography>
        </Box>
      )}

      {/* Follow Toast */}
      {showFollowToast && (
        <Box sx={{ position: "absolute", top: 160, left: "50%", transform: "translateX(-50%)", bgcolor: alpha("#000", 0.8), borderRadius: 3, px: 2.5, py: 1, zIndex: 20, whiteSpace: "nowrap" }}>
          <Typography sx={{ color: "#fff", fontSize: "0.8rem", fontWeight: 600 }}>@sarahcreates is now in your Following list</Typography>
        </Box>
      )}

      {/* Chat Feed */}
      <Box
        sx={{
          position: "absolute",
          bottom: showCommentInput ? 200 : 130,
          left: 12,
          right: 70,
          maxHeight: 240,
          overflowY: "auto",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          gap: 0.8,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {chatMessages.map((msg) => (
          <Box key={msg.id} sx={{ display: "flex", alignItems: "flex-start", gap: 0.7 }}>
            {msg.avatar && <Avatar src={msg.avatar} sx={{ width: 20, height: 20, flexShrink: 0 }} />}
            {!msg.avatar && !msg.isSystem && <Box sx={{ width: 20, flexShrink: 0 }} />}
            <Box
              sx={{
                bgcolor: msg.isSystem ? "transparent" : alpha("#000", 0.45),
                borderRadius: 2,
                px: msg.isSystem ? 0 : 1,
                py: 0.4,
                maxWidth: "95%",
              }}
            >
              {msg.isSystem ? (
                <Typography sx={{ fontSize: "0.7rem", color: "#aaa", fontStyle: "italic" }}>{msg.text}</Typography>
              ) : (
                <>
                  <Typography component="span" sx={{ fontSize: "0.72rem", fontWeight: 700, color: msg.isGift ? "#FFD700" : msg.color }}>
                    {msg.username}{" "}
                  </Typography>
                  <Typography component="span" sx={{ fontSize: "0.72rem", color: "#fff" }}>
                    {msg.text}
                  </Typography>
                </>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      {/* Right side action buttons */}
      <Box sx={{ position: "absolute", bottom: 110, right: 12, display: "flex", flexDirection: "column", gap: 1.5, zIndex: 10 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton onClick={handleLike} sx={{ bgcolor: alpha("#000", 0.4), color: "#FE2C55", width: 50, height: 50 }}>
            <FavoriteIcon sx={{ fontSize: 26 }} />
          </IconButton>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton onClick={() => setShowGiftPanel(true)} sx={{ bgcolor: alpha("#000", 0.4), color: "#FFD700", width: 50, height: 50 }}>
            <CardGiftcardIcon sx={{ fontSize: 26 }} />
          </IconButton>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton onClick={() => navigate("ShareSheetScreen")} sx={{ bgcolor: alpha("#000", 0.4), color: "#fff", width: 50, height: 50 }}>
            <ShareIcon sx={{ fontSize: 24 }} />
          </IconButton>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton sx={{ bgcolor: alpha("#000", 0.4), color: "#fff", width: 50, height: 50 }}>
            <MoreHorizIcon sx={{ fontSize: 24 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Bottom Bar */}
      {showCommentInput ? (
        <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, bgcolor: alpha("#1a1a1a", 0.97), p: 1.5, zIndex: 20 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <TextField
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add comment..."
              size="small"
              autoFocus
              sx={{
                flex: 1,
                "& .MuiOutlinedInput-root": { bgcolor: alpha("#fff", 0.12), borderRadius: 3, "& fieldset": { border: "none" } },
                "& input": { color: "#fff", fontSize: "0.85rem" },
                "& input::placeholder": { color: alpha("#fff", 0.5) },
              }}
            />
            <IconButton sx={{ color: "#fff" }}>
              <EmojiEmotionsIcon />
            </IconButton>
            <IconButton
              onClick={handleSendComment}
              disabled={!commentText.trim()}
              sx={{ bgcolor: commentText.trim() ? "#FE2C55" : alpha("#fff", 0.2), color: "#fff", width: 40, height: 40 }}
            >
              <SendIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
          <Button onClick={() => setShowCommentInput(false)} sx={{ color: alpha("#fff", 0.5), fontSize: "0.75rem", mt: 0.5, minWidth: 0 }}>
            Cancel
          </Button>
        </Box>
      ) : (
        <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, pb: 3, px: 2, zIndex: 10 }}>
          <Box
            onClick={() => setShowCommentInput(true)}
            sx={{ height: 44, bgcolor: alpha("#fff", 0.18), borderRadius: 22, display: "flex", alignItems: "center", px: 2, cursor: "pointer" }}
          >
            <Typography sx={{ color: alpha("#fff", 0.6), fontSize: "0.85rem" }}>Add a comment...</Typography>
          </Box>
        </Box>
      )}

      {/* Gift Panel */}
      <Drawer
        anchor="bottom"
        open={showGiftPanel}
        onClose={() => setShowGiftPanel(false)}
        PaperProps={{ sx: { bgcolor: "#1a1a1a", borderTopLeftRadius: 20, borderTopRightRadius: 20, pb: 3 } }}
      >
        <Box sx={{ px: 2, pt: 2 }}>
          {/* Handle */}
          <Box sx={{ width: 40, height: 4, bgcolor: alpha("#fff", 0.2), borderRadius: 2, mx: "auto", mb: 2 }} />
          {/* Header */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>Send a Gift</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <DiamondIcon sx={{ fontSize: 16, color: "#4FC3F7" }} />
              <Typography sx={{ color: "#fff", fontSize: "0.82rem", fontWeight: 600 }}>500 coins</Typography>
              <Button
                size="small"
                sx={{ bgcolor: "#FE2C55", color: "#fff", borderRadius: 2, px: 1.5, py: 0.3, fontSize: "0.7rem", fontWeight: 700, minWidth: 0, height: 28 }}
              >
                Recharge
              </Button>
            </Box>
          </Box>
          {/* Gift Grid */}
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1.5 }}>
            {GIFTS.map((gift) => (
              <Box
                key={gift.id}
                onClick={() => handleSendGift(gift)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  bgcolor: alpha("#fff", 0.07),
                  borderRadius: 2,
                  py: 1.5,
                  cursor: "pointer",
                  "&:active": { bgcolor: alpha("#FE2C55", 0.2) },
                }}
              >
                <Typography sx={{ fontSize: "1.8rem", lineHeight: 1 }}>{gift.icon}</Typography>
                <Typography sx={{ color: "#fff", fontSize: "0.68rem", mt: 0.5, fontWeight: 600 }}>{gift.name}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.2, mt: 0.3 }}>
                  <DiamondIcon sx={{ fontSize: 9, color: "#4FC3F7" }} />
                  <Typography sx={{ color: alpha("#fff", 0.7), fontSize: "0.65rem" }}>
                    {gift.coins.toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
          <Button
            onClick={() => navigate("HomeScreen")}
            fullWidth
            sx={{ mt: 2, color: alpha("#fff", 0.5), fontSize: "0.78rem" }}
            startIcon={<AddCircleIcon sx={{ fontSize: 16 }} />}
          >
            Get more coins
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
}