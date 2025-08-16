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

const youtubeData = Array.from({ length: 16 }, (_, i) => ({
  youtube_id: `YT${i + 1}`,
  influencer_id: `INF${i + 1}`,
  channel_name: `Channel ${i + 1}`,
  channel_url: `https://youtube.com/channel/${i + 1}`,
  subscribers: `${(Math.random() * 5 + 1).toFixed(2)}M`,
  average_views: `${(Math.random() * 500 + 50).toFixed(0)}K`,
  average_comments: Math.floor(Math.random() * 5000),
  average_likes: Math.floor(Math.random() * 20000),
  engagement_rate: `${(Math.random() * 5).toFixed(2)}%`,
  total_videos: Math.floor(Math.random() * 500),
  total_views: `${(Math.random() * 100 + 10).toFixed(2)}M`,
  average_posting_days: Math.floor(Math.random() * 10) + 1,
  cpv: `$${(Math.random() * 2 + 0.5).toFixed(2)}`,
  price_per_video: `$${(Math.random() * 2000 + 500).toFixed(2)}`,
  last_updated_date: `2025-08-${String(i + 1).padStart(2, "0")}`,
  top_posts_links: [`https://youtube.com/watch?v=video${i + 1}`],
}));

const instagramData = Array.from({ length: 16 }, (_, i) => ({
  instagram_id: `IG${i + 1}`,
  influencer_id: `INF${i + 1}`,
  username: `user_${i + 1}`,
  profile_url: `https://instagram.com/user_${i + 1}`,
  followers: `${(Math.random() * 2 + 0.5).toFixed(2)}M`,
  following: Math.floor(Math.random() * 1000),
  total_posts: Math.floor(Math.random() * 1000),
  average_likes: Math.floor(Math.random() * 20000),
  average_comments: Math.floor(Math.random() * 5000),
  engagement_rate: `${(Math.random() * 5).toFixed(2)}%`,
  price_per_post: `$${(Math.random() * 1500 + 300).toFixed(2)}`,
  last_updated_date: `2025-08-${String(i + 1).padStart(2, "0")}`,
  top_posts_links: [`https://instagram.com/p/post${i + 1}`],
}));

// ✅ New Facebook Data
const facebookData = Array.from({ length: 16 }, (_, i) => ({
  facebook_id: `FB${i + 1}`,
  influencer_id: `INF${i + 1}`,
  page_name: `FB_Page_${i + 1}`,
  page_url: `https://facebook.com/page_${i + 1}`,
  followers: `${(Math.random() * 3 + 0.5).toFixed(2)}M`,
  average_likes: Math.floor(Math.random() * 15000),
  average_comments: Math.floor(Math.random() * 4000),
  engagement_rate: `${(Math.random() * 5).toFixed(2)}%`,
  total_posts: Math.floor(Math.random() * 800),
  price_per_post: `$${(Math.random() * 1200 + 300).toFixed(2)}`,
  last_updated_date: `2025-08-${String(i + 1).padStart(2, "0")}`,
  top_posts_links: [`https://facebook.com/post${i + 1}`],
}));

const pageSize = 7;

const ShowingPlatform = () => {
  const [platform, setPlatform] = useState("youtube");
  const [page, setPage] = useState(1);
  const [displayedAccounts, setDisplayedAccounts] = useState([]);

  const dataMap = {
    youtube: youtubeData,
    instagram: instagramData,
    facebook: facebookData, // ✅ Added Facebook
  };

  useEffect(() => {
    const allAccounts = dataMap[platform] || [];
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    setDisplayedAccounts(allAccounts.slice(startIndex, endIndex));
  }, [platform, page]);

  const totalPages = Math.ceil((dataMap[platform]?.length || 0) / pageSize);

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

  const getHeaders = () => {
    if (platform === "youtube") {
      return [
        "youtube_id",
        "influencer_id",
        "channel_name",
        "channel_url",
        "subscribers",
        "average_views",
        "average_comments",
        "average_likes",
        "engagement_rate",
        "total_videos",
        "total_views",
        "average_posting_days",
        "cpv",
        "price_per_video",
        "last_updated_date",
        "top_posts_links",
      ];
    } else if (platform === "instagram") {
      return [
        "instagram_id",
        "influencer_id",
        "username",
        "profile_url",
        "followers",
        "following",
        "total_posts",
        "average_likes",
        "average_comments",
        "engagement_rate",
        "price_per_post",
        "last_updated_date",
        "top_posts_links",
      ];
    } else {
      // ✅ Facebook headers
      return [
        "facebook_id",
        "influencer_id",
        "page_name",
        "page_url",
        "followers",
        "average_likes",
        "average_comments",
        "engagement_rate",
        "total_posts",
        "price_per_post",
        "last_updated_date",
        "top_posts_links",
      ];
    }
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
      <Box sx={{ width: "100%", maxWidth: 1400 }}>
        {/* Header with Dropdown */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h5">Influencer Mapping</Typography>
          <Select value={platform} onChange={handlePlatformChange} sx={{ minWidth: 150 }}>
            <MenuItem value="youtube">YouTube</MenuItem>
            <MenuItem value="instagram">Instagram</MenuItem>
            <MenuItem value="facebook">Facebook</MenuItem> {/* ✅ Added Facebook */}
          </Select>
        </Box>

        {/* Data Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                {getHeaders().map((header) => (
                  <TableCell key={header} sx={{ fontWeight: "bold" }}>
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {displayedAccounts.length > 0 ? (
                displayedAccounts.map((account, idx) => (
                  <TableRow key={idx}>
                    {getHeaders().map((header) => (
                      <TableCell key={header}>
                        {Array.isArray(account[header])
                          ? account[header].join(", ")
                          : account[header]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={getHeaders().length} align="center">
                    No unmapped accounts found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <Box mt={1} display="flex" justifyContent="space-between" alignItems="center">
          <Button variant="contained" disabled={page === 1} onClick={handlePrevPage}>
            Previous
          </Button>
          <Typography>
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

export default ShowingPlatform;
