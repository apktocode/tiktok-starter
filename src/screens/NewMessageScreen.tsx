import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import InputBase from "@mui/material/InputBase";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";

const SUGGESTED_CONTACTS = [
  { id: "zoe", name: "Zoe Music", username: "@zoemusic", avatar: "https://picsum.photos/seed/zoe/80/80", relation: "Follows you" },
  { id: "jake", name: "Jake Creates", username: "@jake_creates", avatar: "https://picsum.photos/seed/jake/80/80", relation: "Following" },
  { id: "dance", name: "Dance Crew", username: "@dance_crew", avatar: "https://picsum.photos/seed/dance/80/80", relation: "Follows you" },
  { id: "maya", name: "Maya Vibes", username: "@maya_vibes", avatar: "https://picsum.photos/seed/maya/80/80", relation: "Following" },
  { id: "chris", name: "Chris Edits", username: "@chris_edits", avatar: "https://picsum.photos/seed/chris/80/80", relation: "" },
];

const SEARCH_RESULTS = [
  { id: "dc", name: "Dance Crew", username: "@dance_crew", avatar: "https://picsum.photos/seed/dance/80/80", relation: "Follows you" },
  { id: "dk", name: "DanceKing99", username: "@danceking99", avatar: "https://picsum.photos/seed/danceking/80/80", relation: "" },
  { id: "pd", name: "Priya Dances", username: "@priyadances", avatar: "https://picsum.photos/seed/priya/80/80", relation: "Following" },
  { id: "dn", name: "DanceNation", username: "@dancenation", avatar: "https://picsum.photos/seed/dn/80/80", relation: "" },
];

type Contact = typeof SUGGESTED_CONTACTS[0];

