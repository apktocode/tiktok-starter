import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import DiamondIcon from "@mui/icons-material/Diamond";
import FavoriteIcon from "@mui/icons-material/Favorite";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PeopleIcon from "@mui/icons-material/People";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ShareIcon from "@mui/icons-material/Share";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const TOP_GIFTERS = [
  { rank: 1, avatar: "https://picsum.photos/48/48?random=41", username: "@gifter_max", diamonds: 200 },
  { rank: 2, avatar: "https://picsum.photos/48/48?random=42", username: "@luna77", diamonds: 85 },
  { rank: 3, avatar: "https://picsum.photos/48/48?random=43", username: "@topviewer", diamonds: 55 },
];

const TOP_COMMENTS = [
  { id: 1, avatar: "https://picsum.photos/36/36?random=51", username: "@beachvibes22", text: "omg love your hair today!!", likes: 247 },
  { id: 2, avatar: "https://picsum.photos/36/36?random=52", username: "@neon_panda", text: "LOVEEE your energy 🌟", likes: 183 },
  { id: 3, avatar: "https://picsum.photos/36/36?random=53", username: "@cosmic_jay", text: "best stream ever!! 🔥🔥", likes: 121 },
];

const RANK_COLORS = ["#FFD700", "#C0C0C0", "#CD7F32"];
const RANK_LABELS = ["🥇", "🥈", "🥉"];

