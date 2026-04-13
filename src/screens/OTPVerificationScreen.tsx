import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const TIKTOK_RED = "#FE2C55";
const CODE_LENGTH = 6;

export default function OTPVerificationScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(58);
  const [canResend, setCanResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [toast, setToast] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const phoneNumber = "+1 (212) 555-0198";
  const filledCount = code.filter((d) => d !== "").length;
  const isComplete = filledCount === CODE_LENGTH;

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 2500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === "Backspace") {
      const newCode = [...code];
      if (newCode[idx] !== "") {
        newCode[idx] = "";
        setCode(newCode);
        setError("");
      } else if (idx > 0) {
        newCode[idx - 1] = "";
        setCode(newCode);
        setActiveIndex(idx - 1);
        inputRefs.current[idx - 1]?.focus();
      }
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const val = e.target.value.replace(/\D/g, "");
    if (!val) return;

    const digit = val[val.length - 1];
    const newCode = [...code];
    newCode[idx] = digit;
    setCode(newCode);
    setError("");

    if (idx < CODE_LENGTH - 1) {
      setActiveIndex(idx + 1);
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleConfirm = () => {
    if (!isComplete) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const codeStr = code.join("");
      if (codeStr === "000000") {
        setError("Incorrect code. Please try again.");
        setCode(Array(CODE_LENGTH).fill(""));
        setActiveIndex(0);
        inputRefs.current[0]?.focus();
      } else {
        navigate("HomeScreen");
      }
    }, 1200);
  };

  const handleResend = () => {
    if (!canResend) return;
    setResendLoading(true);
    setTimeout(() => {
      setResendLoading(false);
      setCanResend(false);
      setCountdown(58);
      setCode(Array(CODE_LENGTH).fill(""));
      setActiveIndex(0);
      setError("");
      setToast("Code sent");
      inputRefs.current[0]?.focus();
    }, 800);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100dvh",
        background: "#121212",
        display: "flex",
        flexDirection: "column",
        position: "relative",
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
          Enter verification code
        </Typography>
      </Box>

      {/* Content */}
      <Box sx={{ px: 3, pt: 3, flex: 1 }}>
        {/* Instruction */}
        <Typography
          sx={{
            color: "rgba(255,255,255,0.6)",
            fontSize: 14,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            lineHeight: 1.6,
            mb: 4,
          }}
        >
          We sent a 6-digit code to{" "}
          <Box component="span" sx={{ color: "#fff", fontWeight: 600 }}>
            {phoneNumber}
          </Box>
          . The code expires in 10 minutes.
        </Typography>

        {/* Code Input Boxes */}
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            justifyContent: "center",
            mb: 1,
          }}
        >
          {Array(CODE_LENGTH)
            .fill(null)
            .map((_, idx) => (
              <Box
                key={idx}
                sx={{
                  width: 46,
                  height: 56,
                  borderRadius: "10px",
                  border: `2px solid ${
                    error
                      ? "#f44336"
                      : activeIndex === idx && !isComplete
                      ? TIKTOK_RED
                      : code[idx]
                      ? "rgba(255,255,255,0.4)"
                      : "rgba(255,255,255,0.15)"
                  }`,
                  background:
                    activeIndex === idx && !isComplete
                      ? "rgba(254,44,85,0.06)"
                      : "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  transition: "border-color 0.15s",
                }}
              >
                <input
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  value={code[idx]}
                  onChange={(e) => handleInput(e, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onFocus={() => setActiveIndex(idx)}
                  inputMode="numeric"
                  maxLength={2}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    opacity: 0,
                    cursor: "text",
                    fontSize: 20,
                  }}
                />
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: 24,
                    fontWeight: 700,
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    lineHeight: 1,
                  }}
                >
                  {code[idx] || (
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.2)",
                      }}
                    />
                  )}
                </Typography>
              </Box>
            ))}
        </Box>

        {/* Error */}
        {error && (
          <Typography
            sx={{
              color: "#f44336",
              fontSize: 13,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              textAlign: "center",
              mt: 1,
              mb: 0.5,
            }}
          >
            {error}
          </Typography>
        )}

        {/* Resend */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 2.5,
            mb: 3,
            minHeight: 44,
            alignItems: "center",
          }}
        >
          {canResend ? (
            <Button
              onClick={handleResend}
              disabled={resendLoading}
              sx={{
                color: TIKTOK_RED,
                textTransform: "none",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontWeight: 600,
                fontSize: 14,
                minHeight: 44,
                px: 2,
              }}
            >
              {resendLoading ? (
                <CircularProgress size={16} sx={{ color: TIKTOK_RED }} />
              ) : (
                "Resend code"
              )}
            </Button>
          ) : (
            <Typography
              sx={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 14,
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              }}
            >
              Resend code in{" "}
              <Box component="span" sx={{ color: "rgba(255,255,255,0.7)" }}>
                0:{countdown.toString().padStart(2, "0")}
              </Box>
            </Typography>
          )}
        </Box>

        {/* Confirm Button */}
        <Button
          fullWidth
          variant="contained"
          disabled={!isComplete || loading}
          onClick={handleConfirm}
          sx={{
            height: 52,
            borderRadius: "8px",
            background: isComplete ? TIKTOK_RED : "rgba(255,255,255,0.1)",
            color: isComplete ? "#fff" : "rgba(255,255,255,0.3)",
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            fontWeight: 700,
            fontSize: 16,
            boxShadow: "none",
            "&:hover": {
              background: isComplete ? "#e6264d" : "rgba(255,255,255,0.1)",
              boxShadow: "none",
            },
            "&.Mui-disabled": {
              background: "rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.3)",
            },
          }}
        >
          {loading ? <CircularProgress size={22} sx={{ color: "#fff" }} /> : "Confirm"}
        </Button>

        {/* Help Text */}
        <Typography
          sx={{
            color: "rgba(255,255,255,0.3)",
            fontSize: 12,
            textAlign: "center",
            mt: 3,
            lineHeight: 1.6,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          {"Didn't receive the code? Check your spam folder or"}{" "}
          <Box
            component="span"
            onClick={() => navigate("InAppWebScreen")}
            sx={{ color: "rgba(255,255,255,0.6)", textDecoration: "underline", cursor: "pointer" }}
          >
            get help
          </Box>
          .
        </Typography>
      </Box>

      {/* Toast */}
      {toast && (
        <Box
          sx={{
            position: "fixed",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(40,40,40,0.95)",
            borderRadius: "24px",
            px: 3,
            py: 1.25,
            boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
            zIndex: 9999,
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontSize: 14,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            {toast}
          </Typography>
        </Box>
      )}
    </Box>
  );
}