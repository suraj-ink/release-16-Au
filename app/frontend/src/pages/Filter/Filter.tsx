import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  FormControl,
  Select,
  MenuItem,
  Button,
  useMediaQuery,
  useTheme,
  Checkbox,
  Drawer,
  FormLabel,
  Slider,
  Chip,
  Stack,
} from "@mui/material";

export default function Filter() {
  const [platform, setPlatform] = useState("");
  const [country, setCountry] = useState("");
  const [language, setLanguage] = useState("");
  const [category, setCategory] = useState("");
  const [resultMessage, setResultMessage] = useState(null);
  const [ageRange, setAgeRange] = useState([18, 30]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [gender, setGender] = useState("Male");
  const [emailChecked, setEmailChecked] = useState(true);
  const [priceRange, setPriceRange] = useState([100, 1000]);
  const [subsRange, setSubsRange] = useState([4000, 10000000]);
  const [tier, setTier] = useState("Tier 1");

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const formatSubs = (value) => {
    if (value >= 1000000) return (value / 1000000).toFixed(0) + "M";
    if (value >= 1000) return (value / 1000).toFixed(0) + "K";
    return value;
  };

  const handleSubmit = () => {
    // Only collect the values
    setResultMessage([
      platform || "__",
      country || "__",
      language || "__",
      category || "__",
      gender || "__",
      `${ageRange[0]} - ${ageRange[1]}`,
       `Gmail   : ${emailChecked ? "Yes" : "No"}`,
      `$${priceRange[0]} - $${priceRange[1]}`,
      `${formatSubs(subsRange[0])} - ${formatSubs(subsRange[1])}`,
      tier || "__",
    ]);
    setDrawerOpen(false);
  };

  const formControlStyle = {
    minWidth: isMobile ? "100%" : 150,
    borderRadius: 1,
    minHeight: 30,
  };

  const drawerContent = (
    <Box sx={{ width: isMobile ? 250 : 320, p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Advanced Filters
      </Typography>

      {/* Gender */}
      <FormLabel>Gender</FormLabel>
      <FormControl fullWidth size="small" sx={{ mt: 1 }}>
        <Select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          displayEmpty
          renderValue={(selected) =>
            !selected ? <em>Select Gender</em> : selected
          }
        >
          <MenuItem value="Male">Male</MenuItem>
          <MenuItem value="Female">Female</MenuItem>
        </Select>
      </FormControl>

      {/* Tier */}
      <Box sx={{ mt: 2 }}>
        <FormLabel>Tier</FormLabel>
        <FormControl fullWidth size="small" sx={{ mt: 1 }}>
          <Select
            value={tier}
            onChange={(e) => setTier(e.target.value)}
            displayEmpty
            renderValue={(selected) =>
              !selected ? <em>Select Tier</em> : selected
            }
          >
            <MenuItem value="Tier 1">Tier 1</MenuItem>
            <MenuItem value="Tier 2">Tier 2</MenuItem>
            <MenuItem value="Tier 3">Tier 3</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Email */}
      <Box sx={{ mt: 2 }}>
        <Checkbox
          checked={emailChecked}
          onChange={(e) => setEmailChecked(e.target.checked)}
        />
        Email
      </Box>

      {/* Age Range */}
      <Box sx={{ mt: 2 }}>
        <FormLabel>Age Range</FormLabel>
        <Slider
          value={ageRange}
          onChange={(e, newValue) => setAgeRange(newValue)}
          valueLabelDisplay="auto"
          min={0}
          max={120}
        />
        <Typography variant="body2">
          From {ageRange[0]} to {ageRange[1]} years
        </Typography>
      </Box>

      {/* Price Range */}
      <Box sx={{ mt: 2 }}>
        <FormLabel>Price Range</FormLabel>
        <Slider
          value={priceRange}
          onChange={(e, newValue) => setPriceRange(newValue)}
          valueLabelDisplay="auto"
          min={0}
          max={5000}
          step={50}
        />
        <Typography variant="body2">
          ${priceRange[0]} - ${priceRange[1]}
        </Typography>
      </Box>

      {/* Subscriber Range */}
      <Box sx={{ mt: 3 }}>
        <FormLabel>Subscriber Range</FormLabel>
        <Slider
          value={subsRange}
          onChange={(e, newValue) => setSubsRange(newValue)}
          valueLabelDisplay="auto"
          min={1000}
          max={100000000}
          step={1000}
          valueLabelFormat={formatSubs}
        />
        <Typography variant="body2">
          {formatSubs(subsRange[0])} - {formatSubs(subsRange[1])} subscribers
        </Typography>
      </Box>

      <Box mt={3}>
        <Button variant="contained" fullWidth onClick={handleSubmit}>
          Submit
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar position="static" sx={{ background: "#1976d2" }}>
        <Toolbar
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
            py: 1,
          }}
        >
          <Box
            display="flex"
            flexDirection={isMobile ? "column" : "row"}
            justifyContent="center"
            alignItems="center"
            gap={1}
            flexWrap="wrap"
          >
            <FormControl sx={formControlStyle} size="small">
              <Select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                displayEmpty
                renderValue={(selected) =>
                  !selected ? <em>Platform</em> : selected
                }
              >
                <MenuItem value="All">All</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={formControlStyle} size="small">
              <Select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                displayEmpty
                renderValue={(selected) =>
                  !selected ? <em>Country</em> : selected
                }
              >
                <MenuItem value="Australia">Australia</MenuItem>
                <MenuItem value="Bangladesh">Bangladesh</MenuItem>
                <MenuItem value="Bhutan">Bhutan</MenuItem>
                <MenuItem value="Brazil">Brazil</MenuItem>
                <MenuItem value="Pakistan">Pakistan</MenuItem>
                <MenuItem value="Sri Lanka">Sri Lanka</MenuItem>
                <MenuItem value="China">China</MenuItem>
                <MenuItem value="Maldives">Maldives</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={formControlStyle} size="small">
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                displayEmpty
                renderValue={(selected) =>
                  !selected ? <em>Language</em> : selected
                }
              >
                <MenuItem value="English">English</MenuItem>
                <MenuItem value="Hindi">Hindi</MenuItem>
                <MenuItem value="Spanish">Spanish</MenuItem>
                <MenuItem value="French">French</MenuItem>
                <MenuItem value="Mandarin">Mandarin</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={formControlStyle} size="small">
              <Select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                displayEmpty
                renderValue={(selected) =>
                  !selected ? <em>Category</em> : selected
                }
              >
                <MenuItem value="Technology">Technology</MenuItem>
                <MenuItem value="Fashion">Fashion</MenuItem>
                <MenuItem value="Food">Food</MenuItem>
                <MenuItem value="Travel">Travel</MenuItem>
                <MenuItem value="Health">Health</MenuItem>
              </Select>
            </FormControl>

          {!drawerOpen && (
    <Button variant="contained" onClick={handleSubmit}>
      Submit
    </Button>
  )}
            <Button variant="contained" onClick={() => setDrawerOpen(true)}>
              Advance
            </Button>
          </Box>

          {/* Chips Instead of Table */}
          {resultMessage && (
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              justifyContent="center"
              sx={{ mt: 1 }}
            >
              {resultMessage.map((value, index) => (
                <Chip key={index} label={value} />
              ))}
            </Stack>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
