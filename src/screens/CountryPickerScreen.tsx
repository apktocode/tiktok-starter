import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import InputAdornment from "@mui/material/InputAdornment";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import CheckIcon from "@mui/icons-material/Check";

const countries = [
  { name: "Afghanistan", code: "+93", flag: "🇦🇫" },
  { name: "Albania", code: "+355", flag: "🇦🇱" },
  { name: "Algeria", code: "+213", flag: "🇩🇿" },
  { name: "Argentina", code: "+54", flag: "🇦🇷" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Austria", code: "+43", flag: "🇦🇹" },
  { name: "Belgium", code: "+32", flag: "🇧🇪" },
  { name: "Brazil", code: "+55", flag: "🇧🇷" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Chile", code: "+56", flag: "🇨🇱" },
  { name: "China", code: "+86", flag: "🇨🇳" },
  { name: "Colombia", code: "+57", flag: "🇨🇴" },
  { name: "Czech Republic", code: "+420", flag: "🇨🇿" },
  { name: "Denmark", code: "+45", flag: "🇩🇰" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "Finland", code: "+358", flag: "🇫🇮" },
  { name: "France", code: "+33", flag: "🇫🇷" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "Greece", code: "+30", flag: "🇬🇷" },
  { name: "Hong Kong", code: "+852", flag: "🇭🇰" },
  { name: "Hungary", code: "+36", flag: "🇭🇺" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Indonesia", code: "+62", flag: "🇮🇩" },
  { name: "Ireland", code: "+353", flag: "🇮🇪" },
  { name: "Israel", code: "+972", flag: "🇮🇱" },
  { name: "Italy", code: "+39", flag: "🇮🇹" },
  { name: "Japan", code: "+81", flag: "🇯🇵" },
  { name: "Malaysia", code: "+60", flag: "🇲🇾" },
  { name: "Mexico", code: "+52", flag: "🇲🇽" },
  { name: "Netherlands", code: "+31", flag: "🇳🇱" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" },
  { name: "Nigeria", code: "+234", flag: "🇳🇬" },
  { name: "Norway", code: "+47", flag: "🇳🇴" },
  { name: "Pakistan", code: "+92", flag: "🇵🇰" },
  { name: "Philippines", code: "+63", flag: "🇵🇭" },
  { name: "Poland", code: "+48", flag: "🇵🇱" },
  { name: "Portugal", code: "+351", flag: "🇵🇹" },
  { name: "Romania", code: "+40", flag: "🇷🇴" },
  { name: "Russia", code: "+7", flag: "🇷🇺" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "South Korea", code: "+82", flag: "🇰🇷" },
  { name: "Spain", code: "+34", flag: "🇪🇸" },
  { name: "Sweden", code: "+46", flag: "🇸🇪" },
  { name: "Switzerland", code: "+41", flag: "🇨🇭" },
  { name: "Taiwan", code: "+886", flag: "🇹🇼" },
  { name: "Thailand", code: "+66", flag: "🇹🇭" },
  { name: "Turkey", code: "+90", flag: "🇹🇷" },
  { name: "Ukraine", code: "+380", flag: "🇺🇦" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "United States", code: "+1", flag: "🇺🇸" },
  { name: "Vietnam", code: "+84", flag: "🇻🇳" },
];

function getGroupedCountries(list: typeof countries) {
  const groups: Record<string, typeof countries> = {};
  list.forEach((c) => {
    const letter = c.name[0].toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(c);
  });
  return groups;
}

export default function CountryPickerScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("United States");

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.includes(search)
  );

  const grouped = getGroupedCountries(filtered);
  const sortedKeys = Object.keys(grouped).sort();

  const handleSelect = (countryName: string) => {
    setSelected(countryName);
    setTimeout(() => navigate("LoginScreen"), 150);
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100dvh",
        background: "#121212",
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
          pt: 2,
          pb: 1,
          minHeight: 56,
        }}
      >
        <IconButton
          onClick={() => navigate("LoginScreen")}
          sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography
          sx={{
            color: "#fff",
            fontSize: 17,
            fontWeight: 700,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            flex: 1,
            textAlign: "center",
            mr: 5.5,
          }}
        >
          Select country/region
        </Typography>
      </Box>

      {/* Search Bar */}
      <Box sx={{ px: 2, py: 1 }}>
        <TextField
          fullWidth
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "rgba(255,255,255,0.4)", fontSize: 20 }} />
              </InputAdornment>
            ),
            style: { color: "#fff", fontSize: 15, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              background: "rgba(255,255,255,0.08)",
              "& fieldset": { border: "none" },
              "&:hover fieldset": { border: "none" },
              "&.Mui-focused fieldset": { border: "none" },
            },
            "& .MuiInputBase-input::placeholder": {
              color: "rgba(255,255,255,0.35)",
            },
          }}
        />
      </Box>

      {/* Country List */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {sortedKeys.length === 0 ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              pt: 8,
              gap: 1,
            }}
          >
            <Typography sx={{ fontSize: 40 }}>🔍</Typography>
            <Typography
              sx={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 15,
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              }}
            >
              No results found
            </Typography>
          </Box>
        ) : (
          <List disablePadding>
            {sortedKeys.map((letter) => (
              <Box key={letter}>
                {/* Section Header */}
                <Box
                  sx={{
                    px: 3,
                    py: 0.75,
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.4)",
                      fontSize: 12,
                      fontWeight: 600,
                      fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {letter}
                  </Typography>
                </Box>

                {grouped[letter].map((country, idx) => (
                  <Box key={country.name}>
                    <ListItem
                      onClick={() => handleSelect(country.name)}
                      sx={{
                        px: 3,
                        py: 0,
                        minHeight: 56,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        cursor: "pointer",
                        background: selected === country.name ? "rgba(254,44,85,0.08)" : "transparent",
                        "&:active": { background: "rgba(255,255,255,0.05)" },
                      }}
                    >
                      <Typography sx={{ fontSize: 22, flexShrink: 0 }}>{country.flag}</Typography>
                      <Typography
                        sx={{
                          color: "#fff",
                          fontSize: 15,
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                          flex: 1,
                        }}
                      >
                        {country.name}
                      </Typography>
                      {selected === country.name && (
                        <CheckIcon sx={{ color: "#FE2C55", fontSize: 20 }} />
                      )}
                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.4)",
                          fontSize: 14,
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                          flexShrink: 0,
                        }}
                      >
                        {country.code}
                      </Typography>
                    </ListItem>
                    {idx < grouped[letter].length - 1 && (
                      <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", ml: 3 }} />
                    )}
                  </Box>
                ))}
              </Box>
            ))}
          </List>
        )}
      </Box>
    </Box>
  );
}