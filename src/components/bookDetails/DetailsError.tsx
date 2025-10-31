import { Box, Button, Typography } from "@mui/material";

interface DetailsErrorProps {
  message?: string;
  onRetry?: () => void;
  onBack?: () => void;
}

export default function DetailsError({
  message = "Failed to load book details.",
  onRetry,
  onBack,
}: DetailsErrorProps) {
  return (
    <Box textAlign="center" mt={4}>
      <Typography variant="h6" gutterBottom>
        {message}
      </Typography>
      {onRetry && (
        <Button variant="contained" onClick={onRetry}>
          Retry
        </Button>
      )}
      {onBack && (
        <Button variant="outlined" onClick={onBack} sx={{ ml: 2 }}>
          Back
        </Button>
      )}
    </Box>
  );
}
