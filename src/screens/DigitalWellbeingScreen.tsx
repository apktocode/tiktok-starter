import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Switch from "@mui/material/Switch";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FamilyRestroomIcon from "@mui/icons-material/FamilyRestroom";
import PauseCircleIcon from "@mui/icons-material/PauseCircle";
import SecurityIcon from "@mui/icons-material/Security";

const SectionHeader = ({ title }: { title: string }) => (
  <Typography
    sx={{
      px: 2,
      pt: 2.5,
      pb: 0.5,
      fontSize: 12,
      fontWeight: 600,
      color: "text.secondary",
      textTransform: "uppercase",
      letterSpacing: 0.8,
    }}
  >
    {title}
  </Typography>
);

export default function DigitalWellbeingScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [restrictedMode, setRestrictedMode] = useState(false);
  const [passcodeOpen, setPasscodeOpen] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [passcodeStep, setPasscodeStep] = useState<"set" | "confirm">("set");
  const [firstPasscode, setFirstPasscode] = useState("");

  const handleRestrictedToggle = () => {
    if (!restrictedMode) {
      setPasscodeStep("set");
      setPasscode("");
      setPasscodeOpen(true);
    } else {
      setPasscodeStep("confirm");
      setPasscode("");
      setPasscodeOpen(true);
    }
  };

  const handlePasscodeConfirm = () => {
    if (passcodeStep === "set") {
      if (passcode.length === 4) {
        setFirstPasscode(passcode);
        setPasscodeStep("confirm");
        setPasscode("");
      }
    } else if (passcodeStep === "confirm") {
      if (!restrictedMode && passcode === firstPasscode) {
        setRestrictedMode(true);
        setPasscodeOpen(false);
      } else if (restrictedMode) {
        setRestrictedMode(false);
        setPasscodeOpen(false);
      }
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100dvh",
        backgroundColor: "#121212",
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
          py: 1,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          position: "sticky",
          top: 0,
          backgroundColor: "#121212",
          zIndex: 10,
          minHeight: 56,
        }}
      >
        <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: "white", mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ fontSize: 18, fontWeight: 700, color: "white" }}>
          Digital Wellbeing
        </Typography>
      </Box>

      {/* Banner */}
      <Box
        sx={{
          mx: 2,
          mt: 2,
          p: 2,
          borderRadius: 3,
          background: "linear-gradient(135deg, #2a1a2e 0%, #1a1a3e 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            backgroundColor: "rgba(254,44,85,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <AccessTimeIcon sx={{ color: "#FE2C55", fontSize: 26 }} />
        </Box>
        <Box>
          <Typography sx={{ color: "white", fontWeight: 600, fontSize: 14 }}>
            You are within your daily limit
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 12, mt: 0.3 }}>
            2h 0m limit set. 1h 23m used today.
          </Typography>
        </Box>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 4 }}>
        {/* Screen Time Management */}
        <SectionHeader title="Screen Time Management" />
        <List disablePadding>
          <ListItem
            onClick={() => navigate("SettingsScreen")}
            sx={{
              px: 2,
              py: 1,
              minHeight: 64,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: "rgba(254,44,85,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 2,
                flexShrink: 0,
              }}
            >
              <AccessTimeIcon sx={{ color: "#FE2C55", fontSize: 20 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontSize: 15, color: "text.primary" }}>
                Screen Time Management
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#FE2C55", mt: 0.3 }}>
                2 hours/day limit active
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
          </ListItem>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />

          {/* Restricted Mode */}
          <ListItem
            sx={{
              px: 2,
              py: 1,
              minHeight: 64,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: "rgba(98,0,238,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 2,
                flexShrink: 0,
              }}
            >
              <SecurityIcon sx={{ color: "#9c27b0", fontSize: 20 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontSize: 15, color: "text.primary" }}>
                Restricted Mode
              </Typography>
              <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.3 }}>
                Restrict content that may not be appropriate for all audiences
              </Typography>
            </Box>
            <Switch
              checked={restrictedMode}
              onChange={handleRestrictedToggle}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": { color: "#FE2C55" },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: "#FE2C55",
                },
              }}
            />
          </ListItem>
        </List>

        {/* Family Pairing */}
        <SectionHeader title="Family Pairing" />
        <List disablePadding>
          <ListItem
            onClick={() => navigate("SettingsScreen")}
            sx={{
              px: 2,
              py: 1,
              minHeight: 64,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: "rgba(25,118,210,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 2,
                flexShrink: 0,
              }}
            >
              <FamilyRestroomIcon sx={{ color: "#1976d2", fontSize: 20 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontSize: 15, color: "text.primary" }}>Family Pairing</Typography>
              <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.3 }}>
                Link to a teen's account to manage their TikTok experience
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
          </ListItem>
        </List>

        {/* Scheduled Breaks */}
        <SectionHeader title="Scheduled Breaks" />
        <List disablePadding>
          <ListItem
            onClick={() => navigate("SettingsScreen")}
            sx={{
              px: 2,
              py: 1,
              minHeight: 64,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: "rgba(46,125,50,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 2,
                flexShrink: 0,
              }}
            >
              <PauseCircleIcon sx={{ color: "#4caf50", fontSize: 20 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontSize: 15, color: "text.primary" }}>
                Scheduled breaks
              </Typography>
              <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.3 }}>
                Every 30 minutes
              </Typography>
            </Box>
            <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
          </ListItem>
        </List>
      </Box>

      {/* Passcode Dialog */}
      <Dialog
        open={passcodeOpen}
        onClose={() => setPasscodeOpen(false)}
        PaperProps={{
          sx: { backgroundColor: "#1E1E1E", borderRadius: 3, mx: 3, width: "100%" },
        }}
      >
        <DialogTitle sx={{ color: "white", fontWeight: 700 }}>
          {restrictedMode
            ? "Enter your passcode"
            : passcodeStep === "set"
            ? "Set a passcode"
            : "Confirm your passcode"}
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "text.secondary", fontSize: 13, mb: 2 }}>
            {restrictedMode
              ? "Enter your 4-digit passcode to disable Restricted Mode."
              : passcodeStep === "set"
              ? "Create a 4-digit passcode to protect Restricted Mode settings."
              : "Re-enter the passcode to confirm."}
          </Typography>
          <TextField
            fullWidth
            type="password"
            inputProps={{ maxLength: 4, inputMode: "numeric" }}
            value={passcode}
            onChange={(e) => setPasscode(e.target.value.replace(/\D/g, ""))}
            placeholder="• • • •"
            sx={{
              "& .MuiInputBase-root": { color: "white", letterSpacing: 8 },
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.2)" },
              "& .MuiInputBase-input": { textAlign: "center", fontSize: 24 },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2, gap: 1 }}>
          <Button onClick={() => setPasscodeOpen(false)} sx={{ color: "text.secondary", flex: 1 }}>
            Cancel
          </Button>
          <Button
            onClick={handlePasscodeConfirm}
            variant="contained"
            disabled={passcode.length !== 4}
            sx={{
              backgroundColor: "#FE2C55",
              flex: 1,
              "&:hover": { backgroundColor: "#d4244a" },
              "&:disabled": { backgroundColor: "rgba(254,44,85,0.3)" },
            }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}