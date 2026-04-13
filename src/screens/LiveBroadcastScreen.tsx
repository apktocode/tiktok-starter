import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import FlipCameraIosIcon from "@mui/icons-material/FlipCameraIos";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import TuneIcon from "@mui/icons-material/Tune";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import ShareIcon from "@mui/icons-material/Share";
import VisibilityIcon from "@mui/icons-material/Visibility";
import FavoriteIcon from "@mui/icons-material/Favorite";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import SendIcon from "@mui/icons-material/Send";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import PeopleIcon from "@mui/icons-material/People";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import CommentIcon from "@mui/icons-material/Comment";

const CHAT_MESSAGES = [
  { id: 1, avatar: "https://picsum.photos/32/32?random=1", username: "@beachvibes22", text: "omg love your hair today!!", color: "#FF6B6B" },
  { id: 2, avatar: "https://picsum.photos/32/32?random=2", username: "@techguru_5", text: "how long have you been streaming?", color: "#4ECDC4" },
  { id: 3, avatar: "https://picsum.photos/32/32?random=3", username: "@kikifan99", text: "🔥🔥🔥", color: "#FFE66D" },
  { id: 4, avatar: "https://picsum.photos/32/32?random=4", username: "@newuser", text: "just joined, hello everyone!", color: "#A8E6CF" },
  { id: 5, avatar: "https://picsum.photos/32/32?random=5", username: "@cosmic_jay", text: "when is the next stream?", color: "#FF8B94" },
  { id: 6, avatar: "https://picsum.photos/32/32?random=6", username: "@neon_panda", text: "LOVEEE your energy 🌟", color: "#B39DDB" },
];

const TOP_FANS = [
  { id: 1, avatar: "https://picsum.photos/40/40?random=10", username: "@gifter_max", diamonds: 200 },
  { id: 2, avatar: "https://picsum.photos/40/40?random=11", username: "@luna77", diamonds: 85 },
  { id: 3, avatar: "https://picsum.photos/40/40?random=12", username: "@topviewer", diamonds: 55 },
];

