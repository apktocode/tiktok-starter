import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

interface MusicTickerProps {
  musicName: string;
  onClick?: () => void;
}

export const MusicTicker: React.FC<MusicTickerProps> = ({ musicName, onClick }) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.5,
        cursor: "pointer",
        maxWidth: 220,
        overflow: "hidden",
      }}
    >
      <MusicNoteIcon sx={{ color: "white", fontSize: 14, flexShrink: 0 }} />
      <Typography
        variant="caption"
        sx={{
          color: "white",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          fontSize: "0.75rem",
        }}
      >
        {musicName}
      </Typography>
    </Box>
  );
};