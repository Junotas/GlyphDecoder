import { Box, Typography } from "@mui/material";

const GlyphDecoderHeader = () => (
  <Box sx={{ p: 4, bgcolor: "primary.main", color: "primary.contrastText" }}>
    <Typography variant="h4" fontWeight={700}>
      Glyph → Universe Address
    </Typography>
    <Typography variant="body2" sx={{ opacity: 0.85 }}>
      Decode No Man's Sky portal glyphs
    </Typography>
  </Box>
);

export default GlyphDecoderHeader;