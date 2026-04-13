import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Fade from "@mui/material/Fade";
import { alpha } from "@mui/material/styles";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ReplyIcon from "@mui/icons-material/Reply";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import EmojiEmotionsOutlinedIcon from "@mui/icons-material/EmojiEmotionsOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import LockIcon from "@mui/icons-material/Lock";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";

const SERIES_DATA = {
  title: "The Billionaire's Secret",
  totalEpisodes: 24,
  author: {
    username: "@romance_dramas",
    avatar: "https://picsum.photos/seed/romance_dramas/80/80",
  },
  episodes: [
    {
      id: 1,
      episode: 1,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep1/400/700",
      description: "Their first chance encounter in the pouring rain changed everything... 💔 #ShortDrama #RomanceDrama",
      likes: "218K",
      comments: "14.3K",
      shares: "8.7K",
      sound: "Original Sound — romance_dramas",
    },
    {
      id: 2,
      episode: 2,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep2/400/700",
      description: "She tried to forget him but fate had other plans... #ShortDrama #RomanceDrama #CEO",
      likes: "195K",
      comments: "11.2K",
      shares: "7.1K",
      sound: "Original Sound — romance_dramas",
    },
    {
      id: 3,
      episode: 3,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep3/400/700",
      description: "She never expected the CEO to recognize her from that stormy night... 💔 #ShortDrama #RomanceDrama",
      likes: "218K",
      comments: "14.3K",
      shares: "8.7K",
      sound: "Original Sound — romance_dramas",
    },
    {
      id: 4,
      episode: 4,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep4/400/700",
      description: "The truth behind the contract marriage is finally revealed... #ShortDrama #Twist",
      likes: "201K",
      comments: "12.8K",
      shares: "9.2K",
      sound: "Dramatic Strings — Studio Originals",
    },
    {
      id: 5,
      episode: 5,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep5/400/700",
      description: "He bought the entire restaurant just to speak to her again 😱 #ShortDrama #RomanceDrama",
      likes: "234K",
      comments: "16.1K",
      shares: "10.3K",
      sound: "Original Sound — romance_dramas",
    },
    {
      id: 6,
      episode: 6,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep6/400/700",
      description: "Her secret identity is finally exposed at the gala... 🌹 #ShortDrama #Romance",
      likes: "189K",
      comments: "9.8K",
      shares: "6.5K",
      sound: "Waltz in the Dark — Studio Originals",
    },
    {
      id: 7,
      episode: 7,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep7/400/700",
      description: "The jealous ex-girlfriend makes her move... 😤 #ShortDrama #Drama #RomanceDrama",
      likes: "212K",
      comments: "15.6K",
      shares: "8.9K",
      sound: "Original Sound — romance_dramas",
    },
    {
      id: 8,
      episode: 8,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep8/400/700",
      description: "He carries her out of the burning building without hesitation 🔥❤️ #ShortDrama",
      likes: "298K",
      comments: "22.4K",
      shares: "15.1K",
      sound: "Original Sound — romance_dramas",
    },
    {
      id: 9,
      episode: 9,
      locked: false,
      thumbnail: "https://picsum.photos/seed/ep9/400/700",
      description: "She discovers the one letter he never sent her... 💌 #ShortDrama #RomanceDrama",
      likes: "245K",
      comments: "18.7K",
      shares: "11.4K",
      sound: "Love Letter — piano cover",
    },
    {
      id: 10,
      episode: 10,
      locked: true,
      thumbnail: "https://picsum.photos/seed/ep10/400/700",
      description: "LOCKED — Unlock to continue watching #ShortDrama",
      likes: "0",
      comments: "0",
      shares: "0",
      sound: "Original Sound — romance_dramas",
    },
  ],
};

const COIN_BUNDLES = [
  { id: 1, coins: 80, episodes: 1, label: "Unlock 1 Episode", discount: null },
  { id: 2, coins: 350, episodes: 5, label: "Unlock 5 Episodes", discount: "Save 12%" },
];

interface Props {
  navigate: (screen: string) => void;
}

