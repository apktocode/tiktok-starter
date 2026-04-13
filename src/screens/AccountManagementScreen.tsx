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
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LinkOffIcon from "@mui/icons-material/LinkOff";

const accountData = {
  username: "@dancewithme_official",
  email: "d\u2022\u2022\u2022\u2022\u2022@gmail.com",
  phone: "+1 \u2022\u2022\u2022-\u2022\u2022\u2022-4521",
  linkedAccounts: {
    Google: true,
    Facebook: false,
    Apple: false,
    "Twitter/X": false,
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

const InfoRow = ({
  label,
  value,
  onTap,
  valueColor,
}: {
  label: string;
  value: string;
  onTap?: () => void;
  valueColor?: string;
}) => (
  <ListItem
    onClick={onTap}
    sx={{
      px: 2,
      py: 0,
      minHeight: 56,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
    }}
  >
    <Typography sx={{ fontSize: 15, color: "text.primary" }}>{label}</Typography>
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      <Typography sx={{ fontSize: 14, color: valueColor || "text.secondary" }}>{value}</Typography>
      <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
    </Box>
  </ListItem>
);

export default function AccountManagementScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [linkedAccounts, setLinkedAccounts] = useState<Record<string, boolean>>(
    accountData.linkedAccounts
  );
  const [unlinkTarget, setUnlinkTarget] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleLinkedAccountTap = (provider: string) => {
    if (linkedAccounts[provider]) {
      setUnlinkTarget(provider);
    } else {
      // Simulate linking
      setLinkedAccounts((prev) => ({ ...prev, [provider]: true }));
    }
  };

  const handleUnlink = () => {
    if (unlinkTarget) {
      setLinkedAccounts((prev) => ({ ...prev, [unlinkTarget]: false }));
      setUnlinkTarget(null);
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
          Manage account
        </Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 4 }}>
        {/* Account info */}
        <SectionHeader title="Account info" />
        <List disablePadding>
          <InfoRow
            label="Username"
            value={accountData.username}
            onTap={() => navigate("EditProfileScreen")}
          />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InfoRow
            label="Email"
            value={accountData.email}
            onTap={() => navigate("SettingsScreen")}
          />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InfoRow
            label="Phone number"
            value={accountData.phone}
            onTap={() => navigate("SettingsScreen")}
          />
          <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
          <InfoRow
            label="Password"
            value="Change"
            onTap={() => navigate("SettingsScreen")}
          />
        </List>

        {/* Linked accounts */}
        <SectionHeader title="Linked accounts" />
        <List disablePadding>
          {Object.entries(linkedAccounts).map(([provider, linked], idx, arr) => (
            <Box key={provider}>
              <ListItem
                onClick={() => handleLinkedAccountTap(provider)}
                sx={{
                  px: 2,
                  py: 0,
                  minHeight: 56,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
                }}
              >
                <Typography sx={{ fontSize: 15, color: "text.primary" }}>{provider}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  {linked ? (
                    <>
                      <CheckCircleIcon sx={{ color: "#25D366", fontSize: 18 }} />
                      <Typography sx={{ fontSize: 13, color: "#25D366" }}>Linked</Typography>
                    </>
                  ) : (
                    <>
                      <LinkOffIcon sx={{ color: "text.secondary", fontSize: 18 }} />
                      <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                        Not linked
                      </Typography>
                    </>
                  )}
                  <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                </Box>
              </ListItem>
              {idx < arr.length - 1 && (
                <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 2 }} />
              )}
            </Box>
          ))}
        </List>

        {/* Account control */}
        <SectionHeader title="Account control" />
        <List disablePadding>
          <ListItem
            onClick={() => setDeleteOpen(true)}
            sx={{
              px: 2,
              py: 0,
              minHeight: 52,
              cursor: "pointer",
              "&:active": { backgroundColor: "rgba(255,255,255,0.05)" },
            }}
          >
            <Typography sx={{ fontSize: 15, color: "#FE2C55" }}>Delete account</Typography>
          </ListItem>
        </List>
      </Box>

      {/* Unlink confirmation */}
      <Dialog
        open={!!unlinkTarget}
        onClose={() => setUnlinkTarget(null)}
        PaperProps={{
          sx: { backgroundColor: "#1E1E1E", borderRadius: 3, mx: 3, width: "100%" },
        }}
      >
        <DialogTitle sx={{ color: "white", fontWeight: 700 }}>
          Unlink {unlinkTarget}?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            You will no longer be able to log in with your {unlinkTarget} account.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2, gap: 1 }}>
          <Button onClick={() => setUnlinkTarget(null)} sx={{ color: "text.secondary", flex: 1 }}>
            Cancel
          </Button>
          <Button
            onClick={handleUnlink}
            variant="contained"
            sx={{ backgroundColor: "#FE2C55", flex: 1, "&:hover": { backgroundColor: "#d4244a" } }}
          >
            Unlink
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete account dialog */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        PaperProps={{
          sx: { backgroundColor: "#1E1E1E", borderRadius: 3, mx: 3, width: "100%" },
        }}
      >
        <DialogTitle sx={{ color: "#FE2C55", fontWeight: 700 }}>Delete account</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Deleting your account is permanent. You will lose all your videos, followers, and
            TikTok data. This cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2, gap: 1 }}>
          <Button onClick={() => setDeleteOpen(false)} sx={{ color: "text.secondary", flex: 1 }}>
            Cancel
          </Button>
          <Button
            onClick={() => { setDeleteOpen(false); navigate("LoginScreen"); }}
            variant="contained"
            sx={{ backgroundColor: "#FE2C55", flex: 1, "&:hover": { backgroundColor: "#d4244a" } }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}