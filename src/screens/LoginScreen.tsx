import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

export default function LoginScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => navigate("HomeScreen"), 800);
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        px: 3,
        py: 4,
      }}
    >
      <Box />
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1.5 }}>
        <Box sx={{ fontSize: 48 }}>🎵</Box>
        <Typography variant="h5" sx={{ color: "white", fontWeight: 800, letterSpacing: -0.5 }}>
          TikTok
        </Typography>
        <Typography variant="body1" sx={{ color: alpha("#fff", 0.7), textAlign: "center", mt: 1 }}>
          Create, watch, and share videos that matter
        </Typography>
      </Box>

      <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<PersonIcon />}
          onClick={handleLogin}
          disabled={loading}
          sx={{
            bgcolor: "#fe2c55",
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 700,
            fontSize: "0.95rem",
            textTransform: "none",
            "&:hover": { bgcolor: "#e0254a" },
          }}
        >
          {loading ? "Signing in..." : "Use phone / email / username"}
        </Button>

        <Button
          fullWidth
          variant="outlined"
          onClick={handleLogin}
          sx={{
            borderColor: alpha("#fff", 0.3),
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            fontSize: "0.95rem",
            textTransform: "none",
          }}
        >
          Continue with Google
        </Button>

        <Button
          fullWidth
          variant="outlined"
          startIcon={<PhoneIcon />}
          onClick={handleLogin}
          sx={{
            borderColor: alpha("#fff", 0.3),
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            fontSize: "0.95rem",
            textTransform: "none",
          }}
        >
          Continue with Apple
        </Button>

        <Button
          fullWidth
          variant="outlined"
          startIcon={<EmailIcon />}
          onClick={handleLogin}
          sx={{
            borderColor: alpha("#fff", 0.3),
            color: "white",
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            fontSize: "0.95rem",
            textTransform: "none",
          }}
        >
          Continue with Facebook
        </Button>

        <Divider sx={{ borderColor: alpha("#fff", 0.15), my: 1 }} />

        <Typography
          variant="body2"
          sx={{ color: alpha("#fff", 0.5), textAlign: "center", cursor: "pointer" }}
          onClick={handleLogin}
        >
          Don't have an account?{" "}
          <Typography component="span" variant="body2" sx={{ color: "#fe2c55", fontWeight: 700 }}>
            Sign up
          </Typography>
        </Typography>

        <Typography variant="caption" sx={{ color: alpha("#fff", 0.4), textAlign: "center", lineHeight: 1.5 }}>
          By continuing, you agree to our Terms of Service and acknowledge that you have read our Privacy Policy.
        </Typography>
      </Box>
    </Box>
  );
}