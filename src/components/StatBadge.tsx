import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface StatBadgeProps {
  icon?: React.ReactNode;
  value: string | number;
  label?: string;
}

export const StatBadge: React.FC<StatBadgeProps> = ({ icon, value, label }) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      {icon}
      <Typography variant="body2" sx={{ color: "white", fontWeight: 600 }}>
        {value}
      </Typography>
      {label && (
        <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.6)" }}>
          {label}
        </Typography>
      )}
    </Box>
  );
};