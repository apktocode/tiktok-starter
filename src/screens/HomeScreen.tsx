import React, { useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Fade from "@mui/material/Fade";
import { alpha } from "@mui/material/styles";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import AddBoxIcon from "@mui/icons-material/AddBox";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import PersonIcon from "@mui/icons-material/Person";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { ActionSidebar } from "../components/ActionSidebar";
import { MusicTicker } from "../components/MusicTicker";
import { TopBarNav } from "../components/TopBarNav";
import { BottomSheet } from "../components/BottomSheet";

const FEED_VIDEOS = [
  {
    id: "v1",
    creator: "@noodlequeen_official",
    caption: "Making ramen from scratch takes 18 hours but it's worth it 🍜 #ramen #cooking #foodie",
    likes: "847.2K",
    comments: "12.4K",
    music: "Lo-Fi Chill - Beats to Cook To",
    duration: 47,
    seed: 10,
    avatarSeed: "noodle",
    bookmarked: false,
    liked: false,
  },
  {
    id: "v2",
    creator: "@surfingdave",
    caption: "This wave was INSANE 🌊 #surf #ocean #waves",
    likes: "124.5K",
    comments: "3,287",
    music: "Ocean Sounds - Chill Beats",
    duration: 32,
    seed: 20,
    avatarSeed: "surfer",
    bookmarked: false,
    liked: false,
  },
  {
    id: "v3",
    creator: "@dancequeen_paris",
    caption: "New choreo drop! 💃 Tell me what you think #dance #choreography #viral",
    likes: "2.1M",
    comments: "45.8K",
    music: "As It Was - Harry Styles",
    duration: 60,
    seed: 30,
    avatarSeed: "dancer",
    bookmarked: false,
    liked: false,
  },
  {
    id: "v4",
    creator: "@chef_marco",
    caption: "5-minute pasta that actually tastes amazing 🍝 #pasta #quickrecipe #foodhack",
    likes: "532.9K",
    comments: "8.1K",
    music: "Italian Vibes - Cooking Playlist",
    duration: 55,
    seed: 40,
    avatarSeed: "chef",
    bookmarked: false,
    liked: false,
  },
  {
    id: "v5",
    creator: "@techwithtim",
    caption: "I built a working game in Python in 10 minutes ⚡ #python #coding #programming",
    likes: "32.1K",
    comments: "891",
    music: "Original Sound - @techwithtim",
    duration: 58,
    seed: 50,
    avatarSeed: "tech",
    bookmarked: false,
    liked: false,
  },
];

const FOLLOWING_VIDEOS = [
  {
    id: "f1",
    creator: "@techwithtim",
    caption: "I built a working game in Python in 10 minutes ⚡ #python #coding #programming",
    likes: "32.1K",
    comments: "891",
    music: "Original Sound - @techwithtim",
    duration: 58,
    seed: 50,
    avatarSeed: "techf",
    bookmarked: false,
    liked: false,
  },
  {
    id: "f2",
    creator: "@noodlequeen_official",
    caption: "Trying the ramen hack everyone is talking about 🍜 #ramen #foodtok",
    likes: "98.3K",
    comments: "2.1K",
    music: "Lo-Fi Chill - Beats to Cook To",
    duration: 43,
    seed: 60,
    avatarSeed: "noodlef",
    bookmarked: false,
    liked: false,
  },
];

const COMMENTS_DATA = [
  {
    id: "c1",
    user: "@beachbum_kelly",
    text: "I've watched this 47 times today 🔥",
    time: "18h",
    likes: "4.2K",
    replies: 89,
    avatarSeed: "kelly",
    pinned: false,
  },
  {
    id: "c2",
    user: "@creator",
    text: "Thank you all so much!! 🙏",
    time: "22h",
    likes: "12.1K",
    replies: 201,
    avatarSeed: "creator",
    pinned: true,
  },
  {
    id: "c3",
    user: "@wave_rider99",
    text: "This is the most satisfying thing I've ever seen 😭",
    time: "2d",
    likes: "1.8K",
    replies: 14,
    avatarSeed: "wave",
    pinned: false,
  },
  {
    id: "c4",
    user: "@foodlover_jen",
    text: "Can you share the full recipe? I need to try this ASAP! 🤤",
    time: "5h",
    likes: "982",
    replies: 7,
    avatarSeed: "jen",
    pinned: false,
  },
  {
    id: "c5",
    user: "@realcookingfan",
    text: "The way the broth looks... absolutely incredible. Professional level right here 👨‍🍳",
    time: "1d",
    likes: "3.4K",
    replies: 22,
    avatarSeed: "cooking",
    pinned: false,
  },
  {
    id: "c6",
    user: "@snack_attack_22",
    text: "Making this tonight no matter what 😤",
    time: "3h",
    likes: "445",
    replies: 3,
    avatarSeed: "snack",
    pinned: false,
  },
];

export default function HomeScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeTab, setActiveTab] = useState(1); // 0=Following, 1=ForYou
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [forYouVideos, setForYouVideos] = useState(FEED_VIDEOS);
  const [followingVideos, setFollowingVideos] = useState(FOLLOWING_VIDEOS);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [commentLikes, setCommentLikes] = useState<Record<string, boolean>>({});
  const [progress] = useState(62);
  const [captionExpanded, setCaptionExpanded] = useState(false);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  const currentFeed = activeTab === 1 ? forYouVideos : followingVideos;
  const currentVideo = currentFeed[currentVideoIndex] || currentFeed[0];

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  }, []);

  const toggleLike = useCallback(() => {
    if (activeTab === 1) {
      setForYouVideos((prev) =>
        prev.map((v, i) =>
          i === currentVideoIndex ? { ...v, liked: !v.liked } : v
        )
      );
    } else {
      setFollowingVideos((prev) =>
        prev.map((v, i) =>
          i === currentVideoIndex ? { ...v, liked: !v.liked } : v
        )
      );
    }
  }, [activeTab, currentVideoIndex]);

  const toggleBookmark = useCallback(() => {
    const isBookmarked = currentVideo?.bookmarked;
    if (activeTab === 1) {
      setForYouVideos((prev) =>
        prev.map((v, i) =>
          i === currentVideoIndex ? { ...v, bookmarked: !v.bookmarked } : v
        )
      );
    } else {
      setFollowingVideos((prev) =>
        prev.map((v, i) =>
          i === currentVideoIndex ? { ...v, bookmarked: !v.bookmarked } : v
        )
      );
    }
    showToast(isBookmarked ? "Removed from Favorites" : "Added to Favorites");
  }, [activeTab, currentVideoIndex, currentVideo, showToast]);

  const handleSwipeUp = useCallback(() => {
    const maxIndex = currentFeed.length - 1;
    if (currentVideoIndex < maxIndex) {
      setCurrentVideoIndex((i) => i + 1);
      setCaptionExpanded(false);
    }
  }, [currentVideoIndex, currentFeed.length]);

  const handleSwipeDown = useCallback(() => {
    if (currentVideoIndex > 0) {
      setCurrentVideoIndex((i) => i - 1);
      setCaptionExpanded(false);
    }
  }, [currentVideoIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY === null) return;
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 50) {
      if (dy > 0) handleSwipeUp();
      else handleSwipeDown();
    }
    setTouchStartY(null);
  };

  const pinnedComment = COMMENTS_DATA.find((c) => c.pinned);
  const otherComments = COMMENTS_DATA.filter((c) => !c.pinned);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: "#000",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Video Background */}
      <Box
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <Box
          component="img"
          src={`https://picsum.photos/seed/${currentVideo?.seed || 10}/450/900`}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.7) 100%)",
          }}
        />
      </Box>

      {/* Top Navigation */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          pt: 1,
        }}
      >
        <TopBarNav
          tabs={["Following", "For You"]}
          activeTab={activeTab}
          onTabChange={(i) => {
            setActiveTab(i);
            setCurrentVideoIndex(0);
            setCaptionExpanded(false);
          }}
          leftContent={
            <Typography
              variant="body2"
              sx={{
                color: "white",
                fontWeight: 700,
                bgcolor: "#fe2c55",
                px: 1,
                py: 0.25,
                borderRadius: 0.5,
                fontSize: "0.75rem",
                cursor: "pointer",
              }}
              onClick={() => navigate("LiveBroadcastScreen")}
            >
              LIVE
            </Typography>
          }
          rightContent={
            <IconButton onClick={() => navigate("SearchScreen")} sx={{ color: "white", p: 0.5 }}>
              <SearchOutlinedIcon sx={{ fontSize: 26 }} />
            </IconButton>
          }
        />
      </Box>

      {/* Right Action Sidebar */}
      <Box
        sx={{
          position: "absolute",
          right: 12,
          bottom: 120,
          zIndex: 10,
        }}
      >
        <ActionSidebar
          liked={currentVideo?.liked ?? false}
          likeCount={currentVideo?.likes ?? "0"}
          commentCount={currentVideo?.comments ?? "0"}
          bookmarked={currentVideo?.bookmarked ?? false}
          onLike={toggleLike}
          onComment={() => setShowComments(true)}
          onBookmark={toggleBookmark}
          onShare={() => navigate("ShareSheetScreen")}
          avatarSeed={currentVideo?.avatarSeed}
          onAvatarClick={() => navigate("ProfileScreen")}
        />
      </Box>

      {/* Bottom Video Info */}
      <Box
        sx={{
          position: "absolute",
          bottom: 80,
          left: 0,
          right: 80,
          px: 2,
          zIndex: 10,
        }}
      >
        <Typography
          variant="body1"
          sx={{
            color: "white",
            fontWeight: 700,
            mb: 0.5,
            cursor: "pointer",
            fontSize: "0.95rem",
          }}
          onClick={() => navigate("ProfileScreen")}
        >
          {currentVideo?.creator}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "white",
            mb: 0.75,
            fontSize: "0.85rem",
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: captionExpanded ? "unset" : 2,
            WebkitBoxOrient: "vertical",
            overflow: captionExpanded ? "visible" : "hidden",
          }}
        >
          {currentVideo?.caption}
          {!captionExpanded && (
            <Typography
              component="span"
              variant="body2"
              sx={{ color: alpha("#fff", 0.7), cursor: "pointer", ml: 0.5, fontSize: "0.85rem" }}
              onClick={() => setCaptionExpanded(true)}
            >
              ...more
            </Typography>
          )}
        </Typography>
        <MusicTicker
          musicName={`♪ ${currentVideo?.music}`}
          onClick={() => navigate("MusicDetailScreen")}
        />
      </Box>

      {/* Progress Bar */}
      <Box
        sx={{
          position: "absolute",
          bottom: 72,
          left: 0,
          right: 0,
          zIndex: 10,
          px: 0,
        }}
      >
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 2,
            bgcolor: alpha("#fff", 0.3),
            "& .MuiLinearProgress-bar": { bgcolor: "white" },
          }}
        />
      </Box>

      {/* Bottom Navigation */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 20,
        }}
      >
        <BottomNavigation
          value="home"
          sx={{
            bgcolor: alpha("#000", 0.8),
            backdropFilter: "blur(10px)",
            "& .MuiBottomNavigationAction-root": { color: alpha("#fff", 0.6), minWidth: 0 },
            "& .Mui-selected": { color: "white" },
            "& .MuiBottomNavigationAction-label": { fontSize: "0.65rem" },
          }}
        >
          <BottomNavigationAction
            label="Home"
            value="home"
            icon={<HomeIcon />}
            onClick={() => {}}
          />
          <BottomNavigationAction
            label="Discover"
            value="search"
            icon={<SearchIcon />}
            onClick={() => navigate("SearchScreen")}
          />
          <BottomNavigationAction
            label="Create"
            value="create"
            icon={
              <Box
                sx={{
                  bgcolor: "white",
                  borderRadius: 1.5,
                  px: 1.5,
                  py: 0.5,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <AddBoxIcon sx={{ color: "#000", fontSize: 22 }} />
              </Box>
            }
            onClick={() => navigate("VideoRecordPermissionScreen")}
          />
          <BottomNavigationAction
            label="Inbox"
            value="inbox"
            icon={<ChatBubbleOutlineIcon />}
            onClick={() => navigate("DirectMessagesScreen")}
          />
          <BottomNavigationAction
            label="Me"
            value="profile"
            icon={<PersonIcon />}
            onClick={() => navigate("ProfileScreen")}
          />
        </BottomNavigation>
      </Box>

      {/* Following Empty State */}
      {activeTab === 0 && followingVideos.length === 0 && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 15,
            bgcolor: "#000",
          }}
        >
          <Typography variant="h6" sx={{ color: "white", mb: 2, textAlign: "center" }}>
            No videos yet from people you follow
          </Typography>
          <Box
            onClick={() => navigate("SearchScreen")}
            sx={{
              bgcolor: "#fe2c55",
              color: "white",
              px: 4,
              py: 1.5,
              borderRadius: 2,
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "1rem",
            }}
          >
            Find friends
          </Box>
        </Box>
      )}

      {/* Toast */}
      <Fade in={!!toast}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: alpha("#000", 0.75),
            color: "white",
            px: 3,
            py: 1,
            borderRadius: 5,
            zIndex: 50,
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          <Typography variant="body2">{toast}</Typography>
        </Box>
      </Fade>

      {/* Comment Sheet */}
      <BottomSheet open={showComments} onClose={() => setShowComments(false)} height="75vh">
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              px: 2,
              py: 1,
              position: "relative",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <Typography variant="body1" sx={{ color: "white", fontWeight: 700 }}>
              12,450 comments
            </Typography>
            <IconButton
              onClick={() => setShowComments(false)}
              sx={{ color: "white", position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)" }}
            >
              ×
            </IconButton>
          </Box>

          {/* Comments List */}
          <Box sx={{ flex: 1, overflowY: "auto", px: 2, py: 1 }}>
            {/* Pinned */}
            {pinnedComment && (
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: "#fe2c55", fontSize: "0.7rem" }}>
                    📌 Creator pinned
                  </Typography>
                </Box>
                <CommentRow
                  comment={pinnedComment}
                  liked={!!commentLikes[pinnedComment.id]}
                  onLike={() => setCommentLikes((prev) => ({ ...prev, [pinnedComment.id]: !prev[pinnedComment.id] }))}
                  onProfileClick={() => {
                    setShowComments(false);
                    navigate("ProfileScreen");
                  }}
                />
              </Box>
            )}
            {otherComments.map((c) => (
              <CommentRow
                key={c.id}
                comment={c}
                liked={!!commentLikes[c.id]}
                onLike={() => setCommentLikes((prev) => ({ ...prev, [c.id]: !prev[c.id] }))}
                onProfileClick={() => {
                  setShowComments(false);
                  navigate("ProfileScreen");
                }}
              />
            ))}
          </Box>

          {/* Input Bar */}
          <Box
            sx={{
              px: 2,
              py: 1,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              gap: 1,
              bgcolor: "#1a1a1a",
            }}
          >
            <Box
              component="img"
              src="https://picsum.photos/seed/me/40/40"
              sx={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover" }}
            />
            <Box
              sx={{
                flex: 1,
                bgcolor: alpha("#fff", 0.1),
                borderRadius: 3,
                px: 2,
                py: 0.75,
              }}
            >
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add comment..."
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "white",
                  width: "100%",
                  fontSize: "0.875rem",
                }}
              />
            </Box>
            {commentText.length > 0 && (
              <Box
                onClick={() => {
                  setCommentText("");
                  showToast("Comment posted!");
                }}
                sx={{
                  color: "#fe2c55",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  minWidth: 44,
                  textAlign: "center",
                }}
              >
                Post
              </Box>
            )}
          </Box>
        </Box>
      </BottomSheet>
    </Box>
  );
}

