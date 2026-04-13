import React from "react";
import Avatar from "@mui/material/Avatar";

interface UserAvatarProps {
  seed?: number | string;
  size?: number;
  onClick?: () => void;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ seed = 1, size = 40, onClick }) => {
  return (
    <Avatar
      src={`https://picsum.photos/seed/avatar${seed}/100/100`}
      onClick={onClick}
      sx={{
        width: size,
        height: size,
        cursor: onClick ? "pointer" : "default",
        border: "2px solid white",
      }}
    />
  );
};