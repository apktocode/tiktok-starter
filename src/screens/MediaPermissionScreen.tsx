import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";

import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import LockIcon from "@mui/icons-material/Lock";
import SettingsIcon from "@mui/icons-material/Settings";
import CloseIcon from "@mui/icons-material/Close";

export default function MediaPermissionScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [returnedFromSettings, setReturnedFromSettings] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastOpen(true);
    setTimeout(() => setToastOpen(false), 2500);
  };

  const handleOpenSettings = () => {
    // Simulate returning from settings with permission granted
    setTimeout(() => {
      setReturnedFromSettings(true);
      setPermissionGranted(true);
      showToast("Permission granted! Continuing...");
      setTimeout(() => navigate("ShareSheetScreen"), 1500);
    }, 1500);
  };

  const handleCancel = () => {
    navigate("ShareSheetScreen");
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: "#121212",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        px: 3,
      }}
    >
      {/* Close button */}
      <Box
        onClick={handleCancel}
        sx={{
          position: "absolute",
          top: 52,
          right: 16,
          width: 36,
          height: 36,
          borderRadius: "50%",
          bgcolor: alpha("#fff", 0.1),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <CloseIcon sx={{ color: "#fff", fontSize: 20 }} />
      </Box>

      {/* Dialog card */}
      <Box
        sx={{
          bgcolor: "#2C2C2E",
          borderRadius: 4,
          p: 3.5,
          width: "100%",
          maxWidth: 360,
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2.5,
        }}
      >
        {/* Icon cluster */}
        <Box sx={{ position: "relative", width: 80, height: 80, mb: 0.5 }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: alpha("#FF3B5C", 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <PhotoLibraryIcon sx={{ color: "#FF3B5C", fontSize: 36 }} />
          </Box>
          <Box
            sx={{
              position: "absolute",
              bottom: -2,
              right: -2,
              width: 28,
              height: 28,
              borderRadius: "50%",
              bgcolor: "#FF3B5C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #2C2C2E",
            }}
          >
            <LockIcon sx={{ color: "#fff", fontSize: 14 }} />
          </Box>
        </Box>

        {/* Title */}
        <Box sx={{ textAlign: "center" }}>
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 700,
              fontSize: 18,
              lineHeight: 1.3,
              mb: 1,
            }}
          >
            Allow TikTok to access your photos and videos
          </Typography>
          <Typography
            sx={{
              color: alpha("#fff", 0.55),
              fontSize: 14,
              lineHeight: 1.6,
              textAlign: "center",
            }}
          >
            To share media, TikTok needs permission to view your photos and videos. You can change
            this anytime in your device settings.
          </Typography>
        </Box>

        {/* Permissions detail list */}
        <Box
          sx={{
            bgcolor: alpha("#fff", 0.05),
            borderRadius: 2,
            p: 2,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {[
            { emoji: "📷", text: "View photos and albums" },
            { emoji: "🎬", text: "Access video files" },
            { emoji: "📤", text: "Share selected media" },
          ].map((item) => (
            <Box key={item.text} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Typography sx={{ fontSize: 18 }}>{item.emoji}</Typography>
              <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 13 }}>{item.text}</Typography>
            </Box>
          ))}
        </Box>

        {/* Buttons */}
        <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1.5 }}>
          {/* Primary: Open settings */}
          <Box
            onClick={handleOpenSettings}
            sx={{
              width: "100%",
              bgcolor: "#FF3B5C",
              color: "#fff",
              py: 1.75,
              borderRadius: 100,
              textAlign: "center",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              fontWeight: 700,
              fontSize: 15,
              "&:active": { opacity: 0.85 },
            }}
          >
            <SettingsIcon sx={{ fontSize: 18 }} />
            Open settings
          </Box>

          {/* Secondary: Cancel */}
          <Box
            onClick={handleCancel}
            sx={{
              width: "100%",
              bgcolor: alpha("#fff", 0.08),
              color: alpha("#fff", 0.7),
              py: 1.75,
              borderRadius: 100,
              textAlign: "center",
              cursor: "pointer",
              fontWeight: 500,
              fontSize: 15,
              "&:active": { opacity: 0.8 },
            }}
          >
            Cancel
          </Box>
        </Box>

        {/* Privacy note */}
        <Typography
          sx={{ color: alpha("#fff", 0.3), fontSize: 11, textAlign: "center", lineHeight: 1.5 }}
        >
          TikTok will only access media you choose to share. Read our{" "}
          <Box
            component="span"
            onClick={() => navigate("InAppWebScreen")}
            sx={{ color: alpha("#FF3B5C", 0.8), cursor: "pointer" }}
          >
            Privacy Policy
          </Box>
        </Typography>
      </Box>

      {/* Returning from settings state */}
      {returnedFromSettings && (
        <Box
          sx={{
            position: "absolute",
            bottom: 80,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: permissionGranted ? alpha("#22C55E", 0.9) : alpha("#EF4444", 0.9),
            color: "#fff",
            px: 3,
            py: 1.5,
            borderRadius: 100,
            display: "flex",
            alignItems: "center",
            gap: 1,
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
            whiteSpace: "nowrap",
          }}
        >
          <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
            {permissionGranted
              ? "Permission granted! Resuming..."
              : "Permission denied. Unable to access media."}
          </Typography>
        </Box>
      )}

      {/* Toast */}
      {toastOpen && (
        <Box
          sx={{
            position: "fixed",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: alpha("#333", 0.95),
            color: "#fff",
            px: 3,
            py: 1.5,
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 500,
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
            zIndex: 100,
            whiteSpace: "nowrap",
          }}
        >
          {toastMsg}
        </Box>
      )}
    </Box>
  );
}