import { Paper, Box, Typography, Button, Divider } from "@mui/material";
import { UniverseData } from "../../utils/glyphDecoder";

interface DecodeResultProps {
  data: UniverseData;
}

const DecodeResult = ({ data }: DecodeResultProps) => (
  <Paper variant="outlined" sx={{ mt: 2, bgcolor: "background.default" }}>
    <Box sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
      <Typography variant="subtitle2" color="primary.main">
        Universe Address!
      </Typography>
      <Button
        size="small"
        onClick={() =>
          navigator.clipboard.writeText(JSON.stringify(data, null, 2))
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
      {JSON.stringify(data, null, 2)}
    </Box>
  </Paper>
);

export default DecodeResult;