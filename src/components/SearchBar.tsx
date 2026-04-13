import React from "react";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import { alpha } from "@mui/material/styles";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder = "Search", onSubmit }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        bgcolor: alpha("#fff", 0.1),
        borderRadius: 3,
        px: 1.5,
        py: 0.5,
        gap: 1,
      }}
    >
      <SearchIcon sx={{ color: alpha("#fff", 0.6), fontSize: 20 }} />
      <InputBase
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onKeyDown={(e) => e.key === "Enter" && onSubmit?.()}
        sx={{ color: "white", flex: 1, fontSize: "0.9rem" }}
      />
    </Box>
  );
};