import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Slider from "@mui/material/Slider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import CloseIcon from "@mui/icons-material/Close";
import FlipCameraIosIcon from "@mui/icons-material/FlipCameraIos";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import FlashOffIcon from "@mui/icons-material/FlashOff";
import TimerIcon from "@mui/icons-material/Timer";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import TuneIcon from "@mui/icons-material/Tune";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import FaceRetouchingNaturalIcon from "@mui/icons-material/FaceRetouchingNatural";

const FILTERS = ["Normal", "Black/White", "Arts", "Vintage", "Retrolux", "Saturated", "Chrome"];
const DURATIONS = ["15s", "60s", "3m", "10m"];
const SPEEDS = ["0.3x", "0.5x", "1x", "2x", "3x"];

export default function VideoRecordingScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [recording, setRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [clipCount, setClipCount] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState("15s");
  const [selectedSpeed, setSelectedSpeed] = useState("1x");
  const [selectedFilter, setSelectedFilter] = useState("Normal");
  const [flashOn, setFlashOn] = useState(false);
  const [frontCamera, setFrontCamera] = useState(false);
  const [showBeauty, setShowBeauty] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const [showDiscardDialog, setShowDiscardDialog] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [beautySmooth, setBeautySmooth] = useState(70);
  const [beautyReshape, setBeautyReshape] = useState(30);
  const [countdown, setCountdown] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (recording) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            setRecording(false);
            setClipCount((c) => c + 1);
            clearInterval(intervalRef.current!);
            return 100;
          }
          return p + 1.5;
        });
      }, 150);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [recording]);

  const handleRecord = () => {
    if (recording) {
      setRecording(false);
      setClipCount((c) => c + 1);
    } else {
      setRecording(true);
    }
  };

  const handleBack = () => {
    if (clipCount > 0 || progress > 0) {
      setShowDiscardDialog(true);
    } else {
      navigate("HomeScreen");
    }
  };

  const handleNext = () => {
    navigate("VideoRecordPermissionScreen");
  };

  const handleTimerSelect = (seconds: number) => {
    setShowTimer(false);
    setCountdown(seconds);
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(interval);
          setRecording(true);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  };

  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#000", position: "relative", overflow: "hidden" }}>
      {/* Camera preview background */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(https://picsum.photos/400/900?grayscale&blur=2)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: selectedFilter === "Black/White" ? "grayscale(1)" :
            selectedFilter === "Vintage" ? "sepia(0.6)" :
            selectedFilter === "Saturated" ? "saturate(2)" :
            selectedFilter === "Chrome" ? "contrast(1.3) brightness(1.1)" : "none",
        }}
      />

      {/* Dark overlay */}
      <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.25)" }} />

      {/* Progress bar */}
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, bgcolor: "rgba(255,255,255,0.2)", zIndex: 10 }}>
        <Box sx={{ height: "100%", width: `${progress}%`, bgcolor: "#fe2c55", transition: "width 0.15s linear" }} />
      </Box>

      {/* Top toolbar */}
      <Box sx={{ position: "absolute", top: 16, left: 0, right: 0, zIndex: 20, px: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <IconButton onClick={handleBack} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <CloseIcon />
        </IconButton>

        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton onClick={() => setShowBeauty(true)} sx={{ color: "#fff", minWidth: 44, minHeight: 44, flexDirection: "column" }}>
            <FaceRetouchingNaturalIcon sx={{ fontSize: 22 }} />
            <Typography sx={{ fontSize: 9, color: "#fff" }}>Beauty</Typography>
          </IconButton>
          <IconButton onClick={() => setShowFilters(true)} sx={{ color: "#fff", minWidth: 44, minHeight: 44, flexDirection: "column" }}>
            <TuneIcon sx={{ fontSize: 22 }} />
            <Typography sx={{ fontSize: 9, color: "#fff" }}>Filters</Typography>
          </IconButton>
          <IconButton onClick={() => setShowTimer(true)} sx={{ color: "#fff", minWidth: 44, minHeight: 44, flexDirection: "column" }}>
            <TimerIcon sx={{ fontSize: 22 }} />
            <Typography sx={{ fontSize: 9, color: "#fff" }}>Timer</Typography>
          </IconButton>
          <IconButton onClick={() => setFlashOn(!flashOn)} sx={{ color: "#fff", minWidth: 44, minHeight: 44, flexDirection: "column" }}>
            {flashOn ? <FlashOnIcon sx={{ fontSize: 22 }} /> : <FlashOffIcon sx={{ fontSize: 22 }} />}
            <Typography sx={{ fontSize: 9, color: "#fff" }}>Flash</Typography>
          </IconButton>
          <IconButton onClick={() => navigate("EffectDetailScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44, flexDirection: "column" }}>
            <AutoFixHighIcon sx={{ fontSize: 22 }} />
            <Typography sx={{ fontSize: 9, color: "#fff" }}>Effects</Typography>
          </IconButton>
        </Box>

        {(clipCount > 0 || progress > 0) && (
          <Box
            component="button"
            onClick={handleNext}
            sx={{
              bgcolor: "#fe2c55",
              border: "none",
              color: "#fff",
              borderRadius: "8px",
              px: 2,
              py: 1,
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              minHeight: 44,
            }}
          >
            Next
          </Box>
        )}
        {!(clipCount > 0 || progress > 0) && <Box sx={{ width: 44 }} />}
      </Box>

      {/* Countdown overlay */}
      {countdown > 0 && (
        <Box sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 30,
        }}>
          <Typography sx={{ fontSize: 120, fontWeight: 900, color: "#fff", textShadow: "0 0 40px rgba(0,0,0,0.5)" }}>
            {countdown}
          </Typography>
        </Box>
      )}

      {/* Clip counter */}
      {clipCount > 0 && (
        <Box sx={{
          position: "absolute",
          top: 70,
          left: "50%",
          transform: "translateX(-50%)",
          bgcolor: "rgba(0,0,0,0.5)",
          borderRadius: "20px",
          px: 2,
          py: 0.5,
          zIndex: 20,
        }}>
          <Typography sx={{ color: "#fff", fontSize: 12 }}>{clipCount} clip{clipCount > 1 ? "s" : ""} recorded</Typography>
        </Box>
      )}

      {/* Duration selector */}
      <Box sx={{
        position: "absolute",
        bottom: 220,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 1,
        zIndex: 20,
        bgcolor: "rgba(0,0,0,0.4)",
        borderRadius: "20px",
        p: 0.5,
      }}>
        {DURATIONS.map((d) => (
          <Box
            key={d}
            component="button"
            onClick={() => setSelectedDuration(d)}
            sx={{
              bgcolor: selectedDuration === d ? "#fff" : "transparent",
              border: "none",
              color: selectedDuration === d ? "#000" : "#fff",
              borderRadius: "16px",
              px: 1.5,
              py: 0.5,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              minHeight: 28,
            }}
          >
            {d}
          </Box>
        ))}
      </Box>

      {/* Speed selector */}
      <Box sx={{
        position: "absolute",
        bottom: 175,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 1,
        zIndex: 20,
      }}>
        {SPEEDS.map((s) => (
          <Box
            key={s}
            component="button"
            onClick={() => setSelectedSpeed(s)}
            sx={{
              bgcolor: selectedSpeed === s ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.4)",
              border: selectedSpeed === s ? "none" : "1px solid rgba(255,255,255,0.3)",
              color: selectedSpeed === s ? "#000" : "#fff",
              borderRadius: "16px",
              px: 1.2,
              py: 0.4,
              fontSize: 11,
              fontWeight: 600,
              cursor: "pointer",
              minHeight: 28,
            }}
          >
            {s}
          </Box>
        ))}
      </Box>

      {/* Bottom controls */}
      <Box sx={{
        position: "absolute",
        bottom: 40,
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        px: 4,
        zIndex: 20,
      }}>
        {/* Gallery */}
        <IconButton
          onClick={() => navigate("VideoRecordPermissionScreen")}
          sx={{
            color: "#fff",
            flexDirection: "column",
            minWidth: 56,
            minHeight: 56,
            bgcolor: "rgba(0,0,0,0.4)",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: 2,
            overflow: "hidden",
            p: 0,
          }}
        >
          <Box
            component="img"
            src="https://picsum.photos/56/56?random=10"
            sx={{ width: 56, height: 56, objectFit: "cover" }}
          />
        </IconButton>

        {/* Record button */}
        <Box
          component="button"
          onClick={handleRecord}
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            bgcolor: "transparent",
            border: "none",
            cursor: "pointer",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 0,
          }}
        >
          <Box sx={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: "4px solid #fff",
            animation: recording ? "pulse 1s ease-in-out infinite" : "none",
            "@keyframes pulse": {
              "0%": { transform: "scale(1)", opacity: 1 },
              "50%": { transform: "scale(1.08)", opacity: 0.7 },
              "100%": { transform: "scale(1)", opacity: 1 },
            },
          }} />
          <Box sx={{
            width: recording ? 32 : 60,
            height: recording ? 32 : 60,
            borderRadius: recording ? "6px" : "50%",
            bgcolor: "#fe2c55",
            transition: "all 0.2s ease",
          }} />
        </Box>

        {/* Flip + Drafts */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
          <IconButton
            onClick={() => setFrontCamera(!frontCamera)}
            sx={{ color: "#fff", minWidth: 44, minHeight: 44, bgcolor: "rgba(0,0,0,0.4)", borderRadius: "50%" }}
          >
            <FlipCameraIosIcon />
          </IconButton>
          <IconButton
            onClick={() => setToastOpen(true)}
            sx={{ color: "#fff", minWidth: 44, minHeight: 44, bgcolor: "rgba(0,0,0,0.4)", borderRadius: "50%" }}
          >
            <BookmarkIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Beauty panel */}
      {showBeauty && (
        <Box sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "rgba(18,18,18,0.97)",
          borderRadius: "16px 16px 0 0",
          p: 3,
          zIndex: 50,
        }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Beauty</Typography>
            <IconButton onClick={() => setShowBeauty(false)} sx={{ color: "#fff" }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography sx={{ color: "#ccc", fontSize: 13 }}>Smooth</Typography>
              <Typography sx={{ color: "#fff", fontSize: 13 }}>{beautySmooth}</Typography>
            </Box>
            <Slider value={beautySmooth} onChange={(_, v) => setBeautySmooth(v as number)} sx={{ color: "#fe2c55" }} />
          </Box>
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography sx={{ color: "#ccc", fontSize: 13 }}>Reshape</Typography>
              <Typography sx={{ color: "#fff", fontSize: 13 }}>{beautyReshape}</Typography>
            </Box>
            <Slider value={beautyReshape} onChange={(_, v) => setBeautyReshape(v as number)} sx={{ color: "#fe2c55" }} />
          </Box>
          <Button
            fullWidth
            variant="contained"
            onClick={() => setShowBeauty(false)}
            sx={{ mt: 2, bgcolor: "#fe2c55", borderRadius: "8px", minHeight: 48 }}
          >
            Apply
          </Button>
        </Box>
      )}

      {/* Filter tray */}
      {showFilters && (
        <Box sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "rgba(18,18,18,0.97)",
          borderRadius: "16px 16px 0 0",
          p: 3,
          zIndex: 50,
        }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Filters</Typography>
            <IconButton onClick={() => setShowFilters(false)} sx={{ color: "#fff" }}><CloseIcon /></IconButton>
          </Box>
          <Box sx={{ display: "flex", gap: 2, overflowX: "auto", pb: 1 }}>
            {FILTERS.map((f) => (
              <Box
                key={f}
                component="button"
                onClick={() => { setSelectedFilter(f); setShowFilters(false); }}
                sx={{
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.5,
                  bgcolor: "transparent",
                  border: "none",
                  cursor: "pointer",
                  p: 0,
                }}
              >
                <Box sx={{
                  width: 64,
                  height: 80,
                  borderRadius: "8px",
                  overflow: "hidden",
                  border: selectedFilter === f ? "2px solid #fe2c55" : "2px solid transparent",
                }}>
                  <Box
                    component="img"
                    src={`https://picsum.photos/64/80?random=${f.length}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter: f === "Black/White" ? "grayscale(1)" :
                        f === "Vintage" ? "sepia(0.6)" :
                        f === "Saturated" ? "saturate(2)" : "none",
                    }}
                  />
                </Box>
                <Typography sx={{ color: selectedFilter === f ? "#fe2c55" : "#ccc", fontSize: 10 }}>{f}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Timer selector */}
      {showTimer && (
        <Box sx={{
          position: "absolute",
          bottom: 120,
          left: "50%",
          transform: "translateX(-50%)",
          bgcolor: "rgba(30,30,30,0.95)",
          borderRadius: "12px",
          p: 2,
          zIndex: 50,
          display: "flex",
          gap: 2,
        }}>
          {[3, 10].map((s) => (
            <Box
              key={s}
              component="button"
              onClick={() => handleTimerSelect(s)}
              sx={{
                bgcolor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "#fff",
                borderRadius: "8px",
                px: 3,
                py: 1.5,
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                minWidth: 64,
                minHeight: 48,
              }}
            >
              {s}s
            </Box>
          ))}
        </Box>
      )}

      {/* Discard dialog */}
      <Dialog
        open={showDiscardDialog}
        PaperProps={{ sx: { bgcolor: "#1e1e1e", borderRadius: 3, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#fff", fontSize: 16, fontWeight: 700, textAlign: "center" }}>
          Discard recording?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "#aaa", fontSize: 14, textAlign: "center" }}>
            Your recorded clips will be lost if you go back.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "space-around", pb: 2 }}>
          <Button onClick={() => setShowDiscardDialog(false)} sx={{ color: "#fe2c55", fontWeight: 700 }}>
            Keep recording
          </Button>
          <Button onClick={() => navigate("HomeScreen")} sx={{ color: "#fff", fontWeight: 700 }}>
            Discard
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toastOpen}
        autoHideDuration={2000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message="Drafts coming soon"
        sx={{
          "& .MuiSnackbarContent-root": {
            bgcolor: "rgba(30,30,30,0.95)",
            color: "#fff",
            borderRadius: "50px",
            fontSize: 13,
            px: 3,
            justifyContent: "center",
          },
        }}
      />
    </Box>
  );
}