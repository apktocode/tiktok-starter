import { useState, useRef, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SendIcon from "@mui/icons-material/Send";
import EmojiEmotionsOutlinedIcon from "@mui/icons-material/EmojiEmotionsOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import MicNoneIcon from "@mui/icons-material/MicNone";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import VerifiedIcon from "@mui/icons-material/Verified";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { alpha } from "@mui/material/styles";

type Message = {
  id: string;
  sender: "me" | "them";
  type: "text" | "video" | "voice" | "image";
  content: string;
  time: string;
  seen?: boolean;
  videoMeta?: { creator: string; views: string; caption: string; thumb: string };
  voiceDuration?: string;
  reactions?: string[];
};

const MESSAGES: Message[] = [
  {
    id: "d1",
    sender: "them",
    type: "text",
    content: "omg did you see that @charlidamelio trend?? 😭",
    time: "10:14 AM",
  },
  {
    id: "d2",
    sender: "me",
    type: "text",
    content: "YES I've been trying it all morning lol",
    time: "10:15 AM",
  },
  {
    id: "d3",
    sender: "them",
    type: "video",
    content: "",
    time: "10:15 AM",
    videoMeta: {
      creator: "@charlidamelio",
      views: "2.1M views",
      caption: "the renegade but make it 2025",
      thumb: "https://picsum.photos/seed/tiktok1/280/160",
    },
  },
  {
    id: "d4",
    sender: "me",
    type: "text",
    content: "bro she's so good 🔥🔥",
    time: "10:16 AM",
    reactions: ["❤️"],
  },
  {
    id: "d5",
    sender: "them",
    type: "text",
    content: "we should do a duet!! when are you free?",
    time: "10:17 AM",
  },
  {
    id: "d6",
    sender: "me",
    type: "text",
    content: "this weekend? I'm free Saturday",
    time: "10:18 AM",
    seen: true,
  },
  {
    id: "d7",
    sender: "them",
    type: "voice",
    content: "",
    time: "10:20 AM",
    voiceDuration: "0:08",
  },
  {
    id: "d8",
    sender: "me",
    type: "image",
    content: "https://picsum.photos/seed/img1/200/200",
    time: "10:21 AM",
  },
];

export default function ChatConversationScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState<Message[]>(MESSAGES);
  const [showOptionsSheet, setShowOptionsSheet] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!messageText.trim()) return;
    const newMsg: Message = {
      id: `m${Date.now()}`,
      sender: "me",
      type: "text",
      content: messageText.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setMessageText("");
    setIsTyping(false);
    setTimeout(() => setIsTyping(true), 3000);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#000", color: "#fff", position: "relative" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: "env(safe-area-inset-top, 16px)",
          pb: 1,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          gap: 1,
          flexShrink: 0,
        }}
      >
        <IconButton onClick={() => navigate("DirectMessagesScreen")} sx={{ color: "#fff", p: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1, cursor: "pointer" }}
          onClick={() => navigate("ProfileScreen")}
        >
          <Avatar
            src="https://picsum.photos/seed/zoe/80/80"
            sx={{ width: 38, height: 38 }}
          />
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 15, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                @zoemusic
              </Typography>
              <VerifiedIcon sx={{ fontSize: 14, color: "#20D5EC" }} />
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <FiberManualRecordIcon sx={{ fontSize: 8, color: "#00E676" }} />
              <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.55)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                Active now
              </Typography>
            </Box>
          </Box>
        </Box>
        <IconButton onClick={() => setShowOptionsSheet(true)} sx={{ color: "#fff", p: 1 }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 1.5, py: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
        {/* Date divider */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, my: 1 }}>
          <Box sx={{ flex: 1, height: 1, bgcolor: "rgba(255,255,255,0.1)" }} />
          <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Mon, Jun 9
          </Typography>
          <Box sx={{ flex: 1, height: 1, bgcolor: "rgba(255,255,255,0.1)" }} />
        </Box>

        {messages.map((msg) => (
          <Box key={msg.id}>
            <Box
              sx={{
                display: "flex",
                flexDirection: msg.sender === "me" ? "row-reverse" : "row",
                alignItems: "flex-end",
                gap: 1,
                mb: 0.5,
              }}
            >
              {msg.sender === "them" && (
                <Avatar
                  src="https://picsum.photos/seed/zoe/80/80"
                  sx={{ width: 28, height: 28, flexShrink: 0, mb: 0.5 }}
                />
              )}

              <Box sx={{ maxWidth: "72%", display: "flex", flexDirection: "column", alignItems: msg.sender === "me" ? "flex-end" : "flex-start" }}>
                {/* Video card */}
                {msg.type === "video" && msg.videoMeta && (
                  <Paper
                    onClick={() => navigate("VideoPlayerScreen")}
                    sx={{
                      bgcolor: "rgba(255,255,255,0.08)",
                      borderRadius: 2,
                      overflow: "hidden",
                      cursor: "pointer",
                      width: 220,
                      "&:hover": { bgcolor: "rgba(255,255,255,0.12)" },
                    }}
                  >
                    <Box sx={{ position: "relative" }}>
                      <Box
                        component="img"
                        src={msg.videoMeta.thumb}
                        sx={{ width: "100%", height: 120, objectFit: "cover", display: "block" }}
                      />
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "rgba(0,0,0,0.3)",
                        }}
                      >
                        <PlayArrowIcon sx={{ fontSize: 40, color: "#fff" }} />
                      </Box>
                    </Box>
                    <Box sx={{ p: 1 }}>
                      <Typography sx={{ fontSize: 12, fontWeight: 700, color: "#fff", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                        {msg.videoMeta.creator}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                        {msg.videoMeta.caption}
                      </Typography>
                      <Typography sx={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", mt: 0.3 }}>
                        {msg.videoMeta.views}
                      </Typography>
                    </Box>
                  </Paper>
                )}

                {/* Voice message */}
                {msg.type === "voice" && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      bgcolor: msg.sender === "me" ? alpha("#FE2C55", 0.8) : "rgba(255,255,255,0.12)",
                      borderRadius: 3,
                      px: 1.5,
                      py: 1,
                      minWidth: 140,
                    }}
                  >
                    <IconButton size="small" sx={{ color: "#fff", p: 0.5 }}>
                      <PlayArrowIcon fontSize="small" />
                    </IconButton>
                    <Box sx={{ flex: 1, height: 24, display: "flex", alignItems: "center", gap: 0.3 }}>
                      {Array.from({ length: 20 }).map((_, i) => (
                        <Box
                          key={i}
                          sx={{
                            width: 2,
                            bgcolor: "rgba(255,255,255,0.7)",
                            borderRadius: 1,
                            height: `${8 + Math.sin(i * 0.8) * 6 + Math.random() * 5}px`,
                          }}
                        />
                      ))}
                    </Box>
                    <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", ml: 0.5 }}>
                      {msg.voiceDuration}
                    </Typography>
                  </Box>
                )}

                {/* Image */}
                {msg.type === "image" && (
                  <Box
                    component="img"
                    src={msg.content}
                    sx={{ width: 160, height: 160, borderRadius: 2, objectFit: "cover", cursor: "pointer" }}
                  />
                )}

                {/* Text */}
                {msg.type === "text" && (
                  <Box
                    sx={{
                      bgcolor: msg.sender === "me" ? alpha("#FE2C55", 0.85) : "rgba(255,255,255,0.12)",
                      borderRadius: msg.sender === "me" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      px: 1.5,
                      py: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 14,
                        color: "#fff",
                        fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                        lineHeight: 1.4,
                      }}
                    >
                      {msg.content}
                    </Typography>
                  </Box>
                )}

                {/* Reactions */}
                {msg.reactions && msg.reactions.length > 0 && (
                  <Box sx={{ display: "flex", mt: 0.3, ml: msg.sender === "me" ? 0 : 0.5 }}>
                    {msg.reactions.map((r, i) => (
                      <Chip
                        key={i}
                        label={r}
                        size="small"
                        sx={{
                          bgcolor: "rgba(255,255,255,0.15)",
                          color: "#fff",
                          fontSize: 12,
                          height: 22,
                          "& .MuiChip-label": { px: 0.8 },
                        }}
                      />
                    ))}
                  </Box>
                )}

                {/* Seen receipt */}
                {msg.seen && msg.sender === "me" && (
                  <Typography sx={{ fontSize: 10, color: "rgba(255,255,255,0.45)", mt: 0.3, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                    Seen
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <Box sx={{ display: "flex", alignItems: "flex-end", gap: 1, mt: 0.5 }}>
            <Avatar src="https://picsum.photos/seed/zoe/80/80" sx={{ width: 28, height: 28 }} />
            <Box
              sx={{
                bgcolor: "rgba(255,255,255,0.12)",
                borderRadius: "18px 18px 18px 4px",
                px: 1.5,
                py: 1.2,
                display: "flex",
                gap: 0.5,
                alignItems: "center",
              }}
            >
              {[0, 0.2, 0.4].map((delay, i) => (
                <Box
                  key={i}
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    bgcolor: "rgba(255,255,255,0.6)",
                    animation: "pulse 1.2s infinite",
                    animationDelay: `${delay}s`,
                    "@keyframes pulse": {
                      "0%, 60%, 100%": { transform: "translateY(0)" },
                      "30%": { transform: "translateY(-4px)" },
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        )}

        <div ref={bottomRef} />
      </Box>

      {/* Input Bar */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          px: 1,
          py: 1,
          pb: "max(env(safe-area-inset-bottom, 0px), 8px)",
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          bgcolor: "#000",
          flexShrink: 0,
        }}
      >
        <IconButton sx={{ color: "rgba(255,255,255,0.6)", p: 1 }}>
          <EmojiEmotionsOutlinedIcon />
        </IconButton>
        <Box
          sx={{
            flex: 1,
            bgcolor: "rgba(255,255,255,0.1)",
            borderRadius: 3,
            px: 1.5,
            py: 0.8,
            display: "flex",
            alignItems: "center",
          }}
        >
          <InputBase
            fullWidth
            placeholder="Message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            multiline
            maxRows={4}
            sx={{
              color: "#fff",
              fontSize: 14,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              "& textarea": { padding: 0 },
            }}
          />
        </Box>
        {messageText.trim() ? (
          <IconButton
            onClick={sendMessage}
            sx={{
              bgcolor: "#FE2C55",
              color: "#fff",
              p: 1,
              "&:hover": { bgcolor: "#e0264c" },
              "&:active": { bgcolor: "#c0213f" },
            }}
          >
            <SendIcon sx={{ fontSize: 20 }} />
          </IconButton>
        ) : (
          <>
            <IconButton sx={{ color: "rgba(255,255,255,0.6)", p: 1 }}>
              <ImageOutlinedIcon />
            </IconButton>
            <IconButton sx={{ color: "rgba(255,255,255,0.6)", p: 1 }}>
              <MicNoneIcon />
            </IconButton>
          </>
        )}
      </Box>

      {/* Options Bottom Sheet */}
      {showOptionsSheet && (
        <Box
          sx={{ position: "fixed", inset: 0, bgcolor: "rgba(0,0,0,0.6)", zIndex: 100, display: "flex", alignItems: "flex-end" }}
          onClick={() => setShowOptionsSheet(false)}
        >
          <Box
            sx={{ width: "100%", bgcolor: "#1C1C1E", borderRadius: "16px 16px 0 0", pb: "env(safe-area-inset-bottom, 16px)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Box sx={{ width: 36, height: 4, bgcolor: "rgba(255,255,255,0.2)", borderRadius: 2, mx: "auto", mt: 1.5, mb: 2 }} />
            <Typography sx={{ px: 2, pb: 1.5, fontSize: 13, color: "rgba(255,255,255,0.45)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
              More options for @zoemusic
            </Typography>
            {[
              { label: "🔕  Mute notifications", action: () => setShowOptionsSheet(false) },
              { label: "🚫  Block @zoemusic", action: () => { setShowOptionsSheet(false); navigate("DirectMessagesScreen"); } },
              { label: "⚠️  Report", action: () => setShowOptionsSheet(false) },
              { label: "🗑  Delete conversation", action: () => { setShowOptionsSheet(false); navigate("DirectMessagesScreen"); }, danger: true },
              { label: "🧹  Clear chat", action: () => { setShowOptionsSheet(false); } },
            ].map((item) => (
              <Box
                key={item.label}
                onClick={item.action}
                sx={{
                  px: 2,
                  py: 1.8,
                  cursor: "pointer",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 16,
                    color: (item as { danger?: boolean }).danger ? "#FF3B30" : "#fff",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
            <Box
              onClick={() => setShowOptionsSheet(false)}
              sx={{
                mx: 2,
                mt: 1.5,
                mb: 1,
                py: 1.5,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.1)",
                textAlign: "center",
                cursor: "pointer",
                "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
              }}
            >
              <Typography sx={{ fontSize: 16, fontWeight: 600, color: "#fff", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                Cancel
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
}