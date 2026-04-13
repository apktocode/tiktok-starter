import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import ImageIcon from "@mui/icons-material/Image";
import LinkIcon from "@mui/icons-material/Link";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import CategoryIcon from "@mui/icons-material/Category";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const PROFILE_DATA = {
  name: "Mia Johnson",
  username: "@mia.johnson",
  bio: "📍 NYC | travel + food content ✈️🍜 | collabs: mia@email.com",
  link: "https://linktr.ee/miajohnson",
  category: "Travel",
  avatarUrl: "https://picsum.photos/seed/mia/200/200",
};

export default function EditProfileScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [name, setName] = useState(PROFILE_DATA.name);
  const [username, setUsername] = useState(PROFILE_DATA.username);
  const [bio, setBio] = useState(PROFILE_DATA.bio);
  const [link, setLink] = useState(PROFILE_DATA.link);
  const [showBanner, setShowBanner] = useState(true);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [showAvatarOptions, setShowAvatarOptions] = useState(false);

  const handleSave = () => {
    navigate("ProfileScreen");
  };

  const handleBack = () => {
    navigate("ProfileScreen");
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#121212",
        display: "flex",
        flexDirection: "column",
        position: "relative",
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
        <IconButton onClick={handleBack} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>
          Edit profile
        </Typography>
        <Button
          onClick={handleSave}
          sx={{
            color: "#fe2c55",
            fontWeight: 700,
            fontSize: "0.95rem",
            textTransform: "none",
            minHeight: 44,
          }}
        >
          Save
        </Button>
      </Box>

      {/* Avatar Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 3,
          position: "relative",
        }}
      >
        <Box
          sx={{ position: "relative", cursor: "pointer" }}
          onClick={() => setShowAvatarOptions(true)}
        >
          <Avatar
            src={PROFILE_DATA.avatarUrl}
            sx={{ width: 88, height: 88, border: "2px solid #333" }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              right: 0,
              bgcolor: "#fe2c55",
              borderRadius: "50%",
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CameraAltIcon sx={{ fontSize: 16, color: "#fff" }} />
          </Box>
        </Box>
        <Typography
          sx={{ color: "#fe2c55", mt: 1.5, fontWeight: 600, fontSize: "0.9rem", cursor: "pointer" }}
          onClick={() => setShowAvatarOptions(true)}
        >
          Change photo
        </Typography>
      </Box>

      {/* Avatar Options Sheet */}
      {showAvatarOptions && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: alpha("#000", 0.7),
            zIndex: 100,
            display: "flex",
            alignItems: "flex-end",
          }}
          onClick={() => setShowAvatarOptions(false)}
        >
          <Box
            sx={{ width: "100%", bgcolor: "#1e1e1e", borderRadius: "16px 16px 0 0", pb: 4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Box sx={{ display: "flex", justifyContent: "center", pt: 1.5, pb: 1 }}>
              <Box sx={{ width: 36, height: 4, bgcolor: "#444", borderRadius: 2 }} />
            </Box>
            {["Take photo", "Select from Gallery", "Cancel"].map((opt) => (
              <Box
                key={opt}
                sx={{
                  px: 3,
                  py: 1.8,
                  cursor: "pointer",
                  "&:hover": { bgcolor: alpha("#fff", 0.05) },
                }}
                onClick={() => setShowAvatarOptions(false)}
              >
                <Typography
                  sx={{
                    color: opt === "Cancel" ? "#fe2c55" : "#fff",
                    fontSize: "1rem",
                    textAlign: "center",
                  }}
                >
                  {opt}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Fields */}
      <Box sx={{ px: 2, flex: 1 }}>
        <Divider sx={{ borderColor: "#2a2a2a", mb: 2 }} />

        {/* Name */}
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ color: "#888", fontSize: "0.75rem", mb: 0.5, fontWeight: 600 }}>
            NAME
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={() => setActiveField("name")}
            onBlur={() => setActiveField(null)}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                bgcolor: "#1e1e1e",
                borderRadius: 2,
                "& fieldset": { borderColor: activeField === "name" ? "#fe2c55" : "#333" },
                "&:hover fieldset": { borderColor: "#555" },
                "&.Mui-focused fieldset": { borderColor: "#fe2c55" },
              },
              "& .MuiInputBase-input": { py: 1.5 },
            }}
          />
        </Box>

        {/* Username */}
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ color: "#888", fontSize: "0.75rem", mb: 0.5, fontWeight: 600 }}>
            USERNAME
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onFocus={() => setActiveField("username")}
            onBlur={() => setActiveField(null)}
            InputProps={{
              startAdornment: (
                <AlternateEmailIcon sx={{ color: "#888", fontSize: 18, mr: 0.5 }} />
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                bgcolor: "#1e1e1e",
                borderRadius: 2,
                "& fieldset": { borderColor: activeField === "username" ? "#fe2c55" : "#333" },
                "&:hover fieldset": { borderColor: "#555" },
                "&.Mui-focused fieldset": { borderColor: "#fe2c55" },
              },
              "& .MuiInputBase-input": { py: 1.5 },
            }}
          />
        </Box>

        {/* Bio */}
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ color: "#888", fontSize: "0.75rem", mb: 0.5, fontWeight: 600 }}>
            BIO
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            multiline
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            onFocus={() => setActiveField("bio")}
            onBlur={() => setActiveField(null)}
            placeholder="Tell your followers about yourself..."
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                bgcolor: "#1e1e1e",
                borderRadius: 2,
                "& fieldset": { borderColor: activeField === "bio" ? "#fe2c55" : "#333" },
                "&:hover fieldset": { borderColor: "#555" },
                "&.Mui-focused fieldset": { borderColor: "#fe2c55" },
              },
              "& .MuiInputBase-input::placeholder": { color: "#555" },
            }}
          />
          <Typography sx={{ color: "#555", fontSize: "0.75rem", textAlign: "right", mt: 0.5 }}>
            {bio.length}/80
          </Typography>
        </Box>

        {/* Link */}
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ color: "#888", fontSize: "0.75rem", mb: 0.5, fontWeight: 600 }}>
            LINK
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            onFocus={() => setActiveField("link")}
            onBlur={() => setActiveField(null)}
            placeholder="https://yourwebsite.com"
            InputProps={{
              startAdornment: <LinkIcon sx={{ color: "#888", fontSize: 18, mr: 0.5 }} />,
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                bgcolor: "#1e1e1e",
                borderRadius: 2,
                "& fieldset": { borderColor: activeField === "link" ? "#fe2c55" : "#333" },
                "&:hover fieldset": { borderColor: "#555" },
                "&.Mui-focused fieldset": { borderColor: "#fe2c55" },
              },
              "& .MuiInputBase-input": { py: 1.5 },
              "& .MuiInputBase-input::placeholder": { color: "#555" },
            }}
          />
        </Box>

        {/* Category */}
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ color: "#888", fontSize: "0.75rem", mb: 0.5, fontWeight: 600 }}>
            CATEGORY
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: "#1e1e1e",
              border: "1px solid #333",
              borderRadius: 2,
              px: 2,
              py: 1.5,
              cursor: "pointer",
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1}>
              <CategoryIcon sx={{ color: "#888", fontSize: 18 }} />
              <Typography sx={{ color: "#fff", fontSize: "0.95rem" }}>
                {PROFILE_DATA.category}
              </Typography>
            </Stack>
            <ChevronRightIcon sx={{ color: "#555" }} />
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#2a2a2a", mb: 2 }} />
      </Box>

      {/* Input Toolbar (when a field is focused) */}
      {activeField && (
        <Paper
          elevation={0}
          sx={{
            position: "sticky",
            bottom: showBanner ? 72 : 24,
            left: 0,
            right: 0,
            bgcolor: "#1a1a1a",
            borderTop: "1px solid #2a2a2a",
            px: 2,
            py: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 20,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <AlternateEmailIcon sx={{ fontSize: 22 }} />
            </IconButton>
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <EmojiEmotionsIcon sx={{ fontSize: 22 }} />
            </IconButton>
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <ImageIcon sx={{ fontSize: 22 }} />
            </IconButton>
            <IconButton sx={{ color: "#aaa", minWidth: 40, minHeight: 40, p: 0.5 }}>
              <LinkIcon sx={{ fontSize: 22 }} />
            </IconButton>
          </Stack>
          <Typography
            sx={{
              color: "#888",
              fontSize: "0.75rem",
              bgcolor: "#2a2a2a",
              px: 1.5,
              py: 0.5,
              borderRadius: 10,
            }}
          >
            {activeField === "bio" ? `${80 - bio.length}` : "100"}
          </Typography>
        </Paper>
      )}

      {/* Email Consent Banner */}
      {showBanner && (
        <Box
          sx={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            width: "calc(100% - 32px)",
            maxWidth: 420,
            bgcolor: "#2a2a2a",
            borderRadius: 10,
            px: 2,
            py: 1.2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 50,
            boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1.5, flex: 1, cursor: "pointer" }}
            onClick={() => navigate("EditProfileScreen")}
          >
            <SendIcon sx={{ color: "#fe2c55", fontSize: 20 }} />
            <Typography sx={{ color: "#fff", fontSize: "0.82rem", lineHeight: 1.3 }}>
              Get TikTok updates delivered to your inbox
            </Typography>
          </Box>
          <IconButton
            size="small"
            sx={{ color: "#888", ml: 1, minWidth: 36, minHeight: 36 }}
            onClick={() => setShowBanner(false)}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}