export default function SeriesInnerFeedScreen({ navigate }: Props) {
  const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(2); // ep 3 (0-indexed)
  const [liked, setLiked] = useState(false);
  const [likeCounts, setLikeCounts] = useState<Record<number, number>>({});
  const [commentText, setCommentText] = useState("");
  const [showCommentSheet, setShowCommentSheet] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showFavoritePopup, setShowFavoritePopup] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [favorited, setFavorited] = useState(false);
  const [selectedBundle, setSelectedBundle] = useState(0);
  const [unlockedEpisodes, setUnlockedEpisodes] = useState<Set<number>>(new Set());
  const [paused, setPaused] = useState(false);

  const currentEpisode = SERIES_DATA.episodes[currentEpisodeIndex];
  const episodeNumber = currentEpisode.episode;

  useEffect(() => {
    const timer = setTimeout(() => setShowFavoritePopup(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleSwipeUp = () => {
    const nextIndex = currentEpisodeIndex + 1;
    if (nextIndex >= SERIES_DATA.episodes.length) return;
    const nextEp = SERIES_DATA.episodes[nextIndex];
    if (nextEp.locked && !unlockedEpisodes.has(nextEp.episode)) {
      setShowPaywall(true);
    } else {
      setCurrentEpisodeIndex(nextIndex);
      setLiked(false);
    }
  };

  const handleSwipeDown = () => {
    if (currentEpisodeIndex > 0) {
      setCurrentEpisodeIndex(currentEpisodeIndex - 1);
      setLiked(false);
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikeCounts((prev) => ({
      ...prev,
      [episodeNumber]: (prev[episodeNumber] ?? 0) + (liked ? -1 : 1),
    }));
  };

  const handleConfirmPurchase = () => {
    const nextIndex = currentEpisodeIndex + 1;
    const nextEp = SERIES_DATA.episodes[nextIndex];
    const newUnlocked = new Set(unlockedEpisodes);
    const bundleEps = COIN_BUNDLES[selectedBundle].episodes;
    for (let i = 0; i < bundleEps; i++) {
      const epIdx = nextIndex + i;
      if (epIdx < SERIES_DATA.episodes.length) {
        newUnlocked.add(SERIES_DATA.episodes[epIdx].episode);
      }
    }
    setUnlockedEpisodes(newUnlocked);
    setShowPaywall(false);
    setCurrentEpisodeIndex(nextIndex);
    showToast("Episode unlocked!");
  };

  const handleAddToFavorites = () => {
    setFavorited(true);
    setShowFavoritePopup(false);
    showToast("Added to Favorites");
  };

  const handlePostComment = () => {
    if (!commentText.trim()) return;
    setCommentText("");
    setShowCommentSheet(false);
    showToast("Comment posted!");
  };

  const likeCountDisplay = (base: string, epNum: number) => {
    const delta = likeCounts[epNum] ?? 0;
    if (delta === 0) return base;
    const baseNum = parseFloat(base.replace("K", "")) * 1000;
    const newNum = baseNum + delta;
    if (newNum >= 1000) return (newNum / 1000).toFixed(1) + "K";
    return String(newNum);
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: "#000",
        position: "relative",
        overflow: "hidden",
        userSelect: "none",
      }}
      onTouchStart={(e) => {
        const startY = e.touches[0].clientY;
        const handleEnd = (endE: TouchEvent) => {
          const diff = startY - endE.changedTouches[0].clientY;
          if (diff > 50) handleSwipeUp();
          else if (diff < -50) handleSwipeDown();
          document.removeEventListener("touchend", handleEnd);
        };
        document.addEventListener("touchend", handleEnd);
      }}
    >
      {/* Background Video / Thumbnail */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${currentEpisode.thumbnail})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: currentEpisode.locked && !unlockedEpisodes.has(currentEpisode.episode)
            ? "blur(20px) brightness(0.4)"
            : "brightness(0.85)",
          transition: "filter 0.3s",
        }}
        onClick={() => setPaused(!paused)}
      />

      {/* Gradient overlays */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.3) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Paused indicator */}
      {paused && (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 72,
            height: 72,
            borderRadius: "50%",
            bgcolor: alpha("#000", 0.6),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <Typography sx={{ color: "#fff", fontSize: 32 }}>⏸</Typography>
        </Box>
      )}

      {/* Top Header */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          pt: "env(safe-area-inset-top, 12px)",
          pb: 1,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)",
          zIndex: 10,
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flex: 1, textAlign: "center", px: 1 }}>
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 14, lineHeight: 1.2 }} noWrap>
            {SERIES_DATA.title}
          </Typography>
          <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 12 }}>
            Ep {episodeNumber} / {SERIES_DATA.totalEpisodes}
          </Typography>
        </Box>
        <Chip
          label={`Ep ${episodeNumber}/${SERIES_DATA.totalEpisodes}`}
          size="small"
          sx={{
            bgcolor: alpha("#fff", 0.2),
            color: "#fff",
            fontSize: 11,
            height: 24,
            backdropFilter: "blur(8px)",
          }}
        />
      </Box>

      {/* Bottom Left Creator Info */}
      <Box
        sx={{
          position: "absolute",
          bottom: 140,
          left: 12,
          right: 80,
          zIndex: 10,
        }}
      >
        {/* Author Row */}
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, cursor: "pointer" }}
          onClick={() => navigate("ProfileScreen")}
        >
          <Avatar
            src={SERIES_DATA.author.avatar}
            sx={{
              width: 40,
              height: 40,
              border: "2px solid #fff",
              flexShrink: 0,
            }}
          />
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>
            {SERIES_DATA.author.username}
          </Typography>
        </Box>

        {/* Description */}
        <Typography
          sx={{
            color: "#fff",
            fontSize: 13,
            lineHeight: 1.5,
            mb: 1,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {currentEpisode.locked && !unlockedEpisodes.has(currentEpisode.episode)
            ? "This episode is locked. Unlock to continue watching the story!"
            : currentEpisode.description}
        </Typography>

        {/* Hashtags */}
        {!(currentEpisode.locked && !unlockedEpisodes.has(currentEpisode.episode)) && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1 }}>
            {["#ShortDrama", "#RomanceDrama"].map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                onClick={() => navigate("SearchScreen")}
                sx={{
                  bgcolor: alpha("#fff", 0.15),
                  color: "#fff",
                  fontSize: 12,
                  height: 24,
                  cursor: "pointer",
                  "&:hover": { bgcolor: alpha("#fff", 0.25) },
                }}
              />
            ))}
          </Box>
        )}

        {/* Sound */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box
            sx={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              bgcolor: "#ff2d55",
              border: "2px solid #fff",
              animation: "spin 3s linear infinite",
              "@keyframes spin": { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } },
              flexShrink: 0,
            }}
          />
          <Typography sx={{ color: alpha("#fff", 0.9), fontSize: 12 }} noWrap>
            Added sound — {currentEpisode.sound}
          </Typography>
        </Box>
      </Box>

      {/* Right Action Bar */}
      <Box
        sx={{
          position: "absolute",
          bottom: 140,
          right: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          zIndex: 10,
        }}
      >
        {/* Like */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton
            onClick={handleLike}
            sx={{ color: liked ? "#ff2d55" : "#fff", p: 0.5, minWidth: 44, minHeight: 44 }}
          >
            {liked ? <FavoriteIcon sx={{ fontSize: 32 }} /> : <FavoriteBorderIcon sx={{ fontSize: 32 }} />}
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>
            {likeCountDisplay(currentEpisode.likes, episodeNumber)}
          </Typography>
        </Box>

        {/* Comment */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton
            onClick={() => setShowCommentSheet(true)}
            sx={{ color: "#fff", p: 0.5, minWidth: 44, minHeight: 44 }}
          >
            <ChatBubbleOutlineIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>
            {currentEpisode.comments}
          </Typography>
        </Box>

        {/* Share */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton
            onClick={() => navigate("ShareSheetScreen")}
            sx={{ color: "#fff", p: 0.5, minWidth: 44, minHeight: 44 }}
          >
            <ReplyIcon sx={{ fontSize: 30, transform: "scaleX(-1)" }} />
          </IconButton>
          <Typography sx={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>
            {currentEpisode.shares}
          </Typography>
        </Box>

        {/* Bookmark/Favorite */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton
            onClick={() => {
              setFavorited(true);
              showToast("Added to Favorites");
            }}
            sx={{ color: favorited ? "#ffd700" : "#fff", p: 0.5, minWidth: 44, minHeight: 44 }}
          >
            <BookmarkBorderIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </Box>

        {/* More */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <IconButton sx={{ color: "#fff", p: 0.5, minWidth: 44, minHeight: 44 }}>
            <MoreHorizIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Comment Input Bar */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          px: 2,
          py: 1.5,
          pb: "calc(env(safe-area-inset-bottom, 0px) + 12px)",
          background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
          display: "flex",
          alignItems: "center",
          gap: 1,
          zIndex: 10,
        }}
      >
        <Box
          sx={{
            flex: 1,
            bgcolor: alpha("#fff", 0.15),
            borderRadius: 20,
            px: 2,
            py: 1,
            display: "flex",
            alignItems: "center",
            gap: 1,
            cursor: "text",
            minHeight: 44,
          }}
          onClick={() => setShowCommentSheet(true)}
        >
          <Typography sx={{ color: alpha("#fff", 0.6), fontSize: 14, flex: 1 }}>
            Add comment...
          </Typography>
          <IconButton size="small" sx={{ color: alpha("#fff", 0.7), p: 0.25 }}>
            <AlternateEmailIcon sx={{ fontSize: 18 }} />
          </IconButton>
          <IconButton size="small" sx={{ color: alpha("#fff", 0.7), p: 0.25 }}>
            <EmojiEmotionsOutlinedIcon sx={{ fontSize: 18 }} />
          </IconButton>
          <IconButton size="small" sx={{ color: alpha("#fff", 0.7), p: 0.25 }}>
            <ImageOutlinedIcon sx={{ fontSize: 18 }} />
          </IconButton>
          <IconButton size="small" sx={{ color: alpha("#fff", 0.7), p: 0.25 }}>
            <CardGiftcardIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Locked Episode Overlay */}
      {currentEpisode.locked && !unlockedEpisodes.has(currentEpisode.episode) && (
        <Box
          sx={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            zIndex: 15,
          }}
        >
          <LockIcon sx={{ fontSize: 64, color: "#fff" }} />
          <Typography sx={{ color: "#fff", fontSize: 18, fontWeight: 700, textAlign: "center" }}>
            Episode Locked
          </Typography>
          <Button
            variant="contained"
            onClick={() => setShowPaywall(true)}
            sx={{
              bgcolor: "#fe2c55",
              color: "#fff",
              borderRadius: 20,
              px: 4,
              py: 1,
              fontWeight: 700,
              "&:hover": { bgcolor: "#d4244a" },
            }}
          >
            Unlock Now
          </Button>
        </Box>
      )}

      {/* Swipe hint indicators */}
      <Box
        sx={{
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 1,
          zIndex: 5,
          pointerEvents: "none",
        }}
      >
        {SERIES_DATA.episodes.map((ep, idx) => (
          <Box
            key={ep.id}
            sx={{
              width: 4,
              height: idx === currentEpisodeIndex ? 20 : 4,
              borderRadius: 2,
              bgcolor: idx === currentEpisodeIndex ? "#fe2c55" : alpha("#fff", 0.4),
              transition: "all 0.2s",
            }}
          />
        ))}
      </Box>

      {/* Comment Bottom Sheet */}
      {showCommentSheet && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: alpha("#000", 0.5),
            zIndex: 20,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCommentSheet(false);
          }}
        >
          <Box
            sx={{
              bgcolor: "#1a1a1a",
              borderRadius: "16px 16px 0 0",
              maxHeight: "70dvh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Sheet Header */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.5, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>
                Comments · {currentEpisode.comments}
              </Typography>
              <IconButton onClick={() => setShowCommentSheet(false)} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
                ✕
              </IconButton>
            </Box>

            {/* Comments List */}
            <Box sx={{ flex: 1, overflowY: "auto", px: 2, py: 1 }}>
              {[
                { user: "@drama_addict", text: "This episode had me crying 😭 the OST is perfect!", likes: "8.2K", time: "1h" },
                { user: "@night_owl_99", text: "Can't believe she finally confronted him! About time 🔥", likes: "5.4K", time: "2h" },
                { user: "@kdrama_fan", text: "The cinematography in this episode is chef's kiss 🤌", likes: "3.1K", time: "3h" },
                { user: "@binge_watcher", text: "I've watched ep 3 like 7 times already", likes: "2.8K", time: "4h" },
                { user: "@hopeless_romantic", text: "The way he looks at her... I need a CEO husband 💀", likes: "12.3K", time: "5h" },
              ].map((comment, idx) => (
                <Box key={idx} sx={{ display: "flex", gap: 1.5, py: 1.5, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <Avatar
                    src={`https://picsum.photos/seed/${comment.user}/40/40`}
                    sx={{ width: 36, height: 36, flexShrink: 0, cursor: "pointer" }}
                    onClick={() => navigate("ProfileScreen")}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.25 }}>
                      <Typography sx={{ color: alpha("#fff", 0.6), fontSize: 12, fontWeight: 600 }}>
                        {comment.user}
                      </Typography>
                      <Typography sx={{ color: alpha("#fff", 0.3), fontSize: 11 }}>
                        {comment.time}
                      </Typography>
                    </Box>
                    <Typography sx={{ color: "#fff", fontSize: 14, lineHeight: 1.4 }}>
                      {comment.text}
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2, mt: 0.5 }}>
                      <Typography sx={{ color: alpha("#fff", 0.4), fontSize: 12 }}>
                        ❤️ {comment.likes}
                      </Typography>
                      <Typography sx={{ color: alpha("#fff", 0.4), fontSize: 12, cursor: "pointer" }}>
                        Reply
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Comment Input */}
            <Box sx={{ px: 2, py: 1.5, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", gap: 1, alignItems: "center" }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Add comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 20,
                    bgcolor: alpha("#fff", 0.1),
                    color: "#fff",
                    "& fieldset": { borderColor: "transparent" },
                    "&:hover fieldset": { borderColor: alpha("#fff", 0.3) },
                  },
                  "& .MuiInputBase-input::placeholder": { color: alpha("#fff", 0.4) },
                }}
                InputProps={{
                  endAdornment: (
                    <Box sx={{ display: "flex", gap: 0.5 }}>
                      <IconButton size="small" sx={{ color: alpha("#fff", 0.5), p: 0.5 }}>
                        <AlternateEmailIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                      <IconButton size="small" sx={{ color: alpha("#fff", 0.5), p: 0.5 }}>
                        <EmojiEmotionsOutlinedIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>
                  ),
                }}
              />
              <Button
                variant="contained"
                onClick={handlePostComment}
                disabled={!commentText.trim()}
                sx={{
                  bgcolor: "#fe2c55",
                  color: "#fff",
                  borderRadius: 20,
                  minWidth: 60,
                  py: 0.75,
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#d4244a" },
                  "&.Mui-disabled": { bgcolor: alpha("#fff", 0.1), color: alpha("#fff", 0.3) },
                }}
              >
                Post
              </Button>
            </Box>
          </Box>
        </Box>
      )}

      {/* Paywall Bottom Sheet */}
      {showPaywall && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: alpha("#000", 0.7),
            zIndex: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <Box
            sx={{
              bgcolor: "#1a1a1a",
              borderRadius: "20px 20px 0 0",
              px: 3,
              py: 3,
              pb: "calc(env(safe-area-inset-bottom, 0px) + 24px)",
            }}
          >
            {/* Handle */}
            <Box sx={{ width: 40, height: 4, bgcolor: alpha("#fff", 0.3), borderRadius: 2, mx: "auto", mb: 2 }} />

            {/* Header */}
            <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: 20, textAlign: "center", mb: 0.5 }}>
              Unlock Episode 10
            </Typography>
            <Typography sx={{ color: alpha("#fff", 0.6), fontSize: 14, textAlign: "center", mb: 2.5 }}>
              Continue watching "The Billionaire's Secret"
            </Typography>

            {/* Episode Preview */}
            <Box
              sx={{
                width: "100%",
                height: 120,
                borderRadius: 2,
                overflow: "hidden",
                mb: 2.5,
                position: "relative",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url(https://picsum.photos/seed/ep10preview/400/200)`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter: "blur(8px) brightness(0.4)",
                }}
              />
              <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <LockIcon sx={{ fontSize: 40, color: "#fff" }} />
              </Box>
            </Box>

            {/* Bundle Options */}
            {COIN_BUNDLES.map((bundle, idx) => (
              <Box
                key={bundle.id}
                onClick={() => setSelectedBundle(idx)}
                sx={{
                  border: `2px solid ${selectedBundle === idx ? "#fe2c55" : alpha("#fff", 0.2)}`,
                  borderRadius: 2,
                  p: 2,
                  mb: 1.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  bgcolor: selectedBundle === idx ? alpha("#fe2c55", 0.1) : "transparent",
                  transition: "all 0.2s",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography sx={{ fontSize: 22 }}>🪙</Typography>
                  <Box>
                    <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>
                      {bundle.coins} Coins
                    </Typography>
                    <Typography sx={{ color: alpha("#fff", 0.5), fontSize: 12 }}>
                      {bundle.label}
                    </Typography>
                  </Box>
                </Box>
                {bundle.discount && (
                  <Chip
                    label={bundle.discount}
                    size="small"
                    sx={{ bgcolor: "#fe2c55", color: "#fff", fontSize: 11, fontWeight: 700 }}
                  />
                )}
              </Box>
            ))}

            {/* Buttons */}
            <Button
              fullWidth
              variant="contained"
              onClick={handleConfirmPurchase}
              sx={{
                bgcolor: "#fe2c55",
                color: "#fff",
                borderRadius: 20,
                py: 1.5,
                fontWeight: 700,
                fontSize: 16,
                mt: 1,
                "&:hover": { bgcolor: "#d4244a" },
              }}
            >
              Confirm Purchase
            </Button>
            <Button
              fullWidth
              onClick={() => setShowPaywall(false)}
              sx={{ color: alpha("#fff", 0.5), mt: 1, py: 1 }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      )}

      {/* Favorite Drama Popup */}
      {showFavoritePopup && !favorited && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: alpha("#000", 0.5),
            zIndex: 25,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 3,
          }}
        >
          <Paper
            sx={{
              bgcolor: "#1e1e1e",
              borderRadius: 3,
              p: 3,
              width: "100%",
              maxWidth: 360,
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontSize: 36, mb: 1 }}>🎭</Typography>
            <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: 18, mb: 1 }}>
              Love this series?
            </Typography>
            <Typography sx={{ color: alpha("#fff", 0.6), fontSize: 14, mb: 3, lineHeight: 1.5 }}>
              Save this series to watch more later! Never miss an episode of "The Billionaire's Secret".
            </Typography>
            <Button
              fullWidth
              variant="contained"
              onClick={handleAddToFavorites}
              sx={{
                bgcolor: "#fe2c55",
                color: "#fff",
                borderRadius: 20,
                py: 1.25,
                fontWeight: 700,
                mb: 1.5,
                "&:hover": { bgcolor: "#d4244a" },
              }}
            >
              Add to Favorites
            </Button>
            <Button
              fullWidth
              onClick={() => setShowFavoritePopup(false)}
              sx={{ color: alpha("#fff", 0.5) }}
            >
              Maybe Later
            </Button>
          </Paper>
        </Box>
      )}

      {/* Toast */}
      <Fade in={!!toast}>
        <Box
          sx={{
            position: "absolute",
            bottom: 100,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: alpha("#333", 0.92),
            color: "#fff",
            px: 3,
            py: 1.25,
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 500,
            whiteSpace: "nowrap",
            zIndex: 50,
            pointerEvents: "none",
            backdropFilter: "blur(8px)",
          }}
        >
          {toast}
        </Box>
      </Fade>
    </Box>
  );
}