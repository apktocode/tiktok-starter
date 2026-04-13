import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import InputBase from "@mui/material/InputBase";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Paper from "@mui/material/Paper";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TagIcon from "@mui/icons-material/Tag";
import PersonIcon from "@mui/icons-material/Person";

const RECENT_SEARCHES = ["charli damelio dance", "cooking hacks", "BTS concert"];

const TRENDING_SEARCHES = [
  { text: "#SummerVibes", category: "Hashtag" },
  { text: "Gordon Ramsay recipe", category: "in Videos" },
  { text: "skateboarding tricks", category: "Trending" },
  { text: "BeachDay 2024", category: "Trending" },
  { text: "#FoodTok", category: "Hashtag" },
  { text: "dance challenge 2024", category: "Trending" },
  { text: "DIY home decor", category: "in Videos" },
  { text: "makeup tutorial", category: "Trending" },
];

const LATEST_SEARCHES = [
  { text: "morning routine aesthetic", category: "Trending" },
  { text: "#NightRoutine", category: "Hashtag" },
  { text: "productivity hacks 2024", category: "in Videos" },
  { text: "coffee latte art", category: "Trending" },
  { text: "street food NYC", category: "in Videos" },
  { text: "#StudyWithMe", category: "Hashtag" },
];

const TRENDING_HASHTAG_CHIPS = [
  "#TikTok", "#FoodTok", "#SummerVibes", "#Dance", "#Gaming", "#DIY", "#BeachDay", "#Comedy"
];

const AUTOCOMPLETE_SUGGESTIONS: Record<string, Array<{ text: string; category: string; type: "search" | "account" | "hashtag"; avatar?: string; extra?: string }>> = {
  cook: [
    { text: "cooking hacks", category: "in Videos", type: "search" },
    { text: "cooking with kids", category: "Trending", type: "search" },
    { text: "cook with me", category: "in Videos", type: "search" },
    { text: "cookingwithshereen", category: "Account — 2.1M followers", type: "account", avatar: "https://picsum.photos/seed/shereen/40/40" },
    { text: "#CookingTips", category: "Hashtag — 800M videos", type: "hashtag" },
  ],
  char: [
    { text: "charli damelio dance", category: "Trending", type: "search" },
    { text: "charcoal face mask", category: "in Videos", type: "search" },
    { text: "charlidamelio", category: "Account — 153M followers", type: "account", avatar: "https://picsum.photos/seed/charli/40/40" },
  ],
  dan: [
    { text: "dance challenge 2024", category: "Trending", type: "search" },
    { text: "dance tutorial beginner", category: "in Videos", type: "search" },
    { text: "dangerous dance move", category: "in Videos", type: "search" },
    { text: "#DanceChallenge", category: "Hashtag — 2.1B videos", type: "hashtag" },
  ],
};

