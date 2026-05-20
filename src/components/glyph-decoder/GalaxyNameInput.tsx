import { Autocomplete, TextField, Box, Link } from "@mui/material";
import { GALAXY_NAMES } from "../../data/galaxies";

interface GalaxyNameInputProps {
  value: number;          // reality index (0–255)
  onChange: (index: number) => void;
}

const GalaxyNameInput = ({ value, onChange }: GalaxyNameInputProps) => {
  // The name that corresponds to the current index
  const selectedName = GALAXY_NAMES[value] ?? "";

  return (
    <Box sx={{ mb: 3 }}>
      <Autocomplete
        options={GALAXY_NAMES}
        value={selectedName}
        onChange={(_, newValue) => {
          if (newValue) {
            const idx = GALAXY_NAMES.indexOf(newValue);
            if (idx !== -1) onChange(idx);
          }
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Galaxy / Reality"
            helperText="Start typing a galaxy name (e.g. Calypso)"
          />
        )}
        // Prevent creation of invalid entries
        freeSolo={false}
        disableClearable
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

export default GalaxyNameInput;