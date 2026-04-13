import React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  height?: string;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({ open, onClose, children, height = "70vh" }) => {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          bgcolor: "#1a1a1a",
          height,
          overflow: "hidden",
        },
      }}
    >
      <Box sx={{ width: 40, height: 4, bgcolor: "#555", borderRadius: 2, mx: "auto", mt: 1.5, mb: 1 }} />
      {children}
    </Drawer>
  );
};