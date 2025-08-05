// Footer.tsx
import React from "react";
import {
  Box,
  Typography,
  IconButton,
  Grid,
  Divider,
  InputBase,
  Paper,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { Facebook, Twitter, Instagram, Google } from "@mui/icons-material";

const Footer: React.FC = () => {
  return (
    <Box
      sx={{
        // bgcolor: "primary.main",
        // color: "primary.contrastText",
        boxShadow:
          "0 2px 4px 0 rgba(76, 12, 180, 0.6), 0 3px 10px 0 rgba(132, 14, 179, 0.7);",
        width: "100%",
      }}
    >
      <Grid
        container
        spacing={4}
        sx={{
          padding: "2rem 3rem",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="subtitle1" fontWeight={"bold"}>
            About Company
          </Typography>
          <Typography variant="body2">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti.
          </Typography>
          <Typography variant="body2">
            Blanditiis praesentium voluptatum deleniti atque corrupti quos
            dolores et quas molestias.
          </Typography>
          <Box sx={{ mt: 2 }}>
            <IconButton color="inherit">
              <Facebook />
            </IconButton>
            <IconButton color="inherit">
              <Twitter />
            </IconButton>
            <IconButton color="inherit">
              <Instagram />
            </IconButton>
            <IconButton color="inherit">
              <Google />
            </IconButton>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="subtitle1" fontWeight={"bold"}>
            Subscribe Email
          </Typography>
          <Paper
            component="form"
            sx={{
              p: "2px 4px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder="Email Address"
              inputProps={{ "aria-label": "email address" }}
            />
            <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
            <IconButton
              type="button"
              sx={{ p: "10px" }}
              color="primary"
              aria-label="email"
            >
              <EmailOutlinedIcon />
            </IconButton>
          </Paper>
          <Typography variant="body2" sx={{ mt: 2 }}>
            📍 Warsaw, 00-967, Poland
          </Typography>
          <Typography variant="body2">✉️ contact@example.com</Typography>
          <Typography variant="body2">📞 +48 234 567 88</Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="subtitle1" fontWeight={"bold"} pl={2}>
            Opening Hours
          </Typography>
          <Box sx={{ padding: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <Typography variant="body2">Mon - Thu</Typography>
              <Typography variant="body2">8am - 9pm</Typography>
            </Box>
            <Divider orientation="horizontal" flexItem />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 2,
                mb: 1,
              }}
            >
              <Typography variant="body2">Fri - Sat</Typography>
              <Typography variant="body2">8am - 1pm</Typography>
            </Box>
            <Divider orientation="horizontal" flexItem />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 2,
                mb: 1,
              }}
            >
              <Typography variant="body2">Sunday</Typography>
              <Typography variant="body2">8am - 10am</Typography>
            </Box>
            <Divider orientation="horizontal" flexItem />
          </Box>
        </Grid>
      </Grid>
      <Divider orientation="horizontal" flexItem />

      <Typography variant="body2" align="center" sx={{ mt: 2, mb: 2 }}>
        © 2025 Copyright: Inkrevenue.com
      </Typography>
    </Box>
  );
};

export default Footer;
