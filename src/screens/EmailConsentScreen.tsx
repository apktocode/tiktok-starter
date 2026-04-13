import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import CloseIcon from "@mui/icons-material/Close";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { alpha } from "@mui/material/styles";

const CONSENT_DATA = {
  title: "Stay in the loop",
  body: "Get the latest updates, tips, and news from TikTok delivered to your inbox. You can unsubscribe at any time.",
  primaryBtn: "Get updates",
  secondaryBtn: "No thanks",
  features: [
    "Trending content & creator tips",
    "Exclusive early access to new features",
    "Personalized recommendations just for you",
  ],
};

export default function EmailConsentScreen({ navigate }: { navigate: (screen: string) => void }) {
  const handleClose = () => {
    navigate("EditProfileScreen");
  };

  const handleAccept = () => {
    navigate("EditProfileScreen");
  };

  const handleDecline = () => {
    navigate("EditProfileScreen");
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
          justifyContent: "flex-end",
          p: 1,
          pt: 2,
        }}
      >
        <IconButton
          onClick={handleClose}
          sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Content */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          px: 3,
          pt: 2,
          pb: 6,
        }}
      >
        {/* Illustration */}
        <Box
          sx={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            bgcolor: alpha("#fe2c55", 0.15),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 4,
            position: "relative",
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: alpha("#fe2c55", 0.25),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MailOutlineIcon sx={{ fontSize: 44, color: "#fe2c55" }} />
          </Box>
          <Box
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 32,
              height: 32,
              borderRadius: "50%",
              bgcolor: "#69c9d0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <NotificationsActiveIcon sx={{ fontSize: 18, color: "#fff" }} />
          </Box>
        </Box>

        {/* TikTok Logo Text */}
        <Typography
          sx={{
            fontSize: "1.5rem",
            fontWeight: 900,
            color: "#fff",
            letterSpacing: "-0.5px",
            mb: 1,
          }}
        >
          Tik<Box component="span" sx={{ color: "#fe2c55" }}>Tok</Box>
        </Typography>

        {/* Title */}
        <Typography
          variant="h5"
          sx={{
            color: "#fff",
            fontWeight: 800,
            textAlign: "center",
            mb: 2,
            lineHeight: 1.2,
          }}
        >
          {CONSENT_DATA.title}
        </Typography>

        {/* Body */}
        <Typography
          sx={{
            color: "#aaa",
            textAlign: "center",
            fontSize: "0.95rem",
            lineHeight: 1.6,
            mb: 4,
          }}
        >
          {CONSENT_DATA.body}
        </Typography>

        {/* Feature list */}
        <Stack spacing={2} sx={{ width: "100%", mb: 5 }}>
          {CONSENT_DATA.features.map((feature, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "#1e1e1e",
                borderRadius: 3,
                px: 2,
                py: 1.5,
              }}
            >
              <CheckCircleIcon sx={{ color: "#69c9d0", fontSize: 22, flexShrink: 0 }} />
              <Typography sx={{ color: "#ddd", fontSize: "0.9rem" }}>{feature}</Typography>
            </Box>
          ))}
        </Stack>

        {/* Primary Button */}
        <Button
          fullWidth
          variant="contained"
          onClick={handleAccept}
          sx={{
            bgcolor: "#fe2c55",
            color: "#fff",
            fontWeight: 700,
            fontSize: "1rem",
            borderRadius: 10,
            py: 1.6,
            textTransform: "none",
            mb: 2,
            "&:hover": { bgcolor: "#d92044" },
            minHeight: 52,
          }}
        >
          {CONSENT_DATA.primaryBtn}
        </Button>

        {/* Secondary Button */}
        <Button
          fullWidth
          variant="text"
          onClick={handleDecline}
          sx={{
            color: "#888",
            fontWeight: 600,
            fontSize: "0.95rem",
            textTransform: "none",
            minHeight: 44,
            "&:hover": { bgcolor: alpha("#fff", 0.05) },
          }}
        >
          {CONSENT_DATA.secondaryBtn}
        </Button>

        {/* Fine print */}
        <Typography
          sx={{ color: "#555", fontSize: "0.72rem", textAlign: "center", mt: 2, lineHeight: 1.5 }}
        >
          By tapping "Get updates," you agree to receive marketing emails from TikTok. You can unsubscribe at any time via the link in any email.
        </Typography>
      </Box>
    </Box>
  );
}