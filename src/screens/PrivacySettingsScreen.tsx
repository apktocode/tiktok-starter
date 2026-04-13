import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Switch from "@mui/material/Switch";
import Snackbar from "@mui/material/Snackbar";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckIcon from "@mui/icons-material/Check";

type PrivacyOption = "Everyone" | "Friends only" | "No one" | "Only me";

interface PickerConfig {
  title: string;
  options: PrivacyOption[];
  key: string;
}

const PICKERS: Record<string, PickerConfig> = {
  dms: {
    title: "Who can send you direct messages",
    options: ["Everyone", "Friends only", "No one"],
    key: "dms",
  },
  comments: {
    title: "Who can comment on your videos",
    options: ["Everyone", "Friends only", "No one"],
    key: "comments",
  },
  duet: {
    title: "Who can duet with your videos",
    options: ["Everyone", "Friends only", "No one"],
    key: "duet",
  },
  stitch: {
    title: "Who can stitch your videos",
    options: ["Everyone", "Friends only", "No one"],
    key: "stitch",
  },
  likedVideos: {
    title: "Who can view your liked videos",
    options: ["Everyone", "Only me"],
    key: "likedVideos",
  },
  following: {
    title: "Who can view your following list",
    options: ["Everyone", "Only me"],
    key: "following",
  },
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

export default function PrivacySettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [privateAccount, setPrivateAccount] = useState(false);
  const [suggestAccount, setSuggestAccount] = useState(true);
  const [adsPersonalization, setAdsPersonalization] = useState(true);
  const [filterDMs, setFilterDMs] = useState(false);

  const [interactions, setInteractions] = useState<Record<string, PrivacyOption>>({
    dms: "Friends only",
    comments: "Everyone",
    duet: "Everyone",
    stitch: "Friends only",
    likedVideos: "Only me",
    following: "Everyone",
  });

  const [activePicker, setActivePicker] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const [toastOpen, setToastOpen] = useState(false);

  const handleTogglePrivate = () => {
    setPrivateAccount((prev) => !prev);
    setToastMsg(!privateAccount ? "Account set to private" : "Account set to public");
    setToastOpen(true);
  };

  const handlePickerSelect = (key: string, value: PrivacyOption) => {
    setInteractions((prev) => ({ ...prev, [key]: value }));
    setActivePicker(null);
  };

  const currentPicker = activePicker ? PICKERS[activePicker] : null;

  const InteractionRow = ({ pickerKey, label }: { pickerKey: string; label: string }) => (
    <ListItem
      onClick={() => setActivePicker(pickerKey)}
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
      <Typography sx={{ fontSize: 15, color: "text.primary", flex: 1 }}>{label}</Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
          {interactions[pickerKey]}
        </Typography>
        <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
      </Box>
    </ListItem>
  );

  const ToggleRow = ({
    label,
    description,
    checked,
    onChange,
  }: {
    label: string;
    description?: string;
    checked: boolean;
    onChange: () => void;
  }) => (
    <ListItem
      sx={{
        px: 2,
        py: 1,
        minHeight: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ flex: 1, mr: 2 }}>
        <Typography sx={{ fontSize: 15, color: "text.primary" }}>{label}</Typography>
        {description && (
          <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.3 }}>
            {description}
          </Typography>
        )}
      </Box>
      <Switch
        checked={checked}
        onChange={onChange}
        sx={{
          "& .MuiSwitch-switchBase.Mui-checked": { color: "#FE2C55" },
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "#FE2C55" },
        }}
      />
    </ListItem>
  );

  const NavRow = ({ label, onTap }: { label: string; onTap: () => void }) => (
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
      <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
    </ListItem>
  );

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
        <Typography sx={{ fontSize: 18, fontWeight: 700, color: "white" }}>Privacy</Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 4 }}>
        {/* Discoverability */}
        <SectionHeader title="Discoverability" />
        <List disablePadding>
          <ToggleRow
            label="Private account"
            description="Only approved followers can see your content"
            checked={privateAccount}
            onChange={handleTogglePrivate}
          />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <ToggleRow
            label="Suggest your account to others"
            checked={suggestAccount}
            onChange={() => setSuggestAccount((p) => !p)}
          />
        </List>

        {/* Interactions */}
        <SectionHeader title="Interactions" />
        <List disablePadding>
          <InteractionRow pickerKey="dms" label="Who can send you direct messages" />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InteractionRow pickerKey="comments" label="Who can comment on your videos" />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InteractionRow pickerKey="duet" label="Who can duet with your videos" />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InteractionRow pickerKey="stitch" label="Who can stitch your videos" />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InteractionRow pickerKey="likedVideos" label="Who can view your liked videos" />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InteractionRow pickerKey="following" label="Who can view your following list" />
        </List>

        {/* Safety */}
        <SectionHeader title="Safety" />
        <List disablePadding>
          <NavRow label="Block" onTap={() => navigate("SettingsScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <NavRow label="Filter comments" onTap={() => navigate("SettingsScreen")} />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <ToggleRow
            label="Filter DM requests"
            checked={filterDMs}
            onChange={() => setFilterDMs((p) => !p)}
          />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <NavRow label="Muted accounts" onTap={() => navigate("SettingsScreen")} />
        </List>

        {/* Ads */}
        <SectionHeader title="Ads" />
        <List disablePadding>
          <ToggleRow
            label="Ads personalization"
            description="See ads more relevant to you"
            checked={adsPersonalization}
            onChange={() => setAdsPersonalization((p) => !p)}
          />
        </List>
      </Box>

      {/* Picker Bottom Sheet */}
      <Dialog
        open={!!activePicker}
        onClose={() => setActivePicker(null)}
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: "#1E1E1E",
            borderRadius: "16px 16px 0 0",
            margin: 0,
            width: "100%",
            maxWidth: "100%",
            position: "absolute",
            bottom: 0,
          },
        }}
        sx={{ "& .MuiDialog-container": { alignItems: "flex-end" } }}
      >
        <DialogContent sx={{ p: 0, pb: 2 }}>
          {/* Drag handle */}
          <Box sx={{ display: "flex", justifyContent: "center", pt: 1.5, pb: 1 }}>
            <Box
              sx={{
                width: 36,
                height: 4,
                borderRadius: 2,
                backgroundColor: "rgba(255,255,255,0.3)",
              }}
            />
          </Box>

          {currentPicker && (
            <>
              <Typography
                sx={{
                  px: 2,
                  pb: 1.5,
                  pt: 0.5,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "white",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {currentPicker.title}
              </Typography>

              <List disablePadding>
                {currentPicker.options.map((option) => (
                  <ListItem
                    key={option}
                    onClick={() => handlePickerSelect(currentPicker.key, option)}
                    sx={{
                      px: 2,
                      minHeight: 52,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
                    }}
                  >
                    <Typography sx={{ fontSize: 15, color: "text.primary" }}>{option}</Typography>
                    {interactions[currentPicker.key] === option && (
                      <CheckIcon sx={{ color: "#FE2C55", fontSize: 20 }} />
                    )}
                  </ListItem>
                ))}
              </List>

              <Box sx={{ px: 2, mt: 1 }}>
                <Box
                  onClick={() => setActivePicker(null)}
                  sx={{
                    py: 1.5,
                    textAlign: "center",
                    cursor: "pointer",
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <Typography sx={{ fontSize: 15, color: "text.secondary" }}>Cancel</Typography>
                </Box>
              </Box>
            </>
          )}
        </DialogContent>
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