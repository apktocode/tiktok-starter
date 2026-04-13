import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";

const MOCK_PERMISSION_RESULT: "granted" | "denied" | "in_progress" | "no_internet" = "granted";

export default function VideoRecordPermissionScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (MOCK_PERMISSION_RESULT === "granted") {
        navigate("VideoRecordPermissionScreen");
      } else if (MOCK_PERMISSION_RESULT === "in_progress") {
        setToastMsg("Recording is currently in progress. Please try again later.");
        setToastOpen(true);
        setTimeout(() => navigate("HomeScreen"), 2200);
      } else if (MOCK_PERMISSION_RESULT === "no_internet") {
        setToastMsg("Connect to the internet and try again.");
        setToastOpen(true);
        setTimeout(() => navigate("HomeScreen"), 2200);
      } else {
        navigate("HomeScreen");
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        bgcolor: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <CircularProgress size={40} sx={{ color: "#fff" }} />
      <Typography sx={{ color: "#fff", mt: 2, fontSize: 14, opacity: 0.7 }}>
        Preparing camera...
      </Typography>

      {/* Demo buttons to simulate different states */}
      <Box sx={{ position: "absolute", bottom: 100, display: "flex", flexDirection: "column", gap: 1, px: 3, width: "100%" }}>
        <Typography sx={{ color: "#888", fontSize: 11, textAlign: "center", mb: 1 }}>
          Demo: Simulate permission result
        </Typography>
        <Box
          component="button"
          onClick={() => navigate("HomeScreen")}
          sx={{
            bgcolor: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "#fff",
            borderRadius: 2,
            py: 1.5,
            fontSize: 14,
            cursor: "pointer",
            minHeight: 44,
          }}
        >
          Simulate: Permission Denied → Go Home
        </Box>
        <Box
          component="button"
          onClick={() => {
            setToastMsg("Recording is currently in progress. Please try again later.");
            setToastOpen(true);
            setTimeout(() => navigate("HomeScreen"), 2200);
          }}
          sx={{
            bgcolor: "rgba(255,59,48,0.2)",
            border: "1px solid rgba(255,59,48,0.4)",
            color: "#fff",
            borderRadius: 2,
            py: 1.5,
            fontSize: 14,
            cursor: "pointer",
            minHeight: 44,
          }}
        >
          Simulate: Already Recording Error
        </Box>
        <Box
          component="button"
          onClick={() => {
            setToastMsg("Connect to the internet and try again.");
            setToastOpen(true);
            setTimeout(() => navigate("HomeScreen"), 2200);
          }}
          sx={{
            bgcolor: "rgba(255,59,48,0.2)",
            border: "1px solid rgba(255,59,48,0.4)",
            color: "#fff",
            borderRadius: 2,
            py: 1.5,
            fontSize: 14,
            cursor: "pointer",
            minHeight: 44,
          }}
        >
          Simulate: No Internet Error
        </Box>
        <Box
          component="button"
          onClick={() => navigate("EffectDetailScreen")}
          sx={{
            bgcolor: "rgba(255,79,230,0.2)",
            border: "1px solid rgba(255,79,230,0.4)",
            color: "#fff",
            borderRadius: 2,
            py: 1.5,
            fontSize: 14,
            cursor: "pointer",
            minHeight: 44,
          }}
        >
          Select Effect Before Recording
        </Box>
      </Box>

      <Snackbar
        open={toastOpen}
        autoHideDuration={2000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={toastMsg}
        sx={{
          "& .MuiSnackbarContent-root": {
            bgcolor: "rgba(30,30,30,0.95)",
            color: "#fff",
            borderRadius: "50px",
            fontSize: 13,
            px: 3,
            py: 1,
            minWidth: "auto",
            maxWidth: 320,
            textAlign: "center",
            justifyContent: "center",
          },
        }}
      />
    </Box>
  );
}