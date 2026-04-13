import { useState, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import ChatIcon from "@mui/icons-material/Chat";

import VideoRecordPermissionScreen from "./screens/VideoRecordPermissionScreen";
import VideoRecordingScreen from "./screens/VideoRecordingScreen";
import VideoTrimEditScreen from "./screens/VideoTrimEditScreen";
import EffectDetailScreen from "./screens/EffectDetailScreen";
import HomeScreen from "./screens/HomeScreen";
import ShareSheetScreen from "./screens/ShareSheetScreen";
import LoginScreen from "./screens/LoginScreen";
import KidsModeHomeScreen from "./screens/KidsModeHomeScreen";
import KidsModeDiscoverScreen from "./screens/KidsModeDiscoverScreen";
import KidsModeLikedScreen from "./screens/KidsModeLikedScreen";
import KidsModeProfileScreen from "./screens/KidsModeProfileScreen";
import LiveBroadcastScreen from "./screens/LiveBroadcastScreen";
import LiveViewerScreen from "./screens/LiveViewerScreen";
import LiveEndScreen from "./screens/LiveEndScreen";
import PhoneEmailEntryScreen from "./screens/PhoneEmailEntryScreen";
import CountryPickerScreen from "./screens/CountryPickerScreen";
import PasswordEntryScreen from "./screens/PasswordEntryScreen";
import OTPVerificationScreen from "./screens/OTPVerificationScreen";
import DirectMessagesScreen from "./screens/DirectMessagesScreen";
import ChatConversationScreen from "./screens/ChatConversationScreen";
import NewMessageScreen from "./screens/NewMessageScreen";
import MusicDetailScreen from "./screens/MusicDetailScreen";
import SoundPickerScreen from "./screens/SoundPickerScreen";
import SoundChartScreen from "./screens/SoundChartScreen";
import NotificationDetailScreen from "./screens/NotificationDetailScreen";
import VideoPlayerScreen from "./screens/VideoPlayerScreen";
import EditProfileScreen from "./screens/EditProfileScreen";
import EmailConsentScreen from "./screens/EmailConsentScreen";
import CommentInputScreen from "./screens/CommentInputScreen";
import SearchScreen from "./screens/SearchScreen";
import SearchResultsScreen from "./screens/SearchResultsScreen";
import SettingsScreen from "./screens/SettingsScreen";
import PrivacySettingsScreen from "./screens/PrivacySettingsScreen";
import AccountManagementScreen from "./screens/AccountManagementScreen";
import DigitalWellbeingScreen from "./screens/DigitalWellbeingScreen";
import MediaPermissionScreen from "./screens/MediaPermissionScreen";
import ShareErrorToastScreen from "./screens/ShareErrorToastScreen";
import SellerShowcaseScreen from "./screens/SellerShowcaseScreen";
import SeriesInnerFeedScreen from "./screens/SeriesInnerFeedScreen";
import InAppWebScreen from "./screens/InAppWebScreen";

const SCREENS: Record<string, React.FC<{ navigate: (screen: string) => void }>> = {
  "VideoRecordPermissionScreen": VideoRecordPermissionScreen,
  "VideoRecordingScreen": VideoRecordingScreen,
  "VideoTrimEditScreen": VideoTrimEditScreen,
  "EffectDetailScreen": EffectDetailScreen,
  "HomeScreen": HomeScreen,
  "ShareSheetScreen": ShareSheetScreen,
  "LoginScreen": LoginScreen,
  "KidsModeHomeScreen": KidsModeHomeScreen,
  "KidsModeDiscoverScreen": KidsModeDiscoverScreen,
  "KidsModeLikedScreen": KidsModeLikedScreen,
  "KidsModeProfileScreen": KidsModeProfileScreen,
  "LiveBroadcastScreen": LiveBroadcastScreen,
  "LiveViewerScreen": LiveViewerScreen,
  "LiveEndScreen": LiveEndScreen,
  "PhoneEmailEntryScreen": PhoneEmailEntryScreen,
  "CountryPickerScreen": CountryPickerScreen,
  "PasswordEntryScreen": PasswordEntryScreen,
  "OTPVerificationScreen": OTPVerificationScreen,
  "DirectMessagesScreen": DirectMessagesScreen,
  "ChatConversationScreen": ChatConversationScreen,
  "NewMessageScreen": NewMessageScreen,
  "MusicDetailScreen": MusicDetailScreen,
  "SoundPickerScreen": SoundPickerScreen,
  "SoundChartScreen": SoundChartScreen,
  "NotificationDetailScreen": NotificationDetailScreen,
  "VideoPlayerScreen": VideoPlayerScreen,
  "EditProfileScreen": EditProfileScreen,
  "EmailConsentScreen": EmailConsentScreen,
  "CommentInputScreen": CommentInputScreen,
  "SearchScreen": SearchScreen,
  "SearchResultsScreen": SearchResultsScreen,
  "SettingsScreen": SettingsScreen,
  "PrivacySettingsScreen": PrivacySettingsScreen,
  "AccountManagementScreen": AccountManagementScreen,
  "DigitalWellbeingScreen": DigitalWellbeingScreen,
  "MediaPermissionScreen": MediaPermissionScreen,
  "ShareErrorToastScreen": ShareErrorToastScreen,
  "SellerShowcaseScreen": SellerShowcaseScreen,
  "SeriesInnerFeedScreen": SeriesInnerFeedScreen,
  "InAppWebScreen": InAppWebScreen,
};

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#1DB954" },
    background: { default: "#121212", paper: "#1E1E1E" },
  },
  typography: { fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
});

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(() => {
    const p = new URLSearchParams(window.location.search).get("screen");
    return p && SCREENS[p] ? p : "LoginScreen";
  });

  const bottomTabs = ["HomeScreen","SearchScreen","VideoRecordPermissionScreen","DirectMessagesScreen"];

  const safeNavigate = (s: string) => {
    setCurrentScreen(SCREENS[s] ? s : "LoginScreen");
    window.parent.postMessage({ type: "screen-changed", screen: s }, "*");
  };

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === "navigate" && e.data.screen) {
        safeNavigate(e.data.screen);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  const ScreenComponent = SCREENS[currentScreen] || SCREENS["LoginScreen"];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100dvh", bgcolor: "background.default", maxWidth: 430, mx: "auto", position: "relative" }}>
        {ScreenComponent && <ScreenComponent navigate={safeNavigate} />}
        {bottomTabs.includes(currentScreen) && (
          <Box sx={{ position: "fixed", bottom: 0, left: 0, right: 0, display: "flex", justifyContent: "center", bgcolor: "background.paper", borderTop: "1px solid rgba(255,255,255,0.12)", zIndex: 10 }}>
            <Box sx={{ display: "flex", maxWidth: 430, width: "100%", justifyContent: "space-around" }}>
              {bottomTabs.map((tab: string) => {
                const tabMeta: Record<string, { icon: React.ReactNode; label: string }> = { "HomeScreen": { icon: <HomeIcon />, label: "Home" }, "SearchScreen": { icon: <SearchIcon />, label: "Discover" }, "VideoRecordPermissionScreen": { icon: <AddIcon />, label: "Create" }, "DirectMessagesScreen": { icon: <ChatIcon />, label: "Inbox" } };
                const meta = tabMeta[tab] || { icon: null, label: tab.replace("Screen", "") };
                return (
                  <Box key={tab} onClick={() => safeNavigate(tab)} sx={{ py: 1, px: 2, cursor: "pointer", opacity: currentScreen === tab ? 1 : 0.5, borderTop: currentScreen === tab ? "2px solid" : "2px solid transparent", borderColor: "primary.main", minHeight: 56, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0.5 }}>
                    <Box sx={{ fontSize: 22, display: "flex" }}>{meta.icon}</Box>
                    <Box sx={{ fontSize: 10 }}>{meta.label}</Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
      </Box>
    </ThemeProvider>
  );
}
