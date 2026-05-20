// @ts-expect-error: Unused variable
import React from "react";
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
            maxWidth: 750,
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
            How to use the Glyph Decoder
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: theme.palette.text.secondary,
              mb: 4,
            }}
          >
            Convert No Man&apos;s Sky portal glyphs into universe coordinates
          </Typography>

          <Box sx={{ textAlign: "left", maxWidth: 650, mx: "auto" }}>
            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
              This tool is used to translate portal glyph sequences from{" "}
              <strong>No Man&apos;s Sky</strong> into usable universe addresses
              for direct travel and base editing.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
              Step 1: Select the galaxy you want to travel to (0–255). This will
              be the most common mistake, make sure it's the right galaxy!
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
              Step 2: Enter the 12 portal glyphs for the destination system you
              want to travel to.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
              Step 3: The tool will generate a universe address containing Voxel
              X/Y/Z coordinates, Solar System Index, Planet Index, and Galaxy
              ID.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
              Step 4: Copy the generated output.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
              Step 5: Paste it into:
              <br />
              BaseContext &gt; PlayerStateData &gt; UniverseAddress
            </Typography>

            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8 }}>
              Step 6: Save and launch <strong>No Man&apos;s Sky</strong> — you
              will spawn at the decoded location.
            </Typography>
          </Box>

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
              View galaxy reference list
            </Link>
          </Typography>
        </Paper>
      </Box>
    );
  },
});