export default function NewMessageScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState<Contact[]>([]);

  const isSearching = searchQuery.trim().length > 0;
  const results = isSearching
    ? SEARCH_RESULTS.filter(
        (c) =>
          c.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const displayList = isSearching ? results : SUGGESTED_CONTACTS;

  const toggleSelect = (contact: Contact) => {
    setSelected((prev) =>
      prev.find((c) => c.id === contact.id)
        ? prev.filter((c) => c.id !== contact.id)
        : [...prev, contact]
    );
  };

  const isSelected = (id: string) => selected.some((c) => c.id === id);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#000", color: "#fff" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1.5,
          pt: "env(safe-area-inset-top, 16px)",
          pb: 1,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          gap: 1,
        }}
      >
        <IconButton onClick={() => navigate("DirectMessagesScreen")} sx={{ color: "#fff", p: 1 }}>
          <CloseIcon />
        </IconButton>
        <Typography
          sx={{
            flex: 1,
            textAlign: "center",
            fontWeight: 700,
            fontSize: 17,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          New Message
        </Typography>
        <Button
          disabled={selected.length === 0}
          onClick={() => navigate("DirectMessagesScreen")}
          sx={{
            color: selected.length > 0 ? "#FE2C55" : "rgba(255,255,255,0.3)",
            fontWeight: 700,
            fontSize: 15,
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            minWidth: "auto",
            px: 1,
          }}
        >
          Next
        </Button>
      </Box>

      {/* Selected chips */}
      {selected.length > 0 && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 0.8,
            px: 2,
            py: 1,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {selected.map((contact) => (
            <Chip
              key={contact.id}
              avatar={<Avatar src={contact.avatar} sx={{ width: 24, height: 24 }} />}
              label={contact.username}
              onDelete={() => toggleSelect(contact)}
              deleteIcon={<CloseIcon sx={{ fontSize: 14, color: "rgba(255,255,255,0.7) !important" }} />}
              sx={{
                bgcolor: "rgba(254,44,85,0.2)",
                color: "#fff",
                fontSize: 13,
                height: 32,
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                "& .MuiChip-label": { px: 1 },
              }}
            />
          ))}
        </Box>
      )}

      {/* Search Bar */}
      <Box sx={{ px: 2, py: 1.2, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Paper
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "rgba(255,255,255,0.1)",
            borderRadius: 3,
            px: 1.5,
            py: 0.6,
          }}
        >
          <SearchIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20, mr: 1 }} />
          <InputBase
            autoFocus
            fullWidth
            placeholder="Search for an account to mention"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              color: "#fff",
              fontSize: 14,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          />
          {searchQuery && (
            <IconButton size="small" onClick={() => setSearchQuery("")} sx={{ color: "rgba(255,255,255,0.5)", p: 0.5 }}>
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Paper>
      </Box>

      {/* Suggested (horizontal scroll) — only when not searching */}
      {!isSearching && (
        <Box sx={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <Typography
            sx={{
              px: 2,
              pt: 1.5,
              pb: 1,
              fontSize: 13,
              color: "rgba(255,255,255,0.5)",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: 0.5,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          >
            Suggested
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              px: 2,
              pb: 1.5,
              overflowX: "auto",
              "::-webkit-scrollbar": { display: "none" },
            }}
          >
            {SUGGESTED_CONTACTS.map((contact) => (
              <Box
                key={contact.id}
                onClick={() => toggleSelect(contact)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.6,
                  cursor: "pointer",
                  flexShrink: 0,
                  minWidth: 56,
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <Avatar
                    src={contact.avatar}
                    sx={{
                      width: 52,
                      height: 52,
                      border: isSelected(contact.id) ? "2px solid #FE2C55" : "2px solid transparent",
                    }}
                  />
                  {isSelected(contact.id) && (
                    <CheckCircleIcon
                      sx={{
                        position: "absolute",
                        bottom: -2,
                        right: -2,
                        fontSize: 18,
                        color: "#FE2C55",
                        bgcolor: "#000",
                        borderRadius: "50%",
                      }}
                    />
                  )}
                </Box>
                <Typography
                  sx={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.7)",
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    textAlign: "center",
                    maxWidth: 56,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {contact.username.replace("@", "")}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Section header for search results / all contacts */}
      {isSearching && (
        <Typography
          sx={{
            px: 2,
            pt: 1.5,
            pb: 0.5,
            fontSize: 13,
            color: "rgba(255,255,255,0.5)",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          Results
        </Typography>
      )}

      {/* Contact List */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {displayList.length === 0 && isSearching ? (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pt: 6, gap: 2 }}>
            <PersonSearchIcon sx={{ fontSize: 56, color: "rgba(255,255,255,0.2)" }} />
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 15, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
              No accounts found
            </Typography>
          </Box>
        ) : (
          <List sx={{ p: 0 }}>
            {displayList.map((contact) => (
              <ListItem
                key={contact.id}
                onClick={() => toggleSelect(contact)}
                sx={{
                  px: 2,
                  py: 1.2,
                  cursor: "pointer",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                  "&:active": { bgcolor: "rgba(255,255,255,0.08)" },
                  gap: 1.5,
                  alignItems: "center",
                  minHeight: 64,
                }}
              >
                <Avatar src={contact.avatar} sx={{ width: 46, height: 46, flexShrink: 0 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#fff",
                      fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {contact.name}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography
                      sx={{
                        fontSize: 13,
                        color: "rgba(255,255,255,0.5)",
                        fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                      }}
                    >
                      {contact.username}
                    </Typography>
                    {contact.relation && (
                      <Typography
                        sx={{
                          fontSize: 11,
                          color: "rgba(255,255,255,0.35)",
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                          bgcolor: "rgba(255,255,255,0.08)",
                          px: 0.8,
                          py: 0.2,
                          borderRadius: 1,
                        }}
                      >
                        {contact.relation}
                      </Typography>
                    )}
                  </Box>
                </Box>
                {isSelected(contact.id) ? (
                  <CheckCircleIcon sx={{ color: "#FE2C55", fontSize: 24, flexShrink: 0 }} />
                ) : (
                  <RadioButtonUncheckedIcon sx={{ color: "rgba(255,255,255,0.3)", fontSize: 24, flexShrink: 0 }} />
                )}
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Box>
  );
}