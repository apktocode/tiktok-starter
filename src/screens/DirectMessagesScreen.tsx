import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import InputBase from "@mui/material/InputBase";
import Divider from "@mui/material/Divider";
import Snackbar from "@mui/material/Snackbar";
import Fade from "@mui/material/Fade";
import { alpha } from "@mui/material/styles";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import SendIcon from "@mui/icons-material/Send";
import AddIcon from "@mui/icons-material/Add";
import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const allContacts = [
  {
    id: "1",
    username: "travelwithsarah",
    displayName: "Sarah ✈️",
    avatar: "https://picsum.photos/seed/sarah/80/80",
    lastMsg: "omg this recipe looks amazing!",
    time: "2m",
    unread: 2,
    verified: false,
  },
  {
    id: "2",
    username: "mike_creates",
    displayName: "Mike Creates",
    avatar: "https://picsum.photos/seed/mike/80/80",
    lastMsg: "Send me the link when you post 🔥",
    time: "15m",
    unread: 0,
    verified: true,
  },
  {
    id: "3",
    username: "foodie_jen",
    displayName: "Jen 🍜",
    avatar: "https://picsum.photos/seed/jen/80/80",
    lastMsg: "Tried this last night, SO good",
    time: "1h",
    unread: 1,
    verified: false,
  },
  {
    id: "4",
    username: "mike.art",
    displayName: "Mike Art",
    avatar: "https://picsum.photos/seed/mikeart/80/80",
    lastMsg: "Thanks for sharing!",
    time: "3h",
    unread: 0,
    verified: false,
  },
  {
    id: "5",
    username: "mikeofficial",
    displayName: "Mike Official",
    avatar: "https://picsum.photos/seed/mikeoff/80/80",
    lastMsg: "Hey, check this out",
    time: "1d",
    unread: 0,
    verified: true,
  },
  {
    id: "6",
    username: "dance_queen_aly",
    displayName: "Aly 💃",
    avatar: "https://picsum.photos/seed/aly/80/80",
    lastMsg: "lol yes!! 😂",
    time: "2d",
    unread: 0,
    verified: false,
  },
  {
    id: "7",
    username: "techbro_dev",
    displayName: "Dev 💻",
    avatar: "https://picsum.photos/seed/dev/80/80",
    lastMsg: "Saw your last video, great content",
    time: "3d",
    unread: 0,
    verified: false,
  },
];

const sharedContent = {
  thumbnail: "https://picsum.photos/60/80",
  title: "The easiest pasta recipe 🍝",
  author: "@chef_mike",
};

