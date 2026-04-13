import { useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Switch from "@mui/material/Switch";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SettingsIcon from "@mui/icons-material/Settings";
import VerifiedIcon from "@mui/icons-material/Verified";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CommentIcon from "@mui/icons-material/Comment";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import NotificationsOffIcon from "@mui/icons-material/NotificationsOff";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import { alpha } from "@mui/material/styles";

type NotifCategory = "Likes" | "Comments" | "Mentions" | "New Followers";

interface NotifItem {
  id: string;
  avatarUrl: string;
  username: string;
  verified: boolean;
  action: string;
  thumbnailUrl?: string;
  timestamp: string;
  unread: boolean;
  isFollowing?: boolean;
  targetScreen: "VideoPlayerScreen" | "ProfileScreen";
}

const LIKES_DATA: NotifItem[] = [
  {
    id: "l1",
    avatarUrl: "https://picsum.photos/seed/dancequeen/80/80",
    username: "@dancequeen99",
    verified: false,
    action: "liked your video",
    thumbnailUrl: "https://picsum.photos/seed/dance1/80/80",
    timestamp: "5m",
    unread: true,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "l2",
    avatarUrl: "https://picsum.photos/seed/techbro/80/80",
    username: "@techbro.mike",
    verified: true,
    action: "liked your video",
    thumbnailUrl: "https://picsum.photos/seed/cook1/80/80",
    timestamp: "1h",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "l3",
    avatarUrl: "https://picsum.photos/seed/sunflower/80/80",
    username: "@sunflower_vibes",
    verified: false,
    action: "liked your video",
    thumbnailUrl: "https://picsum.photos/seed/travel1/80/80",
    timestamp: "3h",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "l4",
    avatarUrl: "https://picsum.photos/seed/neoncat/80/80",
    username: "@neoncat_official",
    verified: true,
    action: "liked your video",
    thumbnailUrl: "https://picsum.photos/seed/music1/80/80",
    timestamp: "6h",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "l5",
    avatarUrl: "https://picsum.photos/seed/rocketboy/80/80",
    username: "@rocketboy",
    verified: false,
    action: "liked your video",
    thumbnailUrl: "https://picsum.photos/seed/sports1/80/80",
    timestamp: "1d",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "l6",
    avatarUrl: "https://picsum.photos/seed/aurorasky/80/80",
    username: "@aurora.sky",
    verified: false,
    action: "liked your video",
    thumbnailUrl: "https://picsum.photos/seed/art1/80/80",
    timestamp: "2d",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
];

const COMMENTS_DATA: NotifItem[] = [
  {
    id: "c1",
    avatarUrl: "https://picsum.photos/seed/coffeelover/80/80",
    username: "@coffeelover22",
    verified: false,
    action: 'commented: "This is so aesthetic 😍"',
    thumbnailUrl: "https://picsum.photos/seed/cafe1/80/80",
    timestamp: "20m",
    unread: true,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "c2",
    avatarUrl: "https://picsum.photos/seed/jessicabf/80/80",
    username: "@bestfriend_jess",
    verified: false,
    action: 'replied to your comment: "haha same!!"',
    thumbnailUrl: "https://picsum.photos/seed/comedy1/80/80",
    timestamp: "2h",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "c3",
    avatarUrl: "https://picsum.photos/seed/nomadpeter/80/80",
    username: "@nomad.peter",
    verified: true,
    action: 'commented: "Where is this place? I need to visit ASAP!"',
    thumbnailUrl: "https://picsum.photos/seed/beach1/80/80",
    timestamp: "5h",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "c4",
    avatarUrl: "https://picsum.photos/seed/groovydan/80/80",
    username: "@groovy_dan",
    verified: false,
    action: 'commented: "Tutorial please!! 🙏"',
    thumbnailUrl: "https://picsum.photos/seed/dance2/80/80",
    timestamp: "1d",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
];

const MENTIONS_DATA: NotifItem[] = [
  {
    id: "m1",
    avatarUrl: "https://picsum.photos/seed/trendreport/80/80",
    username: "@trendreport",
    verified: true,
    action: "mentioned you in a comment: check this out!",
    thumbnailUrl: "https://picsum.photos/seed/trending1/80/80",
    timestamp: "45m",
    unread: true,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "m2",
    avatarUrl: "https://picsum.photos/seed/viralhub/80/80",
    username: "@viralhub",
    verified: true,
    action: "mentioned you in their video caption",
    thumbnailUrl: "https://picsum.photos/seed/viral1/80/80",
    timestamp: "3h",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
  {
    id: "m3",
    avatarUrl: "https://picsum.photos/seed/stylequeen/80/80",
    username: "@style_queen",
    verified: false,
    action: "mentioned you in a comment: this reminds me of your style!",
    thumbnailUrl: "https://picsum.photos/seed/fashion1/80/80",
    timestamp: "1d",
    unread: false,
    targetScreen: "VideoPlayerScreen",
  },
];

const FOLLOWERS_DATA: NotifItem[] = [
  {
    id: "f1",
    avatarUrl: "https://picsum.photos/seed/skatephoenix/80/80",
    username: "@skater_phoenix",
    verified: false,
    action: "started following you",
    timestamp: "10m",
    unread: true,
    isFollowing: false,
    targetScreen: "ProfileScreen",
  },
  {
    id: "f2",
    avatarUrl: "https://picsum.photos/seed/bookwormellie/80/80",
    username: "@bookworm.ellie",
    verified: false,
    action: "started following you",
    timestamp: "1d",
    unread: false,
    isFollowing: true,
    targetScreen: "ProfileScreen",
  },
  {
    id: "f3",
    avatarUrl: "https://picsum.photos/seed/chefmarco/80/80",
    username: "@chef.marco",
    verified: true,
    action: "started following you",
    timestamp: "2d",
    unread: false,
    isFollowing: false,
    targetScreen: "ProfileScreen",
  },
  {
    id: "f4",
    avatarUrl: "https://picsum.photos/seed/lunarpix/80/80",
    username: "@lunar_pix",
    verified: false,
    action: "started following you",
    timestamp: "3d",
    unread: false,
    isFollowing: true,
    targetScreen: "ProfileScreen",
  },
];

const CATEGORY_DATA: Record<NotifCategory, NotifItem[]> = {
  Likes: LIKES_DATA,
  Comments: COMMENTS_DATA,
  Mentions: MENTIONS_DATA,
  "New Followers": FOLLOWERS_DATA,
};

const CATEGORY_ICONS: Record<NotifCategory, React.ReactNode> = {
  Likes: <FavoriteIcon sx={{ fontSize: 18, color: "#fe2c55" }} />,
  Comments: <CommentIcon sx={{ fontSize: 18, color: "#25f4ee" }} />,
  Mentions: <AlternateEmailIcon sx={{ fontSize: 18, color: "#ffb800" }} />,
  "New Followers": <PersonAddIcon sx={{ fontSize: 18, color: "#69c9d0" }} />,
};

export default function NotificationDetailScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<NotifCategory>("Likes");
  const [notifData, setNotifData] = useState<Record<NotifCategory, NotifItem[]>>(CATEGORY_DATA);
  const [readItems, setReadItems] = useState<Set<string>>(new Set());
  const [followingState, setFollowingState] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(true);
  const [hasError, setHasError] = useState(false);

  const categories: NotifCategory[] = ["Likes", "Comments", "Mentions", "New Followers"];

  const currentData = notifData[activeCategory];

  const markRead = useCallback((id: string) => {
    setReadItems((prev) => new Set([...prev, id]));
  }, []);

  const handleNotifTap = (item: NotifItem) => {
    markRead(item.id);
    navigate(item.targetScreen);
  };

  const handleAvatarTap = (item: NotifItem) => {
    markRead(item.id);
    navigate("ProfileScreen");
  };

  const handleFollow = (id: string) => {
    setFollowingState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isFollowing = (item: NotifItem) => {
    if (followingState[item.id] !== undefined) return followingState[item.id];
    return item.isFollowing ?? false;
  };

  const isUnread = (item: NotifItem) => {
    if (readItems.has(item.id)) return false;
    return item.unread;
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setHasError(false);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const handleLoadMore = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1200);
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#121212",
        display: "flex",
        flexDirection: "column",
        color: "#fff",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: "env(safe-area-inset-top, 12px)",
          height: 56,
          bgcolor: "#1a1a1a",
          borderBottom: "1px solid",
          borderColor: alpha("#fff", 0.08),
          flexShrink: 0,
        }}
      >
        <IconButton
          onClick={() => navigate("HomeScreen")}
          sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flex: 1, display: "flex", alignItems: "center", gap: 1, pl: 0.5 }}>
          {CATEGORY_ICONS[activeCategory]}
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 17 }}>
            {activeCategory}
          </Typography>
        </Box>
        {activeCategory === "Likes" && (
          <IconButton
            onClick={() => setSettingsOpen(true)}
            sx={{ color: alpha("#fff", 0.7), minWidth: 44, minHeight: 44 }}
          >
            <SettingsIcon />
          </IconButton>
        )}
      </Box>

      {/* Category Tabs */}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          px: 2,
          py: 1.5,
          bgcolor: "#1a1a1a",
          overflowX: "auto",
          flexShrink: 0,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {categories.map((cat) => {
          const unreadCount = CATEGORY_DATA[cat].filter((n) => n.unread && !readItems.has(n.id)).length;
          return (
            <Chip
              key={cat}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <span>{cat}</span>
                  {unreadCount > 0 && (
                    <Box
                      sx={{
                        bgcolor: "#fe2c55",
                        borderRadius: "50%",
                        width: 16,
                        height: 16,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 10,
                        fontWeight: 700,
                      }}
                    >
                      {unreadCount}
                    </Box>
                  )}
                </Box>
              }
              onClick={() => setActiveCategory(cat)}
              sx={{
                bgcolor: activeCategory === cat ? "#fe2c55" : alpha("#fff", 0.1),
                color: "#fff",
                fontWeight: activeCategory === cat ? 700 : 400,
                border: "none",
                flexShrink: 0,
                height: 36,
                "& .MuiChip-label": { px: 1.5 },
                "&:hover": { bgcolor: activeCategory === cat ? "#e0254c" : alpha("#fff", 0.15) },
              }}
            />
          );
        })}
      </Box>

      {/* Pull to refresh indicator */}
      {refreshing && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
          <CircularProgress size={24} sx={{ color: "#fe2c55" }} />
        </Box>
      )}

      {/* Unsubscribed banner */}
      {!subscribed && activeCategory === "Likes" && (
        <Box
          sx={{
            mx: 2,
            mt: 1.5,
            p: 2,
            bgcolor: alpha("#ffb800", 0.12),
            borderRadius: 2,
            border: "1px solid",
            borderColor: alpha("#ffb800", 0.3),
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <NotificationsOffIcon sx={{ color: "#ffb800", fontSize: 20 }} />
          <Typography sx={{ fontSize: 13, color: alpha("#fff", 0.8), flex: 1 }}>
            You are unsubscribed from these notifications.
          </Typography>
          <Button
            size="small"
            onClick={() => setSettingsOpen(true)}
            sx={{ color: "#ffb800", fontSize: 12, textTransform: "none", minWidth: "auto" }}
          >
            Manage
          </Button>
        </Box>
      )}

      {/* Error state */}
      {hasError ? (
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            px: 4,
          }}
        >
          <WifiOffIcon sx={{ fontSize: 60, color: alpha("#fff", 0.3) }} />
          <Typography sx={{ color: alpha("#fff", 0.6), textAlign: "center", fontSize: 15 }}>
            Connect to the internet and try again.
          </Typography>
          <Button
            variant="outlined"
            onClick={handleRefresh}
            sx={{
              color: "#fff",
              borderColor: alpha("#fff", 0.4),
              textTransform: "none",
              borderRadius: 20,
            }}
          >
            Retry
          </Button>
        </Box>
      ) : currentData.length === 0 ? (
        /* Empty state */
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            px: 4,
          }}
        >
          <Box sx={{ fontSize: 60 }}>🔔</Box>
          <Typography sx={{ fontWeight: 700, fontSize: 18 }}>No notifications yet</Typography>
          <Typography sx={{ color: alpha("#fff", 0.5), textAlign: "center", fontSize: 14 }}>
            When someone {activeCategory === "Likes" ? "likes your videos" : activeCategory === "Comments" ? "comments on your videos" : activeCategory === "Mentions" ? "mentions you" : "follows you"}, you will see it here.
          </Typography>
        </Box>
      ) : (
        /* Notification list */
        <Box sx={{ flex: 1, overflowY: "auto", pb: 2 }}>
          {currentData.map((item, index) => (
            <Box key={item.id}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 1.5,
                  gap: 1.5,
                  bgcolor: isUnread(item) ? alpha("#fe2c55", 0.07) : "transparent",
                  cursor: "pointer",
                  position: "relative",
                  "&:active": { bgcolor: alpha("#fff", 0.05) },
                  minHeight: 72,
                }}
                onClick={() => handleNotifTap(item)}
              >
                {/* Unread dot */}
                {isUnread(item) && (
                  <Box
                    sx={{
                      position: "absolute",
                      left: 6,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      bgcolor: "#fe2c55",
                    }}
                  />
                )}

                {/* Avatar */}
                <Avatar
                  src={item.avatarUrl}
                  sx={{
                    width: 48,
                    height: 48,
                    flexShrink: 0,
                    cursor: "pointer",
                    border: isUnread(item) ? "2px solid #fe2c55" : "2px solid transparent",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAvatarTap(item);
                  }}
                />

                {/* Content */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flexWrap: "wrap" }}>
                    <Typography
                      component="span"
                      sx={{ fontWeight: 700, fontSize: 14, color: "#fff" }}
                    >
                      {item.username}
                    </Typography>
                    {item.verified && (
                      <VerifiedIcon sx={{ fontSize: 14, color: "#25f4ee" }} />
                    )}
                  </Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: alpha("#fff", 0.7),
                      mt: 0.25,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {item.action}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: alpha("#fff", 0.4), mt: 0.25 }}>
                    {item.timestamp} ago
                  </Typography>
                </Box>

                {/* Right side: thumbnail or follow button */}
                {item.thumbnailUrl ? (
                  <Box
                    component="img"
                    src={item.thumbnailUrl}
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 1,
                      objectFit: "cover",
                      flexShrink: 0,
                      border: "1px solid",
                      borderColor: alpha("#fff", 0.1),
                    }}
                  />
                ) : activeCategory === "New Followers" ? (
                  <Button
                    size="small"
                    variant={isFollowing(item) ? "outlined" : "contained"}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFollow(item.id);
                    }}
                    sx={{
                      flexShrink: 0,
                      textTransform: "none",
                      borderRadius: 20,
                      fontWeight: 700,
                      fontSize: 13,
                      minWidth: 88,
                      height: 36,
                      bgcolor: isFollowing(item) ? "transparent" : "#fe2c55",
                      color: isFollowing(item) ? alpha("#fff", 0.8) : "#fff",
                      borderColor: isFollowing(item) ? alpha("#fff", 0.4) : "transparent",
                      "&:hover": {
                        bgcolor: isFollowing(item) ? alpha("#fff", 0.1) : "#e0254c",
                      },
                    }}
                  >
                    {isFollowing(item) ? "Following" : "Follow"}
                  </Button>
                ) : null}
              </Box>
              {index < currentData.length - 1 && (
                <Divider sx={{ borderColor: alpha("#fff", 0.06), ml: 9 }} />
              )}
            </Box>
          ))}

          {/* Load more button */}
          <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
            {loading ? (
              <CircularProgress size={24} sx={{ color: "#fe2c55" }} />
            ) : (
              <Button
                onClick={handleLoadMore}
                sx={{
                  color: alpha("#fff", 0.5),
                  textTransform: "none",
                  fontSize: 13,
                }}
              >
                Load more
              </Button>
            )}
          </Box>
        </Box>
      )}

      {/* Notification Subscription Settings Dialog */}
      <Dialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: "#1e1e1e",
            color: "#fff",
            borderRadius: 3,
            width: "90%",
            maxWidth: 400,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: 17, pb: 1 }}>
          TikTok Shop Notifications
        </DialogTitle>
        <DialogContent sx={{ pb: 1 }}>
          <Box
            sx={{
              p: 1.5,
              bgcolor: alpha(subscribed ? "#25f4ee" : "#ffb800", 0.1),
              borderRadius: 2,
              mb: 2,
              border: "1px solid",
              borderColor: alpha(subscribed ? "#25f4ee" : "#ffb800", 0.3),
            }}
          >
            <Typography sx={{ fontSize: 13, color: alpha("#fff", 0.85) }}>
              {subscribed
                ? "You are currently subscribed to these notifications."
                : "You have unsubscribed from these notifications."}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: 13, color: alpha("#fff", 0.6), mb: 2.5, lineHeight: 1.6 }}>
            {subscribed
              ? "You'll stop receiving updates about orders, promotions, and seller activity if you unsubscribe."
              : "Re-subscribe to receive updates about orders, promotions, and seller activity."}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              py: 1,
            }}
          >
            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
              {subscribed ? "Subscribed" : "Unsubscribed"}
            </Typography>
            <Switch
              checked={subscribed}
              onChange={(e) => setSubscribed(e.target.checked)}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": { color: "#25f4ee" },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#25f4ee" },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setSettingsOpen(false)}
            sx={{
              textTransform: "none",
              borderRadius: 20,
              color: alpha("#fff", 0.8),
              borderColor: alpha("#fff", 0.3),
              fontWeight: 600,
            }}
          >
            Close
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={() => {
              setSubscribed((prev) => !prev);
              setSettingsOpen(false);
            }}
            sx={{
              textTransform: "none",
              borderRadius: 20,
              bgcolor: subscribed ? "#fe2c55" : "#25f4ee",
              color: subscribed ? "#fff" : "#000",
              fontWeight: 700,
              "&:hover": { bgcolor: subscribed ? "#e0254c" : "#1dd4c8" },
            }}
          >
            {subscribed ? "Unsubscribe" : "Subscribe"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}