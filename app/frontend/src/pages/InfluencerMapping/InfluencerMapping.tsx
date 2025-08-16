import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

const dummyData = {
  youtube: [
    { id: 1, name: "Tech Review Channel" },
    { id: 2, name: "Daily Vlogs" },
    { id: 3, name: "Gaming Highlights" },
  ],
  instagram: [
    { id: 1, username: "fashion_guru" },
    { id: 2, username: "travel_diaries" },
    { id: 3, username: "foodie_life" },
  ],
};

const pageSize = 2;

const InfluencerMapping = () => {
  const [platform, setPlatform] = useState("youtube");
  const [page, setPage] = useState(1);
  const [displayedAccounts, setDisplayedAccounts] = useState([]);

  useEffect(() => {
    const allAccounts = dummyData[platform] || [];
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    setDisplayedAccounts(allAccounts.slice(startIndex, endIndex));
  }, [platform, page]);

  const totalPages = Math.ceil((dummyData[platform]?.length || 0) / pageSize);

  const handlePlatformChange = (event) => {
    setPlatform(event.target.value);
    setPage(1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };
  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "100vh",
        paddingTop: 1,
        boxSizing: "border-box",
      }}
    >
      <Box sx={{   width: "90%", maxWidth: 600 }}>
        <Typography variant="h4" mb={2}>
          Influencer Mapping
        </Typography>

        <Select value={platform} onChange={handlePlatformChange} sx={{ mb: 1, minWidth: 100 }}>
          <MenuItem value="youtube">YouTube</MenuItem>
          <MenuItem value="instagram">Instagram</MenuItem>
        </Select>

        <TableContainer component={Paper} sx={{ maxWidth: 600 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>{platform === "youtube" ? "Channel Name" : "Username"}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {displayedAccounts.length > 0 ? (
                displayedAccounts.map((account) => (
                  <TableRow key={account.id}>
                    <TableCell>{account.id}</TableCell>
                    <TableCell>{account.name || account.username}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} align="center">
                    No unmapped accounts found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box mt={1} display="flex" justifyContent="space-between" maxWidth={600}>
          <Button variant="contained" disabled={page === 1} onClick={handlePrevPage}>
            Previous
          </Button>
          <Typography variant="body1" align="center" sx={{ lineHeight: "36px" }}>
            Page {page} of {totalPages}
          </Typography>
          <Button variant="contained" disabled={page === totalPages} onClick={handleNextPage}>
            Next
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default InfluencerMapping;