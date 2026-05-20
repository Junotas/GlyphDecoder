import { Box, Typography, Button } from "@mui/material";

const examples = ["1079F9554C2E", "003DFD6ACF8C", "107A11111111"];

interface ExampleGlyphButtonsProps {
  onSelect: (glyph: string) => void;
}

const ExampleGlyphButtons = ({ onSelect }: ExampleGlyphButtonsProps) => (
  <Box sx={{ mb: 3 }}>
    <Typography variant="caption" color="text.secondary">
      Examples
    </Typography>
    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
      {examples.map((ex) => (
        <Button
          key={ex}
          size="small"
          variant="outlined"
          onClick={() => onSelect(ex)}
          sx={{ fontFamily: "monospace" }}
        >
          {ex}
        </Button>
      ))}
    </Box>
  </Box>
);

export default ExampleGlyphButtons;