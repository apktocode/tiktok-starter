import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Slider from "@mui/material/Slider";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Tabs from "@mui/material/Tab";
import Tab from "@mui/material/Tab";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RotateRightIcon from "@mui/icons-material/RotateRight";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import TuneIcon from "@mui/icons-material/Tune";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import RecordVoiceOverIcon from "@mui/icons-material/RecordVoiceOver";
import CloseIcon from "@mui/icons-material/Close";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";

const BOTTOM_TOOLS = [
  { icon: <MusicNoteIcon />, label: "Sounds" },
  { icon: <TextFieldsIcon />, label: "Text" },
  { icon: <AutoAwesomeIcon />, label: "Stickers" },
  { icon: <TuneIcon />, label: "Filters" },
  { icon: <GraphicEqIcon />, label: "Adjust clip" },
  { icon: <RecordVoiceOverIcon />, label: "Voice effect" },
  { icon: <VolumeUpIcon />, label: "Volume" },
];

const TRENDING_TRACKS = [
  { id: 1, title: "As It Was", artist: "Harry Styles", duration: "2:37", cover: "https://picsum.photos/48/48?random=20" },
  { id: 2, title: "Flowers", artist: "Miley Cyrus", duration: "3:20", cover: "https://picsum.photos/48/48?random=21" },
  { id: 3, title: "Cruel Summer", artist: "Taylor Swift", duration: "2:58", cover: "https://picsum.photos/48/48?random=22" },
  { id: 4, title: "Unholy", artist: "Sam Smith", duration: "2:37", cover: "https://picsum.photos/48/48?random=23" },
  { id: 5, title: "Anti-Hero", artist: "Taylor Swift", duration: "3:20", cover: "https://picsum.photos/48/48?random=24" },
  { id: 6, title: "Escapism", artist: "RAYE", duration: "2:48", cover: "https://picsum.photos/48/48?random=25" },
];

const VIDEO_FRAMES = Array.from({ length: 12 }, (_, i) => `https://picsum.photos/60/80?random=${30 + i}`);

