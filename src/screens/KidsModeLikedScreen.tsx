import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

const likedVideos = [
  { title: "Puppy training tips 🐾", views: "3.1K", img: "https://picsum.photos/seed/puppy1/200/350", author: "@dogtrainer" },
  { title: "Easy origami butterfly ✂️", views: "910", img: "https://picsum.photos/seed/origami1/200/350", author: "@paperfun" },
  { title: "Funny cat moments 😂", views: "12K", img: "https://picsum.photos/seed/cats1/200/350", author: "@catlover" },
  { title: "Rainbow painting tutorial 🎨", views: "5.6K", img: "https://picsum.photos/seed/rainbow1/200/350", author: "@artlover" },
  { title: "Magic tricks for kids ✨", views: "22K", img: "https://picsum.photos/seed/magic1/200/350", author: "@magicboy" },
  { title: "Baking cookies 🍪", views: "7.8K", img: "https://picsum.photos/seed/cookies1/200/350", author: "@kidsbaker" },
];

export default function KidsModeLikedScreen({ navigate }: { navigate: (screen: string) => void }) {
  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#0a0a0a", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 4.5,
          pb: 1.5,
          bgcolor: "#111",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <IconButton onClick={() => navigate("KidsModeHomeScreen")} sx={{ color: "#fff", mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <FavoriteBorderIcon sx={{ color: "#fe2c55", fontSize: 22, mr: 1 }} />
        <Typography sx={{ color: "#fff", fontSize: 18, fontWeight: 700 }}>Liked Videos</Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 14, ml: 1 }}>({likedVideos.length})</Typography>
      </Box>

      {/* Video Grid */}
      {likedVideos.length > 0 ? (
        <Box sx={{ flex: 1, overflowY: "auto", p: 1.5, "&::-webkit-scrollbar": { display: "none" } }}>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1.5 }}>
            {likedVideos.map((v, i) => (
              <Box
                key={i}
                onClick={() => navigate("VideoPlayerScreen")}
                sx={{
                  position: "relative",
                  borderRadius: 3,
                  overflow: "hidden",
                  aspectRatio: "9/14",
                  cursor: "pointer",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.5)",
                  "&:active": { opacity: 0.85, transform: "scale(0.98)" },
                  transition: "all 0.15s",
                }}
              >
                <Box
                  component="img"
                  src={v.img}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                {/* Play overlay on hover/tap */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(0,0,0,0.15)",
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      bgcolor: "rgba(255,255,255,0.2)",
                      backdropFilter: "blur(4px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <PlayArrowIcon sx={{ color: "#fff", fontSize: 24 }} />
                  </Box>
                </Box>

                {/* Info overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(transparent, rgba(0,0,0,0.85))",
                    p: 1.5,
                    pt: 3,
                  }}
                >
                  <Typography
                    sx={{
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: 1.3,
                      mb: 0.5,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {v.title}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 10 }}>{v.author}</Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                      <FavoriteBorderIcon sx={{ color: "#fe2c55", fontSize: 11 }} />
                      <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>{v.views}</Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      ) : (
        /* Empty State */
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            px: 4,
            gap: 2,
          }}
        >
          <Box sx={{ fontSize: 64, textAlign: "center" }}>💝</Box>
          <Typography sx={{ color: "#fff", fontSize: 18, fontWeight: 700, textAlign: "center" }}>
            No liked videos yet
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 14, textAlign: "center", lineHeight: 1.6 }}>
            Videos you like will appear here. Tap the heart icon on any video to save it!
          </Typography>
          <Box
            onClick={() => navigate("KidsModeHomeScreen")}
            sx={{
              bgcolor: "#fe2c55",
              color: "#fff",
              borderRadius: 3,
              px: 4,
              py: 1.5,
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
              mt: 1,
              minHeight: 48,
              display: "flex",
              alignItems: "center",
            }}
          >
            Explore Videos
          </Box>
        </Box>
      )}
    </Box>
  );
}