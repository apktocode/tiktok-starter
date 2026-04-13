import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Fade from "@mui/material/Fade";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import LinkIcon from "@mui/icons-material/Link";
import DownloadIcon from "@mui/icons-material/Download";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import FlagIcon from "@mui/icons-material/Flag";
import CallSplitIcon from "@mui/icons-material/CallSplit";
import ContentCutIcon from "@mui/icons-material/ContentCut";
import SendIcon from "@mui/icons-material/Send";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import SmsIcon from "@mui/icons-material/Sms";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";

const SHARE_APPS = [
  { id: "dm", label: "Direct", icon: <SendIcon sx={{ fontSize: 28 }} />, color: "#fe2c55", screen: "DirectMessagesScreen" },
  { id: "link", label: "Copy link", icon: <LinkIcon sx={{ fontSize: 28 }} />, color: "#555" },
  { id: "whatsapp", label: "WhatsApp", icon: <WhatsAppIcon sx={{ fontSize: 28 }} />, color: "#25D366" },
  { id: "instagram", label: "Instagram", icon: <InstagramIcon sx={{ fontSize: 28 }} />, color: "#C13584" },
  { id: "facebook", label: "Facebook", icon: <FacebookIcon sx={{ fontSize: 28 }} />, color: "#1877F2" },
  { id: "twitter", label: "X (Twitter)", icon: <TwitterIcon sx={{ fontSize: 28 }} />, color: "#000" },
  { id: "sms", label: "SMS", icon: <SmsIcon sx={{ fontSize: 28 }} />, color: "#34B7F1" },
  { id: "more", label: "More", icon: <MoreHorizIcon sx={{ fontSize: 28 }} />, color: "#333" },
];

const SECONDARY_ACTIONS = [
  { id: "save", label: "Save video", icon: <DownloadIcon sx={{ fontSize: 22 }} />, sublabel: "Download to device" },
  { id: "favorites", label: "Add to Favorites", icon: <BookmarkBorderIcon sx={{ fontSize: 22 }} />, sublabel: "Save to your collection" },
  { id: "notinterested", label: "Not interested", icon: <ThumbDownOffAltIcon sx={{ fontSize: 22 }} />, sublabel: "See less like this" },
  { id: "report", label: "Report", icon: <FlagIcon sx={{ fontSize: 22 }} />, sublabel: "Report this video" },
  { id: "duet", label: "Duet", icon: <CallSplitIcon sx={{ fontSize: 22 }} />, sublabel: "Create with this video" },
  { id: "stitch", label: "Stitch", icon: <ContentCutIcon sx={{ fontSize: 22 }} />, sublabel: "Use a clip from this video" },
];

