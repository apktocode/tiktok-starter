import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface TopBarNavProps {
  tabs: string[];
  activeTab: number;
  onTabChange: (index: number) => void;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
}

export const TopBarNav: React.FC<TopBarNavProps> = ({ tabs, activeTab, onTabChange, leftContent, rightContent }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        px: 2,
        py: 1,
      }}
    >
      {leftContent && (
        <Box sx={{ position: "absolute", left: 16 }}>{leftContent}</Box>
      )}
      <Box sx={{ display: "flex", gap: 3 }}>
        {tabs.map((tab, i) => (
          <Box key={tab} onClick={() => onTabChange(i)} sx={{ cursor: "pointer", pb: 0.5 }}>
            <Typography
              variant="body1"
              sx={{
                color: activeTab === i ? "white" : "rgba(255,255,255,0.6)",
                fontWeight: activeTab === i ? 700 : 400,
                fontSize: "1rem",
              }}
            >
              {tab}
            </Typography>
            {activeTab === i && (
              <Box sx={{ height: 2, bgcolor: "white", borderRadius: 1, mt: 0.25 }} />
            )}
          </Box>
        ))}
      </Box>
      {rightContent && (
        <Box sx={{ position: "absolute", right: 16 }}>{rightContent}</Box>
      )}
    </Box>
  );
};