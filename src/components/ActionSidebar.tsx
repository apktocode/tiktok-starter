import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import ShareIcon from "@mui/icons-material/Share";

interface ActionSidebarProps {
  liked: boolean;
  likeCount: string;
  commentCount: string;
  bookmarked: boolean;
  onLike: () => void;
  onComment: () => void;
  onBookmark: () => void;
  onShare: () => void;
  avatarSeed?: number | string;
  onAvatarClick?: () => void;
}

export const ActionSidebar: React.FC<ActionSidebarProps> = ({
  liked,
  likeCount,
  commentCount,
  bookmarked,
  onLike,
  onComment,
  onBookmark,
  onShare,
  avatarSeed = 1,
  onAvatarClick,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
      }}
    >
      <Box sx={{ position: "relative", mb: 1 }}>
        <Box
          component="img"
          src={`https://picsum.photos/seed/avatar${avatarSeed}/80/80`}
          onClick={onAvatarClick}
          sx={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "2px solid white",
            cursor: "pointer",
            objectFit: "cover",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -8,
            left: "50%",
            transform: "translateX(-50%)",
            width: 20,
            height: 20,
            bgcolor: "#fe2c55",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: 14,
            fontWeight: 900,
            lineHeight: 1,
            cursor: "pointer",
          }}
          onClick={onAvatarClick}
        >
          +
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <IconButton onClick={onLike} sx={{ color: liked ? "#fe2c55" : "white", p: 0.5 }}>
          {liked ? <FavoriteIcon sx={{ fontSize: 32 }} /> : <FavoriteBorderIcon sx={{ fontSize: 32 }} />}
        </IconButton>
        <Typography variant="caption" sx={{ color: "white", fontSize: "0.7rem" }}>
          {likeCount}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <IconButton onClick={onComment} sx={{ color: "white", p: 0.5 }}>
          <ChatBubbleIcon sx={{ fontSize: 30 }} />
        </IconButton>
        <Typography variant="caption" sx={{ color: "white", fontSize: "0.7rem" }}>
          {commentCount}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <IconButton onClick={onBookmark} sx={{ color: bookmarked ? "#ffd700" : "white", p: 0.5 }}>
          {bookmarked ? <BookmarkIcon sx={{ fontSize: 30 }} /> : <BookmarkBorderIcon sx={{ fontSize: 30 }} />}
        </IconButton>
        <Typography variant="caption" sx={{ color: "white", fontSize: "0.7rem" }}>
          Save
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <IconButton onClick={onShare} sx={{ color: "white", p: 0.5 }}>
          <ShareIcon sx={{ fontSize: 28 }} />
        </IconButton>
        <Typography variant="caption" sx={{ color: "white", fontSize: "0.7rem" }}>
          Share
        </Typography>
      </Box>
    </Box>
  );
};