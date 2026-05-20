import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  Paper,
  Divider,
  Link,
} from "@mui/material";

interface GalacticAddress {
  VoxelX: number;
  VoxelY: number;
  VoxelZ: number;
  SolarSystemIndex: number;
  PlanetIndex: number;
}

interface UniverseData {
  RealityIndex: number;
  GalacticAddress: GalacticAddress;
}

/**
 * Decodes a 12-glyph NMS portal address into a universe address.
 *
 * Portal glyph layout (left → right): P SSS YY ZZZ XXX
 *   [0]      PlanetIndex        (1 hex digit,  0–F)
 *   [1–3]    SolarSystemIndex   (3 hex digits, 0–FFF)
 *   [4–5]    VoxelY raw         (2 hex digits, 0–FE, center = 0x81)
 *   [6–8]    VoxelZ raw         (3 hex digits, 0–FFE, center = 0x801)
 *   [9–11]   VoxelX raw         (3 hex digits, 0–FFE, center = 0x801)
 *
 * Portal glyphs use galactic center as (0,0,0); internal VoxelCoords
 * use a corner origin, so we subtract the centre offsets.
 */
function decodeGlyphs(
  glyphString: string,
  realityIndex: number,
): UniverseData | null {
  const clean = glyphString.trim().toUpperCase();
  if (!/^[0-9A-F]{12}$/.test(clean)) return null;

  const planetIndex = parseInt(clean[0], 16);
  const solarSystemIndex = parseInt(clean.slice(1, 4), 16);
  const voxelY_raw = parseInt(clean.slice(4, 6), 16);
  const voxelZ_raw = parseInt(clean.slice(6, 9), 16);
  const voxelX_raw = parseInt(clean.slice(9, 12), 16);

  // Offsets verified empirically: X wraps at 0x1000, Y at 0x100, Z is unsigned
  const voxelX = voxelX_raw >= 0x800 ? voxelX_raw - 0x1000 : voxelX_raw;
  const voxelY = voxelY_raw >= 0x80 ? voxelY_raw - 0x100 : voxelY_raw;
  const voxelZ = voxelZ_raw >= 0x800 ? voxelZ_raw - 0x1000 : voxelZ_raw;

  return {
    RealityIndex: realityIndex,
    GalacticAddress: {
      VoxelX: voxelX,
      VoxelY: voxelY,
      VoxelZ: voxelZ,
      SolarSystemIndex: solarSystemIndex,
      PlanetIndex: planetIndex,
    },
  };
}

const GlyphDecoder = () => {
  const [glyphInput, setGlyphInput] = useState("1079F9554C2E");
  const [realityIndex, setRealityIndex] = useState(2);
  const [result, setResult] = useState<UniverseData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRealityIndexChange = (value: string) => {
    const num = Number(value);
    if (value === "") {
      setRealityIndex(0);
    } else if (num >= 0 && num <= 255) {
      setRealityIndex(num);
    }
  };

  const handleDecode = () => {
    setError(null);
    const decoded = decodeGlyphs(glyphInput, realityIndex);
    if (!decoded) {
      setResult(null);
      setError("Invalid glyph sequence (must be 12 hex characters)");
      return;
    }
    setResult(decoded);
  };

  const handleExample = (ex: string) => {
    setGlyphInput(ex);
    const decoded = decodeGlyphs(ex, realityIndex);
    if (!decoded) {
      setError("Invalid example");
      setResult(null);
      return;
    }
    setError(null);
    setResult(decoded);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "100%",
          maxWidth: 800,
          borderRadius: 4,
          overflow: "hidden",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{ p: 4, bgcolor: "primary.main", color: "primary.contrastText" }}
        >
          <Typography variant="h4" fontWeight={700}>
            Glyph → Universe Address
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Decode No Man's Sky portal glyphs
          </Typography>
        </Box>

        {/* CONTENT */}
        <Box sx={{ p: 4 }}>
          {/* GALAXY INDEX FIELD WITH CLEAR GUIDANCE */}
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              type="number"
              label="Galaxy / Reality Index"
              value={realityIndex}
              onChange={(e) => handleRealityIndexChange(e.target.value)}
              helperText="Enter a number between 0 and 255.
              This corresponds to the galaxy index in NMS (0 = Euclid, 1 = Hilbert, 2 = Calypso etc.)"
              slotProps={{
                htmlInput: {
                  min: 0,
                  max: 255,
                },
              }}
            />
            <Box
              sx={{ mt: 1, display: "flex", alignItems: "center", gap: 0.5 }}
            >
              <Link
                href="https://nomanssky.fandom.com/wiki/Galaxy_(Atlas)#Known_Positive_Galaxies"
                target="_blank"
                rel="noopener noreferrer"
                variant="caption"
                sx={{
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Complete list of 256 known galaxies on NMS Wiki
              </Link>
            </Box>
          </Box>

          <TextField
            fullWidth
            label="Glyph Sequence"
            value={glyphInput}
            onChange={(e) =>
              setGlyphInput(
                e.target.value.toUpperCase().replace(/[^0-9A-F]/g, ""),
              )
            }
            helperText="12 hexadecimal characters — layout: P·SSS·YY·ZZZ·XXX"
            sx={{ mb: 3 }}
            slotProps={{
              htmlInput: {
                style: { fontFamily: "monospace", letterSpacing: 2 },
              },
            }}
          />

          <Button
            fullWidth
            variant="contained"
            onClick={handleDecode}
            sx={{ mb: 3 }}
          >
            Decode Glyphs
          </Button>

          {/* EXAMPLES */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Examples
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
              {["1079F9554C2E", "003DFD6ACF8C", "107A11111111"].map((ex) => (
                <Button
                  key={ex}
                  size="small"
                  variant="outlined"
                  onClick={() => handleExample(ex)}
                  sx={{ fontFamily: "monospace" }}
                >
                  {ex}
                </Button>
              ))}
            </Box>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {result && (
            <Paper
              variant="outlined"
              sx={{ mt: 2, bgcolor: "background.default" }}
            >
              <Box
                sx={{ p: 2, display: "flex", justifyContent: "space-between" }}
              >
                <Typography variant="subtitle2" color="primary.main">
                  Universe Address
                </Typography>
                <Button
                  size="small"
                  onClick={() =>
                    navigator.clipboard.writeText(
                      JSON.stringify(result, null, 2),
                    )
                  }
                >
                  Copy
                </Button>
              </Box>
              <Divider />
              <Box
                component="pre"
                sx={{
                  p: 2,
                  m: 0,
                  fontFamily: "monospace",
                  color: "text.primary",
                  overflowX: "auto",
                }}
              >
                {JSON.stringify(result, null, 2)}
              </Box>
            </Paper>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export const Route = createFileRoute("/GlyphDecoder")({
  component: GlyphDecoder,
});

export default GlyphDecoder;
