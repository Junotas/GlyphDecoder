import { Box, TextField, Link } from "@mui/material";

interface GalaxyIndexInputProps {
  value: number;
  onChange: (value: number) => void;
}

const GalaxyIndexInput = ({ value, onChange }: GalaxyIndexInputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = Number(e.target.value);
    if (e.target.value === "") {
      onChange(0);
    } else if (num >= 0 && num <= 255) {
      onChange(num);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        type="number"
        label="Galaxy / Reality Index"
        value={value}
        onChange={handleChange}
        helperText="Enter a number between 0 and 255.
        This corresponds to the galaxy index in NMS (0 = Euclid, 1 = Hilbert, 2 = Calypso etc.)"
        slotProps={{ htmlInput: { min: 0, max: 255 } }}
      />
      <Box sx={{ mt: 1, display: "flex", alignItems: "center", gap: 0.5 }}>
        <Link
          href="https://nomanssky.fandom.com/wiki/Galaxy_(Atlas)#Known_Positive_Galaxies"
          target="_blank"
          rel="noopener noreferrer"
          variant="caption"
          sx={{ textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
        >
          Complete list of 256 known galaxies on NMS Wiki
        </Link>
      </Box>
    </Box>
  );
};

export default GalaxyIndexInput;