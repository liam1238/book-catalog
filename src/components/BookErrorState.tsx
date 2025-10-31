import { Box, Button } from "@mui/material";

interface Props {
  onRetry: () => void;
}

export default function BookErrorState({ onRetry }: Props) {
  return (
    <Box textAlign="center" mb={2}>
      <p>Error loading books.</p>
      <Button variant="contained" onClick={onRetry}>
        Retry
      </Button>
    </Box>
  );
}
