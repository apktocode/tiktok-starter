import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import { alpha } from "@mui/material/styles";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

const toastScenarios = [
  {
    id: "link_copied",
    label: "Link Copied",
    message: "Link copied",
    icon: "success",
    color: "#22C55E",
    trigger: "User copies a share link",
    actionLabel: "Copy Link",
    actionIcon: ContentCopyIcon,
  },
  {
    id: "added_favorites",
    label: "Added to Favorites",
    message: "Added to Favorites",
    icon: "success",
    color: "#22C55E",
    trigger: "User saves a video",
    actionLabel: "Add to Favorites",
    actionIcon: BookmarkBorderIcon,
  },
  {
    id: "removed_favorites",
    label: "Removed from Favorites",
    message: "Removed from Favorites",
    icon: "info",
    color: "#60A5FA",
    trigger: "User removes from saved",
    actionLabel: "Remove Favorites",
    actionIcon: BookmarkIcon,
  },
  {
    id: "copyright_error",
    label: "Copyright Warning",
    message: "Can't save video with this sound due to copyright regulations.",
    icon: "warning",
    color: "#F59E0B",
    trigger: "User tries to save copyrighted audio",
    actionLabel: "Try to Save",
    actionIcon: BookmarkBorderIcon,
  },
  {
    id: "comment_error",
    label: "Comment Failed",
    message: "Couldn't add comment",
    icon: "error",
    color: "#EF4444",
    trigger: "Comment fails to post",
    actionLabel: "Post Comment",
    actionIcon: ErrorOutlineIcon,
  },
];

type ToastState = {
  visible: boolean;
  message: string;
  iconType: string;
  color: string;
};