export default function ShareSheetScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [toast, setToast] = useState<string | null>(null);
  const [favoriteSaved, setFavoriteSaved] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleAppTap = (appId: string, screen?: string) => {
    if (appId === "link") {
      showToast("Link copied");
    } else if (appId === "dm" && screen) {
      navigate(screen);
    } else {
      showToast("Opening...");
      setTimeout(() => navigate("HomeScreen"), 800);
    }
  };

  const handleSecondaryAction = (id: string) => {
    switch (id) {
      case "save":
        setDownloading(true);
        showToast("Downloading...");
        setTimeout(() => {
          setDownloading(false);
          showToast("Saved to device");
        }, 2000);
        break;
      case "favorites":
        setFavoriteSaved((prev) => !prev);
        showToast(favoriteSaved ? "Removed from Favorites" : "Added to Favorites");
        break;
      case "notinterested":
        showToast("Got it, we'll show you less of this");
        setTimeout(() => navigate("HomeScreen"), 1200);
        break;
      case "report":
        showToast("Report submitted");
        setTimeout(() => navigate("HomeScreen"), 1200);
        break;
      case "duet":
        navigate("VideoRecordPermissionScreen");
        break;
      case "stitch":
        navigate("VideoRecordPermissionScreen");
        break;
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: alpha("#000", 0.6),
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      {/* Backdrop */}
      <Box
        onClick={() => navigate("HomeScreen")}
        sx={{ position: "absolute", inset: 0, zIndex: 0 }}
      />

      {/* Sheet */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          bgcolor: "#1a1a1a",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          overflow: "hidden",
          pb: 2,
        }}
      >
        {/* Drag handle */}
        <Box sx={{ width: 40, height: 4, bgcolor: "#555", borderRadius: 2, mx: "auto", mt: 1.5, mb: 1 }} />

        {/* Header */}
        <Box sx={{ px: 2, pb: 1.5, display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            component="img"
            src="https://picsum.photos/seed/chef_marco/80/80"
            sx={{ width: 52, height: 52, borderRadius: 1.5, objectFit: "cover" }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ color: "white", fontWeight: 700 }}>
              @chef_marco
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.6) }}>
              5-minute pasta that actually tastes amazing 🍝
            </Typography>
          </Box>
          <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: alpha("#fff", 0.7) }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: alpha("#fff", 0.1), mb: 2 }} />

        {/* Share App Icons */}
        <Box
          sx={{
            display: "flex",
            gap: 0,
            overflowX: "auto",
            px: 2,
            pb: 2,
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {SHARE_APPS.map((app) => (
            <Box
              key={app.id}
              onClick={() => handleAppTap(app.id, app.screen)}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.75,
                minWidth: 72,
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  bgcolor: alpha(app.color, 0.15),
                  border: `1px solid ${alpha(app.color, 0.3)}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: app.color === "#555" || app.color === "#333" ? alpha("#fff", 0.8) : app.color,
                }}
              >
                {app.icon}
              </Box>
              <Typography variant="caption" sx={{ color: alpha("#fff", 0.7), fontSize: "0.68rem", textAlign: "center" }}>
                {app.label}
              </Typography>
            </Box>
          ))}
        </Box>

        <Divider sx={{ borderColor: alpha("#fff", 0.1), mb: 0.5 }} />

        {/* Secondary Actions */}
        <Box sx={{ px: 0 }}>
          {SECONDARY_ACTIONS.map((action) => {
            const isFav = action.id === "favorites";
            return (
              <Box
                key={action.id}
                onClick={() => handleSecondaryAction(action.id)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  px: 2,
                  py: 1.5,
                  cursor: "pointer",
                  minHeight: 56,
                  "&:hover": { bgcolor: alpha("#fff", 0.05) },
                  "&:active": { bgcolor: alpha("#fff", 0.1) },
                }}
              >
                <Box sx={{ color: alpha("#fff", 0.85) }}>
                  {isFav
                    ? favoriteSaved
                      ? <BookmarkIcon sx={{ fontSize: 22, color: "#ffd700" }} />
                      : <BookmarkBorderIcon sx={{ fontSize: 22 }} />
                    : action.icon}
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: "white", fontWeight: 600 }}>
                    {isFav ? (favoriteSaved ? "Remove from Favorites" : "Add to Favorites") : action.label}
                  </Typography>
                  <Typography variant="caption" sx={{ color: alpha("#fff", 0.5) }}>
                    {action.sublabel}
                  </Typography>
                </Box>
                {action.id === "save" && downloading && (
                  <Box sx={{ ml: "auto" }}>
                    <Typography variant="caption" sx={{ color: "#fe2c55" }}>
                      Downloading...
                    </Typography>
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>

        {/* Copyright notice */}
        <Box
          sx={{
            mx: 2,
            mt: 1,
            p: 1.5,
            bgcolor: alpha("#fe2c55", 0.1),
            borderRadius: 2,
            border: `1px solid ${alpha("#fe2c55", 0.2)}`,
          }}
        >
          <Typography variant="caption" sx={{ color: alpha("#fff", 0.6), fontSize: "0.72rem", lineHeight: 1.4 }}>
            ⚠️ Can't save video with this sound due to copyright regulations.
          </Typography>
        </Box>
      </Box>

      {/* Toast */}
      <Fade in={!!toast}>
        <Box
          sx={{
            position: "fixed",
            top: "45%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: alpha("#000", 0.8),
            color: "white",
            px: 3,
            py: 1,
            borderRadius: 5,
            zIndex: 100,
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          <Typography variant="body2">{toast}</Typography>
        </Box>
      </Fade>
    </Box>
  );
}