import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const TIKTOK_RED = "#FE2C55";

export default function PasswordEntryScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const email = "alex.johnson@email.com";
  const isValid = password.length > 0;

  const handleLogin = () => {
    if (!isValid) return;
    setLoading(true);
    setError("");

    setTimeout(() => {
      setLoading(false);
      // Simulate wrong password for demo, then navigate on retry
      if (password === "wrong") {
        setError("Incorrect password. Please try again.");
        setPassword("");
      } else {
        navigate("HomeScreen");
      }
    }, 1200);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100dvh",
        background: "#121212",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 2,
          pb: 1,
          minHeight: 56,
        }}
      >
        <IconButton
          onClick={() => navigate("LoginScreen")}
          sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography
          sx={{
            color: "#fff",
            fontSize: 17,
            fontWeight: 700,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            flex: 1,
            textAlign: "center",
            mr: 5.5,
          }}
        >
          Log in
        </Typography>
      </Box>

      {/* Content */}
      <Box sx={{ px: 3, pt: 3, flex: 1 }}>
        {/* Email Display */}
        <Box
          sx={{
            background: "rgba(255,255,255,0.05)",
            borderRadius: "8px",
            px: 2,
            py: 1.5,
            mb: 3,
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 12,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              mb: 0.25,
            }}
          >
            Signing in as
          </Typography>
          <Typography
            sx={{
              color: "#fff",
              fontSize: 15,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 500,
            }}
          >
            {email}
          </Typography>
        </Box>

        {/* Password Field */}
        <TextField
          fullWidth
          variant="filled"
          placeholder="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          error={!!error}
          helperText={error}
          InputProps={{
            disableUnderline: false,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  sx={{ color: "rgba(255,255,255,0.5)", mr: -0.5 }}
                >
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            ),
            style: {
              color: "#fff",
              fontSize: 16,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              letterSpacing: "0.1em",
            },
          }}
          sx={{
            "& .MuiFilledInput-root": {
              background: "rgba(255,255,255,0.08)",
              borderRadius: "8px",
              "&:hover": { background: "rgba(255,255,255,0.1)" },
              "&.Mui-focused": { background: "rgba(255,255,255,0.1)" },
              "&:before": {
                borderBottom: `2px solid ${error ? "#f44336" : "rgba(255,255,255,0.2)"}`,
              },
              "&:after": {
                borderBottom: `2px solid ${TIKTOK_RED}`,
              },
            },
            "& .MuiInputBase-input::placeholder": {
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "normal",
            },
            "& .MuiFormHelperText-root": {
              color: "#f44336",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              mt: 0.5,
            },
          }}
        />

        {/* Forgot Password */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1.5 }}>
          <Typography
            onClick={() => navigate("HomeScreen")}
            sx={{
              color: TIKTOK_RED,
              fontSize: 14,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              cursor: "pointer",
              fontWeight: 500,
              py: 0.5,
              minHeight: 44,
              display: "flex",
              alignItems: "center",
            }}
          >
            Forgot password?
          </Typography>
        </Box>

        {/* Login Button */}
        <Button
          fullWidth
          variant="contained"
          disabled={!isValid || loading}
          onClick={handleLogin}
          sx={{
            mt: 1.5,
            height: 52,
            borderRadius: "8px",
            background: isValid && !loading ? TIKTOK_RED : "rgba(255,255,255,0.1)",
            color: isValid && !loading ? "#fff" : "rgba(255,255,255,0.3)",
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: 16,
            boxShadow: "none",
            "&:hover": {
              background: isValid ? "#e6264d" : "rgba(255,255,255,0.1)",
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              background: "rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.3)",
            },
          }}
        >
          {loading ? <CircularProgress size={22} sx={{ color: "#fff" }} /> : "Log in"}
        </Button>

        {/* Divider */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: 3,
            gap: 2,
          }}
        >
          <Box sx={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
          <Typography
            sx={{
              color: "rgba(255,255,255,0.3)",
              fontSize: 12,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          >
            or
          </Typography>
          <Box sx={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
        </Box>

        {/* Other login option */}
        <Button
          fullWidth
          variant="text"
          onClick={() => navigate("LoginScreen")}
          sx={{
            mt: 2,
            height: 48,
            color: "rgba(255,255,255,0.6)",
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontWeight: 500,
            fontSize: 14,
          }}
        >
          Log in with other methods
        </Button>

        {/* Legal */}
        <Typography
          sx={{
            color: "rgba(255,255,255,0.35)",
            fontSize: 12,
            textAlign: "center",
            mt: 2,
            lineHeight: 1.6,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          By continuing, you agree to our{" "}
          <Box
            component="span"
            onClick={() => navigate("InAppWebScreen")}
            sx={{ color: "rgba(255,255,255,0.6)", textDecoration: "underline", cursor: "pointer" }}
          >
            Terms of Service
          </Box>{" "}
          and{" "}
          <Box
            component="span"
            onClick={() => navigate("InAppWebScreen")}
            sx={{ color: "rgba(255,255,255,0.6)", textDecoration: "underline", cursor: "pointer" }}
          >
            Privacy Policy
          </Box>
          .
        </Typography>
      </Box>
    </Box>
  );
}