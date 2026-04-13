import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const TIKTOK_RED = "#FE2C55";

export default function PhoneEmailEntryScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [mode, setMode] = useState(0); // 0 = Phone, 1 = Email/Username
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCountry] = useState({ name: "United States", code: "+1", flag: "🇺🇸" });

  const value = mode === 0 ? phone : email;
  const isValid = value.trim().length >= 3;

  const handleContinue = () => {
    if (!isValid) return;
    setError("");

    if (mode === 0) {
      // Phone → OTP screen
      navigate("HomeScreen");
    } else {
      // Email → Password screen
      navigate("HomeScreen");
    }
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
          {mode === 0 ? "Enter phone number" : "Enter email or username"}
        </Typography>
      </Box>

      {/* Content */}
      <Box sx={{ px: 3, pt: 2, flex: 1 }}>
        {/* Mode Tabs */}
        <Tabs
          value={mode}
          onChange={(_, v) => {
            setMode(v);
            setError("");
          }}
          sx={{
            mb: 3,
            "& .MuiTabs-indicator": {
              backgroundColor: TIKTOK_RED,
              height: 2,
            },
            "& .MuiTab-root": {
              color: "rgba(255,255,255,0.5)",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              fontSize: 15,
              textTransform: "none",
              minHeight: 44,
            },
            "& .Mui-selected": {
              color: "#fff !important",
            },
          }}
        >
          <Tab label="Phone" />
          <Tab label="Email / Username" />
        </Tabs>

        {/* Country Selector (Phone mode only) */}
        {mode === 0 && (
          <Box
            onClick={() => navigate("HomeScreen")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              background: "rgba(255,255,255,0.08)",
              borderRadius: "8px 8px 0 0",
              px: 2,
              py: 1.5,
              cursor: "pointer",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              mb: 0,
              minHeight: 52,
            }}
          >
            <Typography sx={{ fontSize: 20 }}>{selectedCountry.flag}</Typography>
            <Typography
              sx={{
                color: "#fff",
                fontSize: 15,
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                flex: 1,
              }}
            >
              {selectedCountry.name} {selectedCountry.code}
            </Typography>
            <KeyboardArrowDownIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20 }} />
          </Box>
        )}

        {/* Input Field */}
        <TextField
          fullWidth
          variant="filled"
          placeholder={mode === 0 ? "Phone number" : "Email or username"}
          value={mode === 0 ? phone : email}
          onChange={(e) => {
            if (mode === 0) setPhone(e.target.value);
            else setEmail(e.target.value);
            setError("");
          }}
          type={mode === 0 ? "tel" : "text"}
          error={!!error}
          helperText={error}
          InputProps={{
            disableUnderline: false,
            style: { color: "#fff", fontSize: 16, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
          }}
          sx={{
            "& .MuiFilledInput-root": {
              background: "rgba(255,255,255,0.08)",
              borderRadius: mode === 0 ? "0 0 8px 8px" : "8px",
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
            },
            "& .MuiFormHelperText-root": {
              color: "#f44336",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              mt: 0.5,
            },
          }}
        />

        {/* Continue Button */}
        <Button
          fullWidth
          variant="contained"
          disabled={!isValid || loading}
          onClick={handleContinue}
          sx={{
            mt: 3,
            height: 52,
            borderRadius: "8px",
            background: isValid ? TIKTOK_RED : "rgba(255,255,255,0.1)",
            color: isValid ? "#fff" : "rgba(255,255,255,0.3)",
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
          {loading ? <CircularProgress size={22} sx={{ color: "#fff" }} /> : "Continue"}
        </Button>

        {/* Legal */}
        <Typography
          sx={{
            color: "rgba(255,255,255,0.35)",
            fontSize: 12,
            textAlign: "center",
            mt: 2.5,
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