// @ts-expect-error: Unused variable
import React, { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Typography, useTheme, Box, Paper, Link } from "@mui/material";
import ExploreIcon from "@mui/icons-material/Explore";

export const Route = createFileRoute("/about")({
  component: () => {
    const theme = useTheme();

    return (
      <Box
        className="flex flex-col justify-center items-center min-h-screen"
        sx={{ backgroundColor: theme.palette.background.default, p: 3 }}
      >
        <Paper
          elevation={3}
          sx={{
            maxWidth: 700,
            width: "100%",
            p: 5,
            borderRadius: 4,
            textAlign: "center",
          }}
        >
          <ExploreIcon sx={{ fontSize: 64, color: "primary.main", mb: 2 }} />

          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              color: theme.palette.text.primary,
              mb: 2,
            }}
          >
            Glyph → Universe Address
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: theme.palette.text.secondary,
              mb: 4,
            }}
          >
            Decode No Man's Sky portal glyphs to galactic coordinates
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: theme.palette.text.primary,
              mb: 4,
              maxWidth: "600px",
              mx: "auto",
              lineHeight: 1.8,
            }}
          >
            This tool decodes the 12-glyph sequences used by No Man's Sky
            portals into full universe addresses. Enter any valid portal code
            and instantly get the Voxel X/Y/Z coordinates, Solar System Index,
            Planet Index, and Galaxy number.
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: theme.palette.text.secondary,
              mt: 3,
            }}
          >
            <Link
              href="https://nomanssky.fandom.com/wiki/Galaxy_(Atlas)"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nms galaxy list
            </Link>
          </Typography>
        </Paper>
      </Box>
    );
  },
});
