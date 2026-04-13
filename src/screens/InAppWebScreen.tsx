import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RefreshIcon from "@mui/icons-material/Refresh";
import CloseIcon from "@mui/icons-material/Close";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import SecurityIcon from "@mui/icons-material/Security";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StarIcon from "@mui/icons-material/Star";
import { alpha } from "@mui/material/styles";

const PAGES = [
  {
    id: "shop",
    title: "TikTok Shop",
    url: "https://shop.tiktok.com/product/wireless-earbuds-pro",
    theme: "light",
    showProgress: true,
    type: "shop",
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    url: "https://www.tiktok.com/legal/privacy-policy",
    theme: "dark",
    showProgress: false,
    type: "legal",
  },
  {
    id: "guidelines",
    title: "Community Guidelines",
    url: "https://www.tiktok.com/community-guidelines/",
    theme: "dark",
    showProgress: false,
    type: "legal",
  },
  {
    id: "obs",
    title: "OBS Studio Setup",
    url: "https://inapp.tiktokv.com/falcon/webcast_mt/page/obs_intro/index.html",
    theme: "dark",
    showProgress: true,
    type: "obs",
  },
  {
    id: "oauth",
    title: "Authorize App",
    url: "https://www.tiktok.com/oauth/authorize",
    theme: "dark",
    showProgress: false,
    type: "oauth",
  },
];

