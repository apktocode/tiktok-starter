import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const settingsData = {
  version: "35.4.3",
  cacheSize: "235 MB",
  cacheSizeAfter: "1.2 MB",
  username: "@dancewithme_official",
};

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

const SettingsRow = ({
  label,
  value,
  onTap,
  showChevron = true,
}: {
  label: string;
  value?: string;
  onTap?: () => void;
  showChevron?: boolean;
}) => (
  <ListItem
    onClick={onTap}
    sx={{
      px: 2,
      py: 0,
      minHeight: 52,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
    }}
  >
    <Typography sx={{ fontSize: 15, color: "text.primary" }}>{label}</Typography>
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      {value && (
        <Typography sx={{ fontSize: 14, color: "text.secondary" }}>{value}</Typography>
      )}
      {showChevron && <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />}
    </Box>
  </ListItem>
);

export default function SettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [cacheOpen, setCacheOpen] = useState(false);
  const [cacheSize, setCacheSize] = useState(settingsData.cacheSize);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const handleClearCache = () => {
    setCacheOpen(false);
    setCacheSize(settingsData.cacheSizeAfter);
    setToastMsg("Cache cleared");
    setToastOpen(true);
  };

  const handleLogout = () => {
    setLogoutOpen(false);
    navigate("LoginScreen");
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
        <IconButton onClick={() => navigate("ProfileScreen")} sx={{ color: "white", mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ fontSize: 18, fontWeight: 700, color: "white" }}>Settings</Typography>
      </Box>

      {/* Scrollable content */}
      <Box sx={{ flex: 1, overflowY: "auto", pb: 4 }}>
        {/* Account section */}
        <SectionHeader title="Account" />
        <List disablePadding>
          <SettingsRow label="Manage account" onTap={() => navigate("SettingsScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Privacy" onTap={() => navigate("SettingsScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Security" onTap={() => navigate("SettingsScreen")} />
        </List>

        {/* Content & Activity section */}
        <SectionHeader title="Content & Activity" />
        <List disablePadding>
          <SettingsRow label="Push notifications" onTap={() => navigate("SettingsScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Content preferences" onTap={() => navigate("SettingsScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Digital Wellbeing" onTap={() => navigate("SettingsScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Data Saver" onTap={() => navigate("SettingsScreen")} />
        </List>

        {/* Support section */}
        <SectionHeader title="Support" />
        <List disablePadding>
          <SettingsRow
            label="Free up space"
            value={cacheSize}
            onTap={() => setCacheOpen(true)}
          />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Report a problem" onTap={() => navigate("InAppWebScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Help Center" onTap={() => navigate("InAppWebScreen")} />
        </List>

        {/* About section */}
        <SectionHeader title="About" />
        <List disablePadding>
          <SettingsRow label="Community Guidelines" onTap={() => navigate("InAppWebScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Privacy Policy" onTap={() => navigate("InAppWebScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Terms of Use" onTap={() => navigate("InAppWebScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow label="Copyright Policy" onTap={() => navigate("InAppWebScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <SettingsRow
            label="Version"
            value={settingsData.version}
            showChevron={false}
            onTap={() => {}}
          />
        </List>

        {/* Log out */}
        <Box sx={{ px: 2, mt: 3 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setLogoutOpen(true)}
            sx={{
              borderColor: "#FE2C55",
              color: "#FE2C55",
              borderRadius: 2,
              py: 1.5,
              fontSize: 15,
              fontWeight: 600,
              "&:hover": { borderColor: "#FE2C55", backgroundColor: "rgba(254,44,85,0.08)" },
            }}
          >
            Log out
          </Button>
        </Box>
      </Box>

      {/* Clear Cache Dialog */}
      <Dialog
        open={cacheOpen}
        onClose={() => setCacheOpen(false)}
        PaperProps={{
          sx: { backgroundColor: "#1E1E1E", borderRadius: 3, mx: 3, width: "100%" },
        }}
      >
        <DialogTitle sx={{ color: "white", fontWeight: 700, pb: 1 }}>Free up space</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Clearing your cache will free up {cacheSize} of space on your device.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setCacheOpen(false)}
            sx={{ color: "text.secondary", flex: 1 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleClearCache}
            variant="contained"
            sx={{
              backgroundColor: "#FE2C55",
              flex: 1,
              "&:hover": { backgroundColor: "#d4244a" },
            }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Log Out Dialog */}
      <Dialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        PaperProps={{
          sx: { backgroundColor: "#1E1E1E", borderRadius: 3, mx: 3, width: "100%" },
        }}
      >
        <DialogTitle sx={{ color: "white", fontWeight: 700, pb: 1 }}>Log out</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Are you sure you want to log out of {settingsData.username}?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setLogoutOpen(false)}
            sx={{ color: "text.secondary", flex: 1 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleLogout}
            variant="contained"
            sx={{
              backgroundColor: "#FE2C55",
              flex: 1,
              "&:hover": { backgroundColor: "#d4244a" },
            }}
          >
            Log out
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toastOpen}
        autoHideDuration={2500}
        onClose={() => setToastOpen(false)}
        message={toastMsg}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        ContentProps={{ sx: { backgroundColor: "#333", borderRadius: 2 } }}
      />
    </Box>
  );
}