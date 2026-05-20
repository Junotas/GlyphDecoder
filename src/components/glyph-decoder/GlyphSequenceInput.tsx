import { TextField } from "@mui/material";

interface GlyphSequenceInputProps {
  value: string;
  onChange: (value: string) => void;
}

const GlyphSequenceInput = ({ value, onChange }: GlyphSequenceInputProps) => (
  <TextField
    fullWidth
    label="Glyph Sequence"
    value={value}
    onChange={(e) =>
      onChange(e.target.value.toUpperCase().replace(/[^0-9A-F]/g, ""))
    }
    sx={{ mb: 3 }}
    slotProps={{
      htmlInput: { style: { fontFamily: "monospace", letterSpacing: 2 } },
    }}
  />
);

export default GlyphSequenceInput;