const ShopContent = () => (
  <Box sx={{ bgcolor: "#fff", minHeight: "100%", color: "#111" }}>
    <Box sx={{ position: "relative" }}>
      <Box
        component="img"
        src="https://picsum.photos/400/300"
        sx={{ width: "100%", height: 280, objectFit: "cover", display: "block" }}
      />
      <Chip
        label="TikTok Shop"
        size="small"
        sx={{
          position: "absolute",
          top: 12,
          left: 12,
          bgcolor: "#fe2c55",
          color: "#fff",
          fontWeight: 700,
          fontSize: 11,
        }}
      />
    </Box>
    <Box sx={{ p: 2 }}>
      <Typography sx={{ fontWeight: 700, fontSize: 20, color: "#111", mb: 0.5 }}>
        Wireless Earbuds Pro
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <Typography sx={{ fontSize: 24, fontWeight: 800, color: "#fe2c55" }}>
          $29.99
        </Typography>
        <Typography sx={{ fontSize: 14, color: "#999", textDecoration: "line-through" }}>
          $59.99
        </Typography>
        <Chip label="50% OFF" size="small" sx={{ bgcolor: "#fff0f3", color: "#fe2c55", fontWeight: 700, fontSize: 10 }} />
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 2 }}>
        {[1, 2, 3, 4, 5].map((s) => (
          <StarIcon key={s} sx={{ fontSize: 14, color: s <= 4 ? "#FFC107" : "#ddd" }} />
        ))}
        <Typography sx={{ fontSize: 12, color: "#666", ml: 0.5 }}>4.8 (2,341 reviews)</Typography>
      </Box>
      <Divider sx={{ mb: 2 }} />
      <Typography sx={{ fontWeight: 700, mb: 1, color: "#111" }}>Product Details</Typography>
      <Typography sx={{ fontSize: 13, color: "#555", lineHeight: 1.6, mb: 2 }}>
        Experience crystal-clear audio with our Wireless Earbuds Pro. Featuring active noise cancellation,
        30-hour battery life, and IPX5 water resistance. Compatible with iOS and Android.
        Comes with a compact charging case and multiple ear tip sizes.
      </Typography>
      <Typography sx={{ fontWeight: 700, mb: 1, color: "#111" }}>Key Features</Typography>
      {["Active Noise Cancellation", "30-hour battery life", "IPX5 Water Resistant", "Bluetooth 5.3", "Touch controls"].map((f) => (
        <Box key={f} sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
          <CheckCircleIcon sx={{ fontSize: 16, color: "#25c16f" }} />
          <Typography sx={{ fontSize: 13, color: "#555" }}>{f}</Typography>
        </Box>
      ))}
      <Divider sx={{ my: 2 }} />
      <Typography sx={{ fontWeight: 700, mb: 1.5, color: "#111" }}>Reviews</Typography>
      {[
        { user: "music_lover88", rating: 5, comment: "Best earbuds I've ever owned. Sound quality is incredible!" },
        { user: "tech_reviewer", rating: 4, comment: "Great value for the price. Noise cancellation works really well." },
        { user: "daily_runner", rating: 5, comment: "Perfect for workouts. They stay in my ears and sound amazing." },
      ].map((r) => (
        <Box key={r.user} sx={{ mb: 2, p: 1.5, bgcolor: "#f9f9f9", borderRadius: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
            <Box
              component="img"
              src={`https://picsum.photos/32/32?random=${r.user}`}
              sx={{ width: 28, height: 28, borderRadius: "50%" }}
            />
            <Typography sx={{ fontWeight: 600, fontSize: 13, color: "#111" }}>@{r.user}</Typography>
            <Box sx={{ display: "flex", ml: "auto" }}>
              {[1,2,3,4,5].map((s) => (
                <StarIcon key={s} sx={{ fontSize: 12, color: s <= r.rating ? "#FFC107" : "#ddd" }} />
              ))}
            </Box>
          </Box>
          <Typography sx={{ fontSize: 13, color: "#555" }}>{r.comment}</Typography>
        </Box>
      ))}
      <Box sx={{ height: 100 }} />
    </Box>
    <Box sx={{
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      bgcolor: "#fff",
      p: 2,
      borderTop: "1px solid #eee",
      display: "flex",
      gap: 1.5,
    }}>
      <Button
        variant="outlined"
        sx={{
          flex: 1,
          height: 48,
          borderColor: "#fe2c55",
          color: "#fe2c55",
          fontWeight: 700,
          borderRadius: 2,
          textTransform: "none",
        }}
      >
        Add to Cart
      </Button>
      <Button
        variant="contained"
        startIcon={<ShoppingCartIcon />}
        sx={{
          flex: 2,
          height: 48,
          bgcolor: "#fe2c55",
          color: "#fff",
          fontWeight: 700,
          borderRadius: 2,
          textTransform: "none",
          "&:hover": { bgcolor: "#d41e45" },
        }}
      >
        Buy Now
      </Button>
    </Box>
  </Box>
);

const LegalContent = ({ title }: { title: string }) => (
  <Box sx={{ bgcolor: "#111", minHeight: "100%", color: "#eee", p: 2 }}>
    <Typography sx={{ fontWeight: 800, fontSize: 22, mb: 2, color: "#fff" }}>{title}</Typography>
    <Typography sx={{ fontSize: 12, color: "#888", mb: 2 }}>Last updated: January 1, 2025</Typography>
    {[
      {
        heading: "1. Information We Collect",
        body: "We collect information you provide directly to us, such as when you create an account, upload content, make purchases, or communicate with us. This includes account information, content you create, and information about your use of our services.",
      },
      {
        heading: "2. How We Use Your Information",
        body: "We use the information we collect to provide, maintain, and improve our services, process transactions, send technical notices and support messages, and respond to your comments and questions.",
      },
      {
        heading: "3. Information Sharing",
        body: "We may share information about you as follows: with vendors, consultants, and other service providers; in response to a request for information if we believe disclosure is in accordance with applicable law; and with your consent.",
      },
      {
        heading: "4. Data Retention",
        body: "We retain personal information for as long as necessary to fulfill the purposes for which it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements.",
      },
      {
        heading: "5. Security",
        body: "We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.",
      },
      {
        heading: "6. Your Choices",
        body: "You may update or correct information about yourself by logging into your account or contacting us. You may opt out of receiving promotional communications from us by following the instructions in those messages.",
      },
    ].map((s) => (
      <Box key={s.heading} sx={{ mb: 3 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 1, color: "#fff" }}>{s.heading}</Typography>
        <Typography sx={{ fontSize: 13, color: "#aaa", lineHeight: 1.7 }}>{s.body}</Typography>
      </Box>
    ))}
    <Box sx={{ height: 40 }} />
  </Box>
);

const OBSContent = () => (
  <Box sx={{ bgcolor: "#1a1a2e", minHeight: "100%", color: "#fff", p: 2, textAlign: "center" }}>
    <Box sx={{ py: 3 }}>
      <Typography sx={{ fontSize: 32, mb: 1 }}>🎬</Typography>
      <Typography sx={{ fontWeight: 800, fontSize: 22, mb: 1 }}>Go Live with OBS Studio</Typography>
      <Typography sx={{ fontSize: 14, color: "#aaa", mb: 3, lineHeight: 1.6 }}>
        Connect OBS Studio to TikTok and start streaming to your audience in minutes.
      </Typography>
    </Box>
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3, textAlign: "left" }}>
      {[
        { step: "1", title: "Download OBS Studio", desc: "Get the free, open-source streaming software from obsproject.com" },
        { step: "2", title: "Get your Stream Key", desc: "Copy your unique TikTok stream key from the settings below" },
        { step: "3", title: "Configure OBS", desc: "Open OBS Settings > Stream, select TikTok, and paste your stream key" },
        { step: "4", title: "Start Streaming", desc: "Click 'Start Streaming' in OBS and go live on TikTok instantly" },
      ].map((item) => (
        <Box key={item.step} sx={{ display: "flex", gap: 2, p: 2, bgcolor: alpha("#fff", 0.05), borderRadius: 2 }}>
          <Box sx={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            bgcolor: "#fe2c55",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <Typography sx={{ fontWeight: 800, fontSize: 16 }}>{item.step}</Typography>
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 0.5 }}>{item.title}</Typography>
            <Typography sx={{ fontSize: 13, color: "#aaa" }}>{item.desc}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
    <Box sx={{ p: 2, bgcolor: alpha("#fe2c55", 0.1), borderRadius: 2, border: "1px solid", borderColor: alpha("#fe2c55", 0.3), mb: 3, textAlign: "left" }}>
      <Typography sx={{ fontWeight: 700, fontSize: 13, mb: 1, color: "#fe2c55" }}>YOUR STREAM KEY</Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: alpha("#000", 0.3), borderRadius: 1, p: 1 }}>
        <Typography sx={{ fontSize: 12, color: "#888", fontFamily: "monospace", flex: 1 }}>
          live_tk_••••••••••••••••••••••••••
        </Typography>
        <Button size="small" sx={{ color: "#fe2c55", fontWeight: 700, fontSize: 11, textTransform: "none" }}>
          Copy
        </Button>
      </Box>
    </Box>
    <Button
      variant="contained"
      fullWidth
      startIcon={<OpenInNewIcon />}
      sx={{
        bgcolor: "#fe2c55",
        height: 48,
        fontWeight: 700,
        borderRadius: 2,
        textTransform: "none",
        fontSize: 15,
        mb: 1,
      }}
    >
      Download OBS Studio
    </Button>
    <Typography sx={{ fontSize: 11, color: "#666", mt: 1 }}>
      Available for Windows, macOS, and Linux
    </Typography>
  </Box>
);

