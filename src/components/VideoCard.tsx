import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";

interface VideoCardProps {
  creator: string;
  caption: string;
  thumbnailSeed?: number;
  onClick?: () => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ creator, caption, thumbnailSeed = 1, onClick }) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        position: "relative",
        width: "100%",
        paddingBottom: "177%",
        borderRadius: 2,
        overflow: "hidden",
        cursor: "pointer",
        bgcolor: "#111",
      }}
    >
      <Box
        component="img"
        src={`https://picsum.photos/seed/${thumbnailSeed}/400/711`}
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          p: 1,
          background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
        }}
      >
        <Typography variant="caption" sx={{ color: "white", fontWeight: 700 }}>
          {creator}
        </Typography>
        <Typography variant="caption" sx={{ color: alpha("#fff", 0.85), display: "block" }} noWrap>
          {caption}
        </Typography>
      </Box>
    </Box>
  );
};