interface CommentRowProps {
  comment: (typeof COMMENTS_DATA)[0];
  liked: boolean;
  onLike: () => void;
  onProfileClick: () => void;
}

function CommentRow({ comment, liked, onLike, onProfileClick }: CommentRowProps) {
  const [showReplies, setShowReplies] = useState(false);

  return (
    <Box sx={{ display: "flex", gap: 1.5, mb: 2 }}>
      <Box
        component="img"
        src={`https://picsum.photos/seed/${comment.avatarSeed}/60/60`}
        onClick={onProfileClick}
        sx={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover", cursor: "pointer", flexShrink: 0 }}
      />
      <Box sx={{ flex: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Typography
            variant="body2"
            sx={{ color: "white", fontWeight: 700, cursor: "pointer", fontSize: "0.82rem" }}
            onClick={onProfileClick}
          >
            {comment.user}
          </Typography>
          <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), fontSize: "0.72rem" }}>
            {comment.time}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: alpha("#fff", 0.9), fontSize: "0.85rem", lineHeight: 1.4 }}>
          {comment.text}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 0.5 }}>
          <Typography
            variant="caption"
            sx={{ color: alpha("#fff", 0.5), cursor: "pointer", fontSize: "0.75rem" }}
            onClick={() => setShowReplies(!showReplies)}
          >
            {showReplies ? "Hide replies" : `View ${comment.replies} replies`}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 36 }}
        onClick={onLike}
      >
        <Typography sx={{ color: liked ? "#fe2c55" : alpha("#fff", 0.5), fontSize: 16, cursor: "pointer" }}>
          ♥
        </Typography>
        <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), fontSize: "0.65rem" }}>
          {comment.likes}
        </Typography>
      </Box>
    </Box>
  );
}