export default function SearchScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState(RECENT_SEARCHES);
  const [trendingTab, setTrendingTab] = useState(0);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const getSuggestions = () => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    for (const key of Object.keys(AUTOCOMPLETE_SUGGESTIONS)) {
      if (q.startsWith(key) || key.startsWith(q.slice(0, 3))) {
        return AUTOCOMPLETE_SUGGESTIONS[key] || [];
      }
    }
    return [
      { text: query + " trending", category: "Trending", type: "search" as const },
      { text: query + " tutorial", category: "in Videos", type: "search" as const },
      { text: "#" + query.replace(/\s+/g, ""), category: "Hashtag", type: "hashtag" as const },
    ];
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setShowAutocomplete(val.length > 0);
    setSubmitted(false);
  };

  const handleSubmit = (q?: string) => {
    const searchQuery = q ?? query;
    if (!searchQuery.trim()) return;
    if (!recentSearches.includes(searchQuery)) {
      setRecentSearches((prev) => [searchQuery, ...prev.slice(0, 4)]);
    }
    setQuery(searchQuery);
    setShowAutocomplete(false);
    setSubmitted(true);
    navigate("SearchScreen");
  };

  const handleRemoveRecent = (term: string) => {
    setRecentSearches((prev) => prev.filter((r) => r !== term));
  };

  const handleSuggestionTap = (s: { text: string; type: string }) => {
    if (s.type === "account") {
      navigate("ProfileScreen");
    } else {
      handleSubmit(s.text);
    }
  };

  const suggestions = getSuggestions();
  const trendingItems = trendingTab === 0 ? TRENDING_SEARCHES : LATEST_SEARCHES;

  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: "background.default", overflow: "hidden" }}>
      {/* Top Search Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          py: 1,
          gap: 1,
          bgcolor: "background.default",
          borderBottom: "1px solid",
          borderColor: "divider",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <IconButton
          onClick={() => navigate("HomeScreen")}
          sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            bgcolor: alpha("#fff", 0.1),
            borderRadius: 2,
            px: 1.5,
            minHeight: 44,
          }}
        >
          <SearchIcon sx={{ color: "text.secondary", mr: 1, fontSize: 20, flexShrink: 0 }} />
          <InputBase
            inputRef={inputRef}
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Search for an account to mention"
            sx={{ flex: 1, color: "text.primary", fontSize: "0.9rem" }}
          />
          {query.length > 0 && (
            <IconButton
              size="small"
              onClick={() => { setQuery(""); setShowAutocomplete(false); setSubmitted(false); }}
              sx={{ color: "text.secondary", p: 0.25, minWidth: 32, minHeight: 32 }}
            >
              <CloseIcon sx={{ fontSize: 18 }} />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* Autocomplete Overlay */}
      {showAutocomplete && suggestions.length > 0 && (
        <Box sx={{ flex: 1, overflow: "auto" }}>
          {suggestions.map((s, i) => (
            <Box key={i}>
              <ListItem
                onClick={() => handleSuggestionTap(s)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: 2,
                  py: 1,
                  cursor: "pointer",
                  minHeight: 56,
                  "&:hover": { bgcolor: alpha("#fff", 0.05) },
                }}
              >
                {s.type === "account" ? (
                  <Avatar src={s.avatar} sx={{ width: 36, height: 36 }}>
                    <PersonIcon sx={{ fontSize: 20 }} />
                  </Avatar>
                ) : s.type === "hashtag" ? (
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: alpha("#fff", 0.1),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <TagIcon sx={{ fontSize: 20, color: "text.secondary" }} />
                  </Box>
                ) : (
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: alpha("#fff", 0.1),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <SearchIcon sx={{ fontSize: 20, color: "text.secondary" }} />
                  </Box>
                )}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.primary",
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {s.text}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {s.category}
                  </Typography>
                </Box>
              </ListItem>
              {i < suggestions.length - 1 && <Divider sx={{ borderColor: alpha("#fff", 0.06) }} />}
            </Box>
          ))}
        </Box>
      )}

      {/* Main content (shown when not autocompleting) */}
      {!showAutocomplete && (
        <Box sx={{ flex: 1, overflow: "auto" }}>
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <Box sx={{ px: 2, pt: 2, pb: 1 }}>
              <Typography
                variant="subtitle2"
                sx={{ color: "text.secondary", fontWeight: 600, mb: 1, textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: 1 }}
              >
                Recent
              </Typography>
              {recentSearches.map((term) => (
                <Box
                  key={term}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    py: 1.25,
                    borderBottom: "1px solid",
                    borderColor: alpha("#fff", 0.06),
                    minHeight: 44,
                  }}
                >
                  <Box
                    onClick={() => handleSubmit(term)}
                    sx={{ flex: 1, cursor: "pointer", display: "flex", alignItems: "center", gap: 1.5 }}
                  >
                    <SearchIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                    <Typography variant="body2" sx={{ color: "text.primary" }}>
                      {term}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={() => handleRemoveRecent(term)}
                    sx={{ color: "text.secondary", minWidth: 44, minHeight: 44 }}
                  >
                    <CloseIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </Box>
              ))}
            </Box>
          )}

          {/* Trending Hashtag Chips */}
          <Box sx={{ px: 2, pt: 2, pb: 1 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: "text.secondary", fontWeight: 600, mb: 1.5, textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: 1 }}
            >
              Popular Hashtags
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {TRENDING_HASHTAG_CHIPS.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  onClick={() => handleSubmit(tag)}
                  sx={{
                    bgcolor: alpha("#fe2c55", 0.15),
                    color: "#fe2c55",
                    border: "1px solid",
                    borderColor: alpha("#fe2c55", 0.3),
                    fontWeight: 600,
                    cursor: "pointer",
                    "&:hover": { bgcolor: alpha("#fe2c55", 0.25) },
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Trending / Latest Tabs */}
          <Box sx={{ px: 2, pt: 2 }}>
            <Tabs
              value={trendingTab}
              onChange={(_, v) => setTrendingTab(v)}
              sx={{
                mb: 1.5,
                "& .MuiTabs-indicator": { bgcolor: "#fe2c55", height: 3, borderRadius: 2 },
                "& .MuiTab-root": { color: "text.secondary", minWidth: 80, textTransform: "none", fontWeight: 500 },
                "& .Mui-selected": { color: "text.primary", fontWeight: 700 },
              }}
            >
              <Tab label="Trending" />
              <Tab label="Latest" />
            </Tabs>

            {trendingItems.map((item, i) => (
              <Box
                key={i}
                onClick={() => handleSubmit(item.text)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  py: 1.25,
                  cursor: "pointer",
                  borderBottom: "1px solid",
                  borderColor: alpha("#fff", 0.06),
                  minHeight: 44,
                  "&:hover": { bgcolor: alpha("#fff", 0.03) },
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    bgcolor: alpha("#fff", 0.1),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.category === "Hashtag" ? (
                    <TagIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                  ) : (
                    <TrendingUpIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                  )}
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 500 }}>
                    {item.text}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {item.category}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Bottom Nav spacer */}
      <Box sx={{ height: 80 }} />
    </Box>
  );
}