export default function VideoTrimEditScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [playing, setPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(0);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<typeof TRENDING_TRACKS[0] | null>(null);
  const [originalVol, setOriginalVol] = useState(20);
  const [addedVol, setAddedVol] = useState(80);
  const [textInput, setTextInput] = useState("");
  const [placedTexts, setPlacedTexts] = useState<string[]>(["summer vibes 🌞"]);
  const [soundTab, setSoundTab] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setPlayProgress((p) => {
          if (p >= 100) { setPlaying(false); return 0; }
          return p + 2;
        });
      }, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [playing]);

  const handleToolTap = (label: string) => {
    setActiveTool(activeTool === label ? null : label);
  };

  const handleTextConfirm = () => {
    if (textInput.trim()) {
      setPlacedTexts((p) => [...p, textInput.trim()]);
      setTextInput("");
    }
    setActiveTool(null);
  };

  return (
    <Box sx={{ width: "100%", height: "100dvh", bgcolor: "#000", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      {/* Top bar */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, pt: 3, pb: 1, zIndex: 20 }}>
        <IconButton onClick={() => navigate("VideoRecordPermissionScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Edit</Typography>
        <IconButton
          onClick={() => setRotation((r) => r + 90)}
          sx={{ color: "#fff", minWidth: 44, minHeight: 44, flexDirection: "column" }}
        >
          <RotateRightIcon />
          <Typography sx={{ fontSize: 9, color: "#fff" }}>Rotate</Typography>
        </IconButton>
      </Box>

      {/* Video preview */}
      <Box sx={{ position: "relative", mx: 2, borderRadius: 2, overflow: "hidden", flexShrink: 0, height: 240 }}>
        <Box
          component="img"
          src="https://picsum.photos/400/240?random=50"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `rotate(${rotation}deg)`,
            transition: "transform 0.3s ease",
          }}
        />
        {/* Play/pause overlay */}
        <Box
          component="button"
          onClick={() => setPlaying(!playing)}
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {!playing && (
            <Box sx={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              bgcolor: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <PlayArrowIcon sx={{ color: "#fff", fontSize: 32 }} />
            </Box>
          )}
        </Box>
        {/* Progress bar */}
        <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, bgcolor: "rgba(255,255,255,0.2)" }}>
          <Box sx={{ height: "100%", width: `${playProgress}%`, bgcolor: "#fe2c55", transition: "width 0.1s linear" }} />
        </Box>
        {/* Placed text overlays */}
        {placedTexts.map((t, i) => (
          <Box key={i} sx={{
            position: "absolute",
            top: `${30 + i * 20}%`,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: "rgba(0,0,0,0.4)",
            borderRadius: "4px",
            px: 1,
            py: 0.3,
          }}>
            <Typography sx={{ color: "#fff", fontSize: 14, fontWeight: 700, whiteSpace: "nowrap" }}>{t}</Typography>
          </Box>
        ))}
      </Box>

      {/* Timeline scrubber */}
      <Box sx={{ mx: 2, mt: 2, mb: 1 }}>
        <Box sx={{ display: "flex", gap: 0.5, mb: 1, overflowX: "auto" }}>
          {VIDEO_FRAMES.map((src, i) => (
            <Box key={i} sx={{
              flexShrink: 0,
              width: 40,
              height: 36,
              borderRadius: "4px",
              overflow: "hidden",
              opacity: (i / VIDEO_FRAMES.length * 100 < trimStart || i / VIDEO_FRAMES.length * 100 > trimEnd) ? 0.3 : 1,
            }}>
              <Box component="img" src={src} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </Box>
          ))}
        </Box>
        {/* Trim slider */}
        <Slider
          value={[trimStart, trimEnd]}
          onChange={(_, v) => { const vals = v as number[]; setTrimStart(vals[0]); setTrimEnd(vals[1]); }}
          sx={{
            color: "#fe2c55",
            "& .MuiSlider-thumb": { width: 16, height: 32, borderRadius: "4px" },
            "& .MuiSlider-rail": { opacity: 0.3 },
          }}
        />
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography sx={{ color: "#888", fontSize: 11 }}>
            {(trimStart / 10).toFixed(1)}s
          </Typography>
          <Typography sx={{ color: "#fe2c55", fontSize: 11, fontWeight: 700 }}>
            {((trimEnd - trimStart) / 10).toFixed(1)}s selected
          </Typography>
          <Typography sx={{ color: "#888", fontSize: 11 }}>
            {(trimEnd / 10).toFixed(1)}s
          </Typography>
        </Box>
      </Box>

      {/* Music track chip */}
      {selectedTrack && (
        <Box sx={{ mx: 2, mb: 1, display: "flex", alignItems: "center", gap: 1, bgcolor: "rgba(254,44,85,0.12)", borderRadius: "20px", px: 2, py: 0.75, border: "1px solid rgba(254,44,85,0.3)" }}>
          <MusicNoteIcon sx={{ color: "#fe2c55", fontSize: 16 }} />
          <Typography sx={{ color: "#fe2c55", fontSize: 12, flex: 1 }} noWrap>
            {selectedTrack.title} – {selectedTrack.artist}
          </Typography>
          <IconButton size="small" onClick={() => setSelectedTrack(null)} sx={{ color: "#fe2c55", p: 0.3 }}>
            <CloseIcon sx={{ fontSize: 14 }} />
          </IconButton>
        </Box>
      )}

      {/* Bottom tools */}
      <Box sx={{ mx: 2, mb: 1, display: "flex", gap: 2, overflowX: "auto", pb: 0.5 }}>
        {BOTTOM_TOOLS.map(({ icon, label }) => (
          <Box
            key={label}
            component="button"
            onClick={() => handleToolTap(label)}
            sx={{
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0.4,
              bgcolor: activeTool === label ? "rgba(254,44,85,0.15)" : "rgba(255,255,255,0.06)",
              border: activeTool === label ? "1px solid #fe2c55" : "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              px: 1.5,
              py: 1,
              cursor: "pointer",
              minWidth: 56,
              minHeight: 56,
              color: activeTool === label ? "#fe2c55" : "#fff",
            }}
          >
            <Box sx={{ fontSize: 22, display: "flex", color: "inherit" }}>{icon}</Box>
            <Typography sx={{ fontSize: 10, color: "inherit", whiteSpace: "nowrap" }}>{label}</Typography>
          </Box>
        ))}
      </Box>

      {/* Next button */}
      <Box sx={{ px: 2, pb: 3, mt: "auto" }}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => navigate("VideoRecordPermissionScreen")}
          sx={{
            bgcolor: "#fe2c55",
            borderRadius: "8px",
            minHeight: 52,
            fontSize: 16,
            fontWeight: 700,
            "&:hover": { bgcolor: "#e0264d" },
          }}
        >
          Next
        </Button>
      </Box>

      {/* Sounds panel */}
      {activeTool === "Sounds" && (
        <Box sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "70%",
          bgcolor: "#121212",
          borderRadius: "16px 16px 0 0",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
        }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, pt: 2, pb: 1 }}>
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Add Sound</Typography>
            <IconButton onClick={() => setActiveTool(null)} sx={{ color: "#fff" }}><CloseIcon /></IconButton>
          </Box>
          <Box sx={{ px: 2, mb: 1 }}>
            <Box sx={{
              display: "flex",
              alignItems: "center",
              bgcolor: "rgba(255,255,255,0.08)",
              borderRadius: "8px",
              px: 1.5,
              height: 40,
            }}>
              <Typography sx={{ color: "#888", fontSize: 13 }}>Search for sounds...</Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", px: 2, gap: 2, mb: 1 }}>
            {["Online library", "My Sound"].map((t, i) => (
              <Box
                key={t}
                component="button"
                onClick={() => setSoundTab(i)}
                sx={{
                  bgcolor: "transparent",
                  border: "none",
                  borderBottom: soundTab === i ? "2px solid #fe2c55" : "2px solid transparent",
                  color: soundTab === i ? "#fe2c55" : "#888",
                  fontSize: 13,
                  fontWeight: 600,
                  pb: 0.5,
                  cursor: "pointer",
                  minHeight: 36,
                }}
              >
                {t}
              </Box>
            ))}
          </Box>
          <Box sx={{ flex: 1, overflowY: "auto", px: 2 }}>
            {TRENDING_TRACKS.map((track) => (
              <Box
                key={track.id}
                component="button"
                onClick={() => { setSelectedTrack(track); setActiveTool(null); }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  width: "100%",
                  bgcolor: selectedTrack?.id === track.id ? "rgba(254,44,85,0.08)" : "transparent",
                  border: "none",
                  borderRadius: "8px",
                  px: 1,
                  py: 1.5,
                  cursor: "pointer",
                  mb: 0.5,
                }}
              >
                <Box
                  component="img"
                  src={track.cover}
                  sx={{ width: 44, height: 44, borderRadius: "6px", objectFit: "cover", flexShrink: 0 }}
                />
                <Box sx={{ flex: 1, textAlign: "left" }}>
                  <Typography sx={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{track.title}</Typography>
                  <Typography sx={{ color: "#888", fontSize: 12 }}>{track.artist} · {track.duration}</Typography>
                </Box>
                {selectedTrack?.id === track.id && (
                  <GraphicEqIcon sx={{ color: "#fe2c55", fontSize: 20 }} />
                )}
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Volume panel */}
      {activeTool === "Volume" && (
        <Box sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "#121212",
          borderRadius: "16px 16px 0 0",
          p: 3,
          zIndex: 50,
        }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Volume</Typography>
            <IconButton onClick={() => setActiveTool(null)} sx={{ color: "#fff" }}><CloseIcon /></IconButton>
          </Box>
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography sx={{ color: "#ccc", fontSize: 13 }}>Original sound</Typography>
              <Typography sx={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{originalVol}%</Typography>
            </Box>
            <Slider value={originalVol} onChange={(_, v) => setOriginalVol(v as number)} sx={{ color: "#fe2c55" }} />
          </Box>
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography sx={{ color: "#ccc", fontSize: 13 }}>Added sound</Typography>
              <Typography sx={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{addedVol}%</Typography>
            </Box>
            <Slider value={addedVol} onChange={(_, v) => setAddedVol(v as number)} sx={{ color: "#fe2c55" }} />
          </Box>
          <Button
            fullWidth
            variant="contained"
            onClick={() => setActiveTool(null)}
            sx={{ mt: 3, bgcolor: "#fe2c55", borderRadius: "8px", minHeight: 48 }}
          >
            Apply
          </Button>
        </Box>
      )}

      {/* Text editor */}
      {activeTool === "Text" && (
        <Box sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.9)",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
        }}>
          <Typography sx={{ color: "#fff", fontSize: 16, fontWeight: 700, mb: 2 }}>Add Text</Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Type something..."
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                "&:hover fieldset": { borderColor: "#fe2c55" },
                "&.Mui-focused fieldset": { borderColor: "#fe2c55" },
              },
              "& .MuiInputBase-input::placeholder": { color: "#888" },
            }}
          />
          <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => setActiveTool(null)}
              sx={{ borderColor: "rgba(255,255,255,0.3)", color: "#fff", borderRadius: "8px", minHeight: 48 }}
            >
              Cancel
            </Button>
            <Button
              fullWidth
              variant="contained"
              onClick={handleTextConfirm}
              sx={{ bgcolor: "#fe2c55", borderRadius: "8px", minHeight: 48 }}
            >
              Confirm
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}