export default function DirectMessagesScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [videoTooLongDialog, setVideoTooLongDialog] = useState(false);
  const isShareMode = true;

  const filtered = allContacts.filter(
    (c) =>
      c.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.displayName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleSend = () => {
    if (!selectedId) return;
    setToastMsg("Message sent!");
    setToastOpen(true);
    setTimeout(() => navigate("DirectMessagesScreen"), 1200);
  };

  const handleAvatarTap = (id: string) => {
    navigate("ProfileScreen");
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
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 5,
          pb: 1,
          gap: 1,
          borderBottom: `1px solid ${alpha("#fff", 0.08)}`,
        }}
      >
        <IconButton
          onClick={() => navigate("HomeScreen")}
          sx={{ color: "#fff", width: 44, height: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 18, flex: 1 }}>
          {isShareMode ? "Send to" : "Messages"}
        </Typography>
        <IconButton sx={{ color: alpha("#fff", 0.6), width: 44, height: 44 }}>
          <AddIcon />
        </IconButton>
        <IconButton sx={{ color: alpha("#fff", 0.6), width: 44, height: 44 }}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Share content preview (if in share mode) */}
      {isShareMode && (
        <Box
          sx={{
            mx: 2,
            my: 1.5,
            p: 1.5,
            bgcolor: alpha("#fff", 0.06),
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            border: `1px solid ${alpha("#fff", 0.1)}`,
          }}
        >
          <Box
            component="img"
            src={sharedContent.thumbnail}
            alt="shared content"
            sx={{ width: 44, height: 56, borderRadius: 1, objectFit: "cover" }}
          />
          <Box>
            <Typography sx={{ color: "#fff", fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>
              {sharedContent.title}
            </Typography>
            <Typography sx={{ color: alpha("#fff", 0.5), fontSize: 11 }}>
              {sharedContent.author}
            </Typography>
          </Box>
          <Box sx={{ ml: "auto" }}>
            <ShareIcon sx={{ color: alpha("#fff", 0.4), fontSize: 18 }} />
          </Box>
        </Box>
      )}

      {/* Search bar */}
      <Box
        sx={{
          mx: 2,
          mb: 1.5,
          px: 1.5,
          py: 0.75,
          bgcolor: alpha("#fff", 0.08),
          borderRadius: 100,
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <SearchIcon sx={{ color: alpha("#fff", 0.4), fontSize: 20 }} />
        <InputBase
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for an account to mention"
          sx={{
            color: "#fff",
            fontSize: 14,
            flex: 1,
            "& input::placeholder": { color: alpha("#fff", 0.4) },
          }}
        />
        {searchQuery.length > 0 && (
          <IconButton
            size="small"
            onClick={() => setSearchQuery("")}
            sx={{ color: alpha("#fff", 0.4), p: 0.25 }}
          >
            ×
          </IconButton>
        )}
      </Box>

      {/* Contact list */}
      <Box sx={{ flex: 1, overflowY: "auto", "&::-webkit-scrollbar": { display: "none" } }}>
        {searchQuery && (
          <Typography
            sx={{ px: 2, py: 0.5, color: alpha("#fff", 0.4), fontSize: 12, fontWeight: 600 }}
          >
            SEARCH RESULTS
          </Typography>
        )}
        {!searchQuery && (
          <Typography
            sx={{ px: 2, py: 0.5, color: alpha("#fff", 0.4), fontSize: 12, fontWeight: 600 }}
          >
            SUGGESTED
          </Typography>
        )}

        {filtered.map((contact) => {
          const isSelected = selectedId === contact.id;
          return (
            <Box
              key={contact.id}
              onClick={() => handleSelect(contact.id)}
              sx={{
                display: "flex",
                alignItems: "center",
                px: 2,
                py: 1.25,
                gap: 1.5,
                cursor: "pointer",
                bgcolor: isSelected ? alpha("#FF3B5C", 0.08) : "transparent",
                transition: "background-color 0.15s",
                "&:active": { bgcolor: alpha("#fff", 0.05) },
              }}
            >
              {/* Avatar with tap-to-profile */}
              <Box
                onClick={(e) => {
                  e.stopPropagation();
                  handleAvatarTap(contact.id);
                }}
                sx={{ position: "relative", flexShrink: 0 }}
              >
                <Avatar
                  src={contact.avatar}
                  sx={{ width: 50, height: 50, border: isSelected ? "2px solid #FF3B5C" : "none" }}
                />
                {contact.unread > 0 && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      bgcolor: "#FF3B5C",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #121212",
                    }}
                  >
                    {contact.unread}
                  </Box>
                )}
              </Box>

              {/* Info */}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Typography
                    sx={{
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: 14,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {contact.displayName}
                  </Typography>
                  {contact.verified && (
                    <Box
                      sx={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        bgcolor: "#20D5EC",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Typography sx={{ color: "#fff", fontSize: 9, fontWeight: 900 }}>✓</Typography>
                    </Box>
                  )}
                </Box>
                <Typography
                  sx={{
                    color: alpha("#fff", 0.45),
                    fontSize: 12,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  @{contact.username} · {contact.time}
                </Typography>
              </Box>

              {/* Selection indicator */}
              <Box sx={{ flexShrink: 0 }}>
                {isSelected ? (
                  <CheckCircleIcon sx={{ color: "#FF3B5C", fontSize: 24 }} />
                ) : (
                  <RadioButtonUncheckedIcon sx={{ color: alpha("#fff", 0.25), fontSize: 24 }} />
                )}
              </Box>
            </Box>
          );
        })}

        {filtered.length === 0 && (
          <Box sx={{ textAlign: "center", py: 6 }}>
            <Typography sx={{ color: alpha("#fff", 0.4), fontSize: 14 }}>
              No results for "{searchQuery}"
            </Typography>
          </Box>
        )}
      </Box>

      {/* Bottom send button */}
      <Box
        sx={{
          px: 2,
          py: 2,
          borderTop: `1px solid ${alpha("#fff", 0.08)}`,
          bgcolor: "#121212",
          display: "flex",
          gap: 1.5,
          alignItems: "center",
        }}
      >
        {selectedId && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flex: 1,
              overflow: "hidden",
            }}
          >
            <Avatar
              src={allContacts.find((c) => c.id === selectedId)?.avatar}
              sx={{ width: 32, height: 32 }}
            />
            <Typography
              sx={{
                color: "#fff",
                fontSize: 13,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {allContacts.find((c) => c.id === selectedId)?.displayName}
            </Typography>
          </Box>
        )}
        <Box
          onClick={handleSend}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            bgcolor: selectedId ? "#FF3B5C" : alpha("#fff", 0.12),
            color: selectedId ? "#fff" : alpha("#fff", 0.3),
            borderRadius: 100,
            px: 3,
            py: 1.5,
            cursor: selectedId ? "pointer" : "default",
            minWidth: 100,
            transition: "background-color 0.2s",
            flex: selectedId ? "0 0 auto" : 1,
            "&:active": selectedId ? { opacity: 0.85 } : {},
          }}
        >
          <SendIcon sx={{ fontSize: 16 }} />
          <Typography sx={{ fontWeight: 600, fontSize: 15 }}>Send</Typography>
        </Box>
      </Box>

      {/* Video too long dialog */}
      {videoTooLongDialog && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: alpha("#000", 0.7),
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 3,
          }}
        >
          <Box
            sx={{
              bgcolor: "#2C2C2E",
              borderRadius: 3,
              p: 3,
              width: "100%",
              maxWidth: 320,
            }}
          >
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 17, mb: 1 }}>
              Video too long
            </Typography>
            <Typography sx={{ color: alpha("#fff", 0.6), fontSize: 14, mb: 3, lineHeight: 1.5 }}>
              Videos over 60 seconds cannot be shared via direct message.
            </Typography>
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Box
                onClick={() => setVideoTooLongDialog(false)}
                sx={{
                  flex: 1,
                  textAlign: "center",
                  py: 1.25,
                  borderRadius: 2,
                  bgcolor: alpha("#fff", 0.1),
                  cursor: "pointer",
                }}
              >
                <Typography sx={{ color: "#fff", fontWeight: 500 }}>Cancel</Typography>
              </Box>
              <Box
                onClick={() => {
                  setVideoTooLongDialog(false);
                  handleSend();
                }}
                sx={{
                  flex: 1,
                  textAlign: "center",
                  py: 1.25,
                  borderRadius: 2,
                  bgcolor: "#FF3B5C",
                  cursor: "pointer",
                }}
              >
                <Typography sx={{ color: "#fff", fontWeight: 600 }}>Confirm</Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      )}

      {/* Toast */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={2500}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        TransitionComponent={Fade}
      >
        <Box
          sx={{
            bgcolor: alpha("#333", 0.95),
            color: "#fff",
            px: 3,
            py: 1.5,
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 500,
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
          }}
        >
          {toastMsg}
        </Box>
      </Snackbar>
    </Box>
  );
}