export default function LiveBroadcastScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [isLive, setIsLive] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [showEndDialog, setShowEndDialog] = useState(false);
  const [chatMessages, setChatMessages] = useState(CHAT_MESSAGES);
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [giftToast, setGiftToast] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const chatRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isLive) {
      timerRef.current = setInterval(() => {
        setDuration((d) => d + 1);
      }, 1000);
      // Simulate incoming messages
      const msgTimer = setInterval(() => {
        const newMsg = {
          id: Date.now(),
          avatar: `https://picsum.photos/32/32?random=${Math.floor(Math.random() * 100)}`,
          username: `@user${Math.floor(Math.random() * 9999)}`,
          text: ["💕 amazing!", "so cool!", "hello from Brazil 🇧🇷", "keep going!", "🔥🔥"][Math.floor(Math.random() * 5)],
          color: ["#FF6B6B", "#4ECDC4", "#FFE66D", "#A8E6CF", "#B39DDB"][Math.floor(Math.random() * 5)],
        };
        setChatMessages((prev) => [...prev.slice(-20), newMsg]);
      }, 3000);
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        clearInterval(msgTimer);
      };
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isLive]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const formatDuration = (secs: number) => {
    const h = Math.floor(secs / 3600).toString().padStart(2, "0");
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    const newMsg = {
      id: Date.now(),
      avatar: "https://picsum.photos/32/32?random=99",
      username: "@sarahcreates",
      text: commentText,
      color: "#FE2C55",
    };
    setChatMessages((prev) => [...prev, newMsg]);
    setCommentText("");
    setShowCommentInput(false);
  };

  const handleEndLive = () => {
    setShowEndDialog(false);
    navigate("HomeScreen");
  };

  const showGiftNotification = (msg: string) => {
    setGiftToast(msg);
    setTimeout(() => setGiftToast(null), 3000);
  };

  return (
    <Box sx={{ width: "100%", height: "100dvh", position: "relative", bgcolor: "#000", overflow: "hidden" }}>
      {/* Background camera preview */}
      <Box
        component="img"
        src="https://picsum.photos/400/800?random=50"
        sx={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
      />
      {/* Dark overlay */}
      <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.7) 100%)" }} />

      {/* Top Bar */}
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, pt: 5, px: 2, display: "flex", alignItems: "center", gap: 1, zIndex: 10 }}>
        <IconButton onClick={() => setShowEndDialog(true)} sx={{ color: "#fff", bgcolor: alpha("#000", 0.3), width: 44, height: 44 }}>
          <CloseIcon />
        </IconButton>
        <Typography sx={{ flex: 1, color: "#fff", fontWeight: 700, fontSize: "0.85rem", textAlign: "center", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }} noWrap>
          Late night Q&A with @sarahcreates ✨
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          {isLive && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, bgcolor: alpha("#000", 0.4), borderRadius: 99, px: 1, py: 0.3 }}>
              <VisibilityIcon sx={{ fontSize: 14, color: "#fff" }} />
              <Typography sx={{ color: "#fff", fontSize: "0.75rem", fontWeight: 700 }}>4,831</Typography>
            </Box>
          )}
          <IconButton onClick={() => navigate("ShareSheetScreen")} sx={{ color: "#fff", width: 44, height: 44 }}>
            <ShareIcon />
          </IconButton>
        </Box>
      </Box>

      {/* LIVE Badge + Stats */}
      {isLive && (
        <Box sx={{ position: "absolute", top: 100, left: 16, display: "flex", alignItems: "center", gap: 1, zIndex: 10 }}>
          <Chip label="LIVE" size="small" sx={{ bgcolor: "#FE2C55", color: "#fff", fontWeight: 800, fontSize: "0.7rem", height: 22 }} />
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, bgcolor: alpha("#000", 0.4), borderRadius: 99, px: 1, py: 0.3 }}>
            <Typography sx={{ color: "#fff", fontSize: "0.72rem" }}>{formatDuration(duration)}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3, bgcolor: alpha("#000", 0.4), borderRadius: 99, px: 1, py: 0.3 }}>
            <FavoriteIcon sx={{ fontSize: 12, color: "#FE2C55" }} />
            <Typography sx={{ color: "#fff", fontSize: "0.72rem" }}>12.6K</Typography>
          </Box>
        </Box>
      )}

      {/* Top Fans Rail */}
      {isLive && (
        <Box sx={{ position: "absolute", top: 135, right: 12, display: "flex", flexDirection: "column", gap: 1, zIndex: 10 }}>
          {TOP_FANS.map((fan, i) => (
            <Box key={fan.id} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Box sx={{ position: "relative" }}>
                <Avatar src={fan.avatar} sx={{ width: 38, height: 38, border: "2px solid #FFD700" }} />
                <Box sx={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)", bgcolor: ["#FFD700", "#C0C0C0", "#CD7F32"][i], borderRadius: 99, px: 0.5, minWidth: 16, textAlign: "center" }}>
                  <Typography sx={{ fontSize: "0.55rem", fontWeight: 800, color: "#000", lineHeight: 1.4 }}>{i + 1}</Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {/* Left Side Controls */}
      <Box sx={{ position: "absolute", left: 12, top: "40%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 1.5, zIndex: 10 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton sx={{ bgcolor: alpha("#000", 0.45), color: "#fff", width: 44, height: 44 }}>
            <FlipCameraIosIcon sx={{ fontSize: 22 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: "0.6rem", mt: 0.3, textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}>Flip</Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton sx={{ bgcolor: alpha("#000", 0.45), color: "#fff", width: 44, height: 44 }}>
            <AutoFixHighIcon sx={{ fontSize: 22 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: "0.6rem", mt: 0.3, textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}>Beauty</Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton sx={{ bgcolor: alpha("#000", 0.45), color: "#fff", width: 44, height: 44 }}>
            <TuneIcon sx={{ fontSize: 22 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: "0.6rem", mt: 0.3, textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}>Filter</Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton sx={{ bgcolor: alpha("#000", 0.45), color: "#fff", width: 44, height: 44 }} onClick={() => navigate("EffectDetailScreen")}>
            <WbSunnyIcon sx={{ fontSize: 22 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: "0.6rem", mt: 0.3, textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}>Effects</Typography>
        </Box>
      </Box>

      {/* Chat Feed */}
      {isLive && (
        <Box
          ref={chatRef}
          sx={{
            position: "absolute",
            bottom: showCommentInput ? 200 : 160,
            left: 12,
            right: 70,
            maxHeight: 220,
            overflowY: "auto",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            gap: 0.8,
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {chatMessages.map((msg) => (
            <Box key={msg.id} sx={{ display: "flex", alignItems: "flex-start", gap: 0.8 }}>
              <Avatar src={msg.avatar} sx={{ width: 22, height: 22, flexShrink: 0 }} />
              <Box sx={{ bgcolor: alpha("#000", 0.45), borderRadius: 2, px: 1, py: 0.4, maxWidth: "90%" }}>
                <Typography component="span" sx={{ fontSize: "0.72rem", fontWeight: 700, color: msg.color }}>
                  {msg.username}{" "}
                </Typography>
                <Typography component="span" sx={{ fontSize: "0.72rem", color: "#fff" }}>
                  {msg.text}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {/* Gift Toast */}
      {giftToast && (
        <Box sx={{ position: "absolute", top: "45%", left: "50%", transform: "translateX(-50%)", bgcolor: alpha("#000", 0.7), borderRadius: 3, px: 3, py: 1.5, zIndex: 20 }}>
          <Typography sx={{ color: "#FFD700", fontWeight: 700, fontSize: "0.9rem", textAlign: "center" }}>{giftToast}</Typography>
        </Box>
      )}

      {/* Bottom Comment Input */}
      {showCommentInput ? (
        <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, bgcolor: alpha("#1a1a1a", 0.95), p: 1.5, zIndex: 20 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <TextField
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add comment..."
              size="small"
              autoFocus
              sx={{
                flex: 1,
                "& .MuiOutlinedInput-root": { bgcolor: alpha("#fff", 0.12), borderRadius: 3, color: "#fff", "& fieldset": { border: "none" } },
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
        </Box>
      ) : (
        /* Bottom Bar */
        <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, pb: 3, px: 2, zIndex: 10 }}>
          {isLive && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Box
                onClick={() => setShowCommentInput(true)}
                sx={{ flex: 1, height: 40, bgcolor: alpha("#fff", 0.18), borderRadius: 20, display: "flex", alignItems: "center", px: 2, cursor: "pointer" }}
              >
                <Typography sx={{ color: alpha("#fff", 0.6), fontSize: "0.82rem" }}>Add a comment...</Typography>
              </Box>
              <IconButton sx={{ bgcolor: alpha("#fff", 0.18), color: "#fff", width: 40, height: 40 }} onClick={() => showGiftNotification("@moonlight_kai sent 5 Roses 🌹")}>
                <CardGiftcardIcon />
              </IconButton>
              <IconButton sx={{ bgcolor: alpha("#fff", 0.18), color: "#fff", width: 40, height: 40 }}>
                <PeopleIcon />
              </IconButton>
            </Box>
          )}
          {/* Live tools row */}
          {isLive && (
            <Box sx={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
              {[
                { icon: <WbSunnyIcon sx={{ fontSize: 20 }} />, label: "Effects", action: () => navigate("EffectDetailScreen") },
                { icon: <AutoFixHighIcon sx={{ fontSize: 20 }} />, label: "Beauty", action: () => {} },
                { icon: <TuneIcon sx={{ fontSize: 20 }} />, label: "Filters", action: () => {} },
                { icon: <CommentIcon sx={{ fontSize: 20 }} />, label: "Comments", action: () => {} },
                { icon: <MoreHorizIcon sx={{ fontSize: 20 }} />, label: "More", action: () => {} },
              ].map((item) => (
                <Box key={item.label} sx={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }} onClick={item.action}>
                  <IconButton sx={{ bgcolor: alpha("#fff", 0.18), color: "#fff", width: 44, height: 44 }}>
                    {item.icon}
                  </IconButton>
                  <Typography sx={{ color: "#fff", fontSize: "0.6rem", mt: 0.3 }}>{item.label}</Typography>
                </Box>
              ))}
            </Box>
          )}
          {/* Go Live Button */}
          {!isLive && (
            <Button
              fullWidth
              variant="contained"
              onClick={() => setIsLive(true)}
              sx={{ bgcolor: "#FE2C55", color: "#fff", borderRadius: 3, py: 1.5, fontWeight: 800, fontSize: "1rem", "&:hover": { bgcolor: "#e0263d" } }}
            >
              Go Live
            </Button>
          )}
        </Box>
      )}

      {/* End Live Dialog */}
      <Dialog open={showEndDialog} onClose={() => setShowEndDialog(false)} PaperProps={{ sx: { bgcolor: "#1a1a1a", borderRadius: 3, mx: 3 } }}>
        <DialogTitle sx={{ color: "#fff", fontWeight: 700, textAlign: "center" }}>End Live</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: alpha("#fff", 0.7), textAlign: "center", fontSize: "0.9rem" }}>
            Are you sure you want to end your live broadcast?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "space-between", px: 3, pb: 2, gap: 2 }}>
          <Button onClick={() => setShowEndDialog(false)} sx={{ flex: 1, color: "#fff", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 3 }}>
            Cancel
          </Button>
          <Button onClick={handleEndLive} variant="contained" sx={{ flex: 1, bgcolor: "#FE2C55", borderRadius: 3, fontWeight: 700 }}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}