export default function LiveEndScreen({ navigate }: { navigate: (screen: string) => void }) {
  return (
    <Box sx={{ width: "100%", minHeight: "100dvh", bgcolor: "#0a0a0a", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", pt: 5, pb: 2, px: 2 }}>
        <Box sx={{ textAlign: "center" }}>
          <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: "1.3rem" }}>Live Summary</Typography>
          <Typography sx={{ color: alpha("#fff", 0.5), fontSize: "0.78rem" }}>Your stream has ended</Typography>
        </Box>
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ position: "absolute", right: 8, top: 36, color: "#fff", width: 44, height: 44 }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* New Follower Banner */}
      <Box sx={{ mx: 2, mb: 2, bgcolor: alpha("#FE2C55", 0.15), border: "1px solid rgba(254,44,85,0.3)", borderRadius: 2.5, p: 1.5, display: "flex", alignItems: "center", gap: 1.5 }}>
        <PersonAddIcon sx={{ color: "#FE2C55", fontSize: 22 }} />
        <Typography sx={{ color: "#fff", fontSize: "0.85rem", fontWeight: 600 }}>
          You gained <Typography component="span" sx={{ color: "#FE2C55", fontWeight: 800 }}>+89</Typography> new followers during this live!
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, px: 2, mb: 2 }}>
        {[
          { icon: <VisibilityIcon sx={{ fontSize: 22, color: "#4FC3F7" }} />, label: "Viewers", value: "4,831", bg: alpha("#4FC3F7", 0.08) },
          { icon: <AccessTimeIcon sx={{ fontSize: 22, color: "#81C784" }} />, label: "Duration", value: "0h 32m 15s", bg: alpha("#81C784", 0.08) },
          { icon: <FavoriteIcon sx={{ fontSize: 22, color: "#FE2C55" }} />, label: "Likes", value: "12.6K", bg: alpha("#FE2C55", 0.08) },
          { icon: <PersonAddIcon sx={{ fontSize: 22, color: "#FFB74D" }} />, label: "New Followers", value: "+89", bg: alpha("#FFB74D", 0.08) },
          { icon: <DiamondIcon sx={{ fontSize: 22, color: "#CE93D8" }} />, label: "Gifts Received", value: "340 💎", bg: alpha("#CE93D8", 0.08) },
          { icon: <PeopleIcon sx={{ fontSize: 22, color: "#80CBC4" }} />, label: "Peak Viewers", value: "5,123", bg: alpha("#80CBC4", 0.08) },
        ].map((stat) => (
          <Box key={stat.label} sx={{ bgcolor: stat.bg, border: `1px solid ${alpha("#fff", 0.08)}`, borderRadius: 2.5, p: 2, display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              {stat.icon}
              <Typography sx={{ color: alpha("#fff", 0.6), fontSize: "0.72rem" }}>{stat.label}</Typography>
            </Box>
            <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: "1.15rem" }}>{stat.value}</Typography>
          </Box>
        ))}
      </Box>

      {/* Top Supporters */}
      <Box sx={{ px: 2, mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
          <EmojiEventsIcon sx={{ color: "#FFD700", fontSize: 20 }} />
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>Top Supporters</Typography>
        </Box>
        <Box sx={{ bgcolor: alpha("#fff", 0.05), borderRadius: 2.5, overflow: "hidden" }}>
          {TOP_GIFTERS.map((gifter, idx) => (
            <Box key={gifter.rank}>
              <Box
                onClick={() => navigate("ProfileScreen")}
                sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1.5, cursor: "pointer", "&:active": { bgcolor: alpha("#fff", 0.05) } }}
              >
                <Box sx={{ width: 28, textAlign: "center" }}>
                  <Typography sx={{ fontSize: "1.1rem" }}>{RANK_LABELS[idx]}</Typography>
                </Box>
                <Avatar src={gifter.avatar} sx={{ width: 40, height: 40, border: `2px solid ${RANK_COLORS[idx]}` }} />
                <Typography sx={{ flex: 1, color: "#fff", fontWeight: 600, fontSize: "0.88rem" }}>{gifter.username}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.4, bgcolor: alpha("#CE93D8", 0.15), borderRadius: 99, px: 1.2, py: 0.4 }}>
                  <DiamondIcon sx={{ fontSize: 12, color: "#CE93D8" }} />
                  <Typography sx={{ color: "#CE93D8", fontWeight: 700, fontSize: "0.82rem" }}>{gifter.diamonds}</Typography>
                </Box>
              </Box>
              {idx < TOP_GIFTERS.length - 1 && <Divider sx={{ borderColor: alpha("#fff", 0.06), ml: 8 }} />}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Top Comments */}
      <Box sx={{ px: 2, mb: 3 }}>
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "1rem", mb: 1.5 }}>Top Moments</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {TOP_COMMENTS.map((comment) => (
            <Box key={comment.id} sx={{ bgcolor: alpha("#fff", 0.05), borderRadius: 2, p: 1.5, display: "flex", alignItems: "flex-start", gap: 1.2 }}>
              <Avatar src={comment.avatar} sx={{ width: 32, height: 32 }} />
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ color: "#FE2C55", fontWeight: 700, fontSize: "0.78rem" }}>{comment.username}</Typography>
                <Typography sx={{ color: "#fff", fontSize: "0.82rem", mt: 0.2 }}>{comment.text}</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
                <FavoriteIcon sx={{ fontSize: 13, color: "#FE2C55" }} />
                <Typography sx={{ color: alpha("#fff", 0.6), fontSize: "0.75rem" }}>{comment.likes}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Action Buttons */}
      <Box sx={{ px: 2, pb: 4, mt: "auto", display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => navigate("ShareSheetScreen")}
          startIcon={<ShareIcon />}
          sx={{ bgcolor: "#FE2C55", color: "#fff", borderRadius: 3, py: 1.5, fontWeight: 700, fontSize: "0.95rem" }}
        >
          Share Recap
        </Button>
        <Button
          fullWidth
          variant="outlined"
          onClick={() => navigate("ProfileScreen")}
          sx={{ borderColor: alpha("#fff", 0.3), color: "#fff", borderRadius: 3, py: 1.3, fontWeight: 600, fontSize: "0.9rem" }}
        >
          Go to Profile
        </Button>
        <Button
          fullWidth
          onClick={() => navigate("HomeScreen")}
          sx={{ color: alpha("#fff", 0.6), fontSize: "0.88rem", py: 1 }}
        >
          Done
        </Button>
      </Box>
    </Box>
  );
}