const OAuthContent = ({ navigate }: { navigate: (s: string) => void }) => (
  <Box sx={{ bgcolor: "#111", minHeight: "100%", color: "#fff", display: "flex", flexDirection: "column" }}>
    <Box sx={{ flex: 1, p: 3 }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, mb: 2 }}>
          <Box
            component="img"
            src="https://picsum.photos/48/48?random=brand"
            sx={{ width: 56, height: 56, borderRadius: 2 }}
          />
          <Typography sx={{ fontSize: 24, color: "#666" }}>↔</Typography>
          <Box sx={{
            width: 56,
            height: 56,
            borderRadius: 2,
            bgcolor: "#fe2c55",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>T</Typography>
          </Box>
        </Box>
        <Typography sx={{ fontWeight: 800, fontSize: 20, mb: 1 }}>MyBrand Analytics Tool</Typography>
        <Typography sx={{ fontSize: 14, color: "#888" }}>wants to access your TikTok account</Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 1.5, color: "#ccc" }}>This app will be able to:</Typography>
        {[
          { icon: "👤", label: "View your TikTok profile and username" },
          { icon: "🎥", label: "View the list of videos you've posted" },
          { icon: "👥", label: "View your follower and following counts" },
          { icon: "📊", label: "View your video engagement statistics" },
        ].map((p) => (
          <Box key={p.label} sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
            <Typography sx={{ fontSize: 20 }}>{p.icon}</Typography>
            <Typography sx={{ fontSize: 14, color: "#ddd" }}>{p.label}</Typography>
            <CheckCircleIcon sx={{ fontSize: 18, color: "#25c16f", ml: "auto" }} />
          </Box>
        ))}
      </Box>

      <Divider sx={{ borderColor: "#333", mb: 2 }} />

      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, p: 2, bgcolor: alpha("#fff", 0.04), borderRadius: 2 }}>
        <SecurityIcon sx={{ fontSize: 18, color: "#888", mt: 0.2 }} />
        <Typography sx={{ fontSize: 12, color: "#888", lineHeight: 1.5 }}>
          TikTok will share only the permissions listed above. You can revoke access at any time in Settings {">"} Security {">"} Connected Apps.
        </Typography>
      </Box>
    </Box>

    <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.5, borderTop: "1px solid #222" }}>
      <Button
        variant="contained"
        fullWidth
        onClick={() => navigate("SettingsScreen")}
        sx={{
          height: 52,
          bgcolor: "#fe2c55",
          color: "#fff",
          fontWeight: 700,
          borderRadius: 3,
          textTransform: "none",
          fontSize: 16,
          "&:hover": { bgcolor: "#d41e45" },
        }}
      >
        Agree
      </Button>
      <Button
        variant="outlined"
        fullWidth
        onClick={() => navigate("SettingsScreen")}
        sx={{
          height: 52,
          borderColor: "#444",
          color: "#ccc",
          fontWeight: 700,
          borderRadius: 3,
          textTransform: "none",
          fontSize: 16,
        }}
      >
        Cancel
      </Button>
    </Box>
  </Box>
);

