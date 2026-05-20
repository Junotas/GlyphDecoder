import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Box, Paper, Button, Alert } from "@mui/material";
import { decodeGlyphs, UniverseData } from "../utils/glyphDecoder";
import GlyphDecoderHeader from "../components/glyph-decoder/GlyphDecoderHeader";
import GalaxyNameInput from "../components/glyph-decoder/GalaxyNameInput"; // ← new
import GlyphSequenceInput from "../components/glyph-decoder/GlyphSequenceInput";
import ExampleGlyphButtons from "../components/glyph-decoder/ExampleGlyphButtons";
import DecodeResult from "../components/glyph-decoder/DecodeResult";

const GlyphDecoderPage = () => {
  const [glyphInput, setGlyphInput] = useState("1079F9554C2E");
  const [realityIndex, setRealityIndex] = useState(2); // still numeric index (0–255)
  const [result, setResult] = useState<UniverseData | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  const handleExampleClick = (glyph: string) => {
    setGlyphInput(glyph);
    const decoded = decodeGlyphs(glyph, realityIndex);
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
        <GlyphDecoderHeader />

        <Box sx={{ p: 4 }}>
          <GalaxyNameInput
            value={realityIndex}
            onChange={setRealityIndex}
          />

          <GlyphSequenceInput
            value={glyphInput}
            onChange={setGlyphInput}
          />

          <Button
            fullWidth
            variant="contained"
            onClick={handleDecode}
            sx={{ mb: 3 }}
          >
            Decode Glyphs
          </Button>

          <ExampleGlyphButtons onSelect={handleExampleClick} />

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {result && <DecodeResult data={result} />}
        </Box>
      </Paper>
    </Box>
  );
};

export const Route = createFileRoute("/GlyphDecoder")({
  component: GlyphDecoderPage,
});

export default GlyphDecoderPage;