export default function ShareErrorToastScreen({
  navigate,
}: {
  navigate: (screen: string) => void;
}) {
  const [activeToast, setActiveToast] = useState<ToastState>({
    visible: false,
    message: "",
    iconType: "info",
    color: "#22C55E",
  });
  const [favoritedIds, setFavoritedIds] = useState<Set<string>>(new Set());

  const triggerToast = (scenario: (typeof toastScenarios)[0]) => {
    // Handle favorite toggle
    if (scenario.id === "added_favorites" || scenario.id === "removed_favorites") {
      setFavoritedIds((prev) => {
        const next = new Set(prev);
        if (scenario.id === "added_favorites") {
          next.add("demo_video");
        } else {
          next.delete("demo_video");
        }
        return next;
      });
    }

    setActiveToast({
      visible: true,
      message: scenario.message,
      iconType: scenario.icon,
      color: scenario.color,
    });

    setTimeout(() => {
      setActiveToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  };

  const getToastIcon = (iconType: string, color: string) => {
    const iconSx = { fontSize: 18, color };
    switch (iconType) {
      case "success":
        return <CheckCircleOutlineIcon sx={iconSx} />;
      case "warning":
        return <WarningAmberIcon sx={iconSx} />;
      case "error":
        return <ErrorOutlineIcon sx={iconSx} />;
      default:
        return <InfoOutlinedIcon sx={iconSx} />;
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: "#121212",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 5,
          pb: 1.5,
          borderBottom: `1px solid ${alpha("#fff", 0.08)}`,
          gap: 1,
        }}
      >
        <IconButton
          onClick={() => navigate("ShareSheetScreen")}
          sx={{ color: "#fff", width: 44, height: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 18, flex: 1 }}>
          Share Notifications
        </Typography>
      </Box>

      {/* Info section */}
      <Box
        sx={{
          mx: 2,
          mt: 2,
          mb: 1,
          p: 2,
          bgcolor: alpha("#60A5FA", 0.08),
          borderRadius: 2,
          border: `1px solid ${alpha("#60A5FA", 0.15)}`,
          display: "flex",
          gap: 1.5,
          alignItems: "flex-start",
        }}
      >
        <InfoOutlinedIcon sx={{ color: "#60A5FA", fontSize: 18, flexShrink: 0, mt: 0.2 }} />
        <Typography sx={{ color: alpha("#fff", 0.65), fontSize: 13, lineHeight: 1.5 }}>
          Tap any scenario below to preview how TikTok shows feedback toasts for share actions. These
          brief notifications auto-dismiss after ~2-3 seconds.
        </Typography>
      </Box>

      {/* Scenario list */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 2,
          py: 1,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        <Typography
          sx={{ color: alpha("#fff", 0.4), fontSize: 12, fontWeight: 600, mb: 1.5, mt: 0.5 }}
        >
          TOAST SCENARIOS — TAP TO PREVIEW
        </Typography>

        {toastScenarios.map((scenario) => {
          const ActionIcon = scenario.actionIcon;
          return (
            <Box
              key={scenario.id}
              onClick={() => triggerToast(scenario)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 2,
                mb: 1,
                bgcolor: alpha("#fff", 0.05),
                borderRadius: 2.5,
                cursor: "pointer",
                border: `1px solid ${alpha("#fff", 0.06)}`,
                "&:active": { bgcolor: alpha("#fff", 0.09) },
                transition: "background-color 0.15s",
              }}
            >
              {/* Icon */}
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  bgcolor: alpha(scenario.color, 0.12),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ActionIcon sx={{ color: scenario.color, fontSize: 22 }} />
              </Box>

              {/* Text */}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: 14, mb: 0.25 }}>
                  {scenario.label}
                </Typography>
                <Typography
                  sx={{
                    color: alpha("#fff", 0.45),
                    fontSize: 12,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {scenario.trigger}
                </Typography>
              </Box>

              {/* Preview badge */}
              <Box
                sx={{
                  bgcolor: alpha(scenario.color, 0.15),
                  color: scenario.color,
                  px: 1.25,
                  py: 0.4,
                  borderRadius: 100,
                  fontSize: 11,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                Preview
              </Box>
            </Box>
          );
        })}

        {/* Demo video card */}
        <Typography
          sx={{
            color: alpha("#fff", 0.4),
            fontSize: 12,
            fontWeight: 600,
            mb: 1.5,
            mt: 2,
          }}
        >
          DEMO CONTENT
        </Typography>
        <Box
          sx={{
            bgcolor: alpha("#fff", 0.04),
            borderRadius: 2.5,
            overflow: "hidden",
            border: `1px solid ${alpha("#fff", 0.06)}`,
            mb: 3,
          }}
        >
          <Box
            component="img"
            src="https://picsum.photos/400/200"
            alt="demo video"
            sx={{ width: "100%", height: 180, objectFit: "cover", display: "block" }}
          />
          <Box sx={{ p: 2, display: "flex", alignItems: "flex-start", gap: 1.5 }}>
            <Box
              component="img"
              src="https://picsum.photos/seed/chef/40/40"
              alt="chef_mike"
              sx={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0 }}
            />
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>
                @chef_mike
              </Typography>
              <Typography
                sx={{ color: alpha("#fff", 0.55), fontSize: 12, lineHeight: 1.4, mt: 0.25 }}
              >
                The easiest pasta recipe you'll ever make 🍝 #cooking #pasta
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerToast(
                    favoritedIds.has("demo_video") ? toastScenarios[2] : toastScenarios[1]
                  );
                }}
                sx={{ color: favoritedIds.has("demo_video") ? "#FFD700" : alpha("#fff", 0.5) }}
              >
                {favoritedIds.has("demo_video") ? (
                  <BookmarkIcon fontSize="small" />
                ) : (
                  <BookmarkBorderIcon fontSize="small" />
                )}
              </IconButton>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerToast(toastScenarios[0]);
                }}
                sx={{ color: alpha("#fff", 0.5) }}
              >
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Toast overlay */}
      {activeToast.visible && (
        <Box
          sx={{
            position: "fixed",
            bottom: 80,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: 1,
            bgcolor: alpha("#1E1E1E", 0.97),
            color: "#fff",
            px: 2.5,
            py: 1.5,
            borderRadius: 100,
            maxWidth: "90vw",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
            animation: "fadeSlideIn 0.25s ease-out",
            "@keyframes fadeSlideIn": {
              from: { opacity: 0, transform: "translateX(-50%) translateY(12px)" },
              to: { opacity: 1, transform: "translateX(-50%) translateY(0)" },
            },
            border: `1px solid ${alpha(activeToast.color, 0.3)}`,
          }}
        >
          {getToastIcon(activeToast.iconType, activeToast.color)}
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 500,
              color: "#fff",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "75vw",
            }}
          >
            {activeToast.message}
          </Typography>
        </Box>
      )}

      {/* Navigation hint */}
      <Box
        sx={{
          px: 2,
          py: 2,
          borderTop: `1px solid ${alpha("#fff", 0.06)}`,
          display: "flex",
          gap: 1,
        }}
      >
        <Box
          onClick={() => navigate("ShareSheetScreen")}
          sx={{
            flex: 1,
            bgcolor: alpha("#fff", 0.08),
            color: "#fff",
            py: 1.5,
            borderRadius: 2,
            textAlign: "center",
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500,
            "&:active": { opacity: 0.8 },
          }}
        >
          Share Sheet
        </Box>
        <Box
          onClick={() => navigate("HomeScreen")}
          sx={{
            flex: 1,
            bgcolor: "#FF3B5C",
            color: "#fff",
            py: 1.5,
            borderRadius: 2,
            textAlign: "center",
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 600,
            "&:active": { opacity: 0.85 },
          }}
        >
          Go Home
        </Box>
      </Box>
    </Box>
  );
}