const ErrorContent = ({ onRetry }: { onRetry: () => void }) => (
  <Box sx={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "60vh",
    p: 3,
    textAlign: "center",
    bgcolor: "#111",
  }}>
    <WifiOffIcon sx={{ fontSize: 64, color: "#666", mb: 2 }} />
    <Typography sx={{ fontWeight: 700, fontSize: 18, color: "#fff", mb: 1 }}>
      No Internet Connection
    </Typography>
    <Typography sx={{ fontSize: 14, color: "#888", mb: 3, lineHeight: 1.6 }}>
      Connect to the internet and try again.
    </Typography>
    <Button
      variant="contained"
      onClick={onRetry}
      sx={{
        bgcolor: "#fe2c55",
        height: 48,
        px: 4,
        fontWeight: 700,
        borderRadius: 3,
        textTransform: "none",
        fontSize: 15,
      }}
    >
      Try Again
    </Button>
  </Box>
);

export default function InAppWebScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [selectedPageIdx, setSelectedPageIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);

  const page = PAGES[selectedPageIdx];

  const simulateLoad = () => {
    setLoading(true);
    setError(false);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 200);
          return 100;
        }
        return p + Math.random() * 20 + 10;
      });
    }, 120);
  };

  useEffect(() => {
    simulateLoad();
  }, [selectedPageIdx]);

  const isLight = page.theme === "light";
  const barBg = isLight ? "rgba(255,255,255,0.97)" : "rgba(22,22,22,0.97)";
  const barColor = isLight ? "#111" : "#fff";
  const barSecondary = isLight ? "#666" : "#888";

  return (
    <Box sx={{ width: "100%", minHeight: "100dvh", bgcolor: page.theme === "light" ? "#fff" : "#111", display: "flex", flexDirection: "column" }}>
      {/* Top Bar */}
      <Box sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        px: 1,
        py: 0.5,
        bgcolor: barBg,
        borderBottom: `1px solid ${isLight ? "#eee" : "#222"}`,
        minHeight: 56,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: barColor, minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>

        <Box sx={{ flex: 1, overflow: "hidden" }}>
          <Typography sx={{ fontWeight: 700, fontSize: 13, color: barColor, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {page.title}
          </Typography>
          <Typography sx={{ fontSize: 10, color: barSecondary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {page.url}
          </Typography>
        </Box>

        <IconButton onClick={simulateLoad} sx={{ color: barColor, minWidth: 44, minHeight: 44 }}>
          <RefreshIcon sx={{ fontSize: 20 }} />
        </IconButton>
        <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: barColor, minWidth: 44, minHeight: 44 }}>
          <CloseIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>

      {/* Progress Bar */}
      {page.showProgress && loading && (
        <LinearProgress
          variant="determinate"
          value={Math.min(progress, 100)}
          sx={{
            height: 2,
            bgcolor: alpha("#fe2c55", 0.15),
            "& .MuiLinearProgress-bar": { bgcolor: "#fe2c55" },
          }}
        />
      )}

      {/* Page Selector Tabs */}
      <Box sx={{
        display: "flex",
        overflowX: "auto",
        bgcolor: isLight ? "#f5f5f5" : "#1a1a1a",
        px: 1,
        py: 0.75,
        gap: 0.75,
        flexShrink: 0,
        "&::-webkit-scrollbar": { display: "none" },
      }}>
        {PAGES.map((p, i) => (
          <Chip
            key={p.id}
            label={p.title}
            size="small"
            onClick={() => setSelectedPageIdx(i)}
            sx={{
              flexShrink: 0,
              height: 30,
              fontSize: 11,
              fontWeight: selectedPageIdx === i ? 700 : 400,
              bgcolor: selectedPageIdx === i ? "#fe2c55" : (isLight ? "#e0e0e0" : "#2a2a2a"),
              color: selectedPageIdx === i ? "#fff" : (isLight ? "#333" : "#aaa"),
              cursor: "pointer",
              "&:hover": { opacity: 0.85 },
            }}
          />
        ))}
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, position: "relative" }}>
        {loading ? (
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "50vh",
            gap: 2,
          }}>
            <CircularProgress sx={{ color: "#fe2c55" }} size={40} />
            <Typography sx={{ fontSize: 13, color: "#888" }}>Loading...</Typography>
            {/* Skeleton shimmer */}
            <Box sx={{ width: "85%", display: "flex", flexDirection: "column", gap: 1.5, mt: 2 }}>
              {[90, 70, 80, 60, 75].map((w, i) => (
                <Box
                  key={i}
                  sx={{
                    height: 14,
                    width: `${w}%`,
                    bgcolor: isLight ? "#e0e0e0" : "#2a2a2a",
                    borderRadius: 1,
                    animation: "pulse 1.5s ease-in-out infinite",
                    "@keyframes pulse": {
                      "0%, 100%": { opacity: 1 },
                      "50%": { opacity: 0.5 },
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        ) : error ? (
          <ErrorContent onRetry={simulateLoad} />
        ) : (
          <>
            {page.type === "shop" && <ShopContent />}
            {page.type === "legal" && <LegalContent title={page.title} />}
            {page.type === "obs" && <OBSContent />}
            {page.type === "oauth" && <OAuthContent navigate={navigate} />}
          </>
        )}
      </Box>
    </Box>
  );
}