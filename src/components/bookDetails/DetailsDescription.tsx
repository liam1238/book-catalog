import { Typography } from "@mui/material";

interface DetailsDescriptionProps {
  description?: string;
}

export default function DetailsDescription({ description }: DetailsDescriptionProps) {
  return (
    <Typography
      variant="body1"
      sx={{ whiteSpace: "pre-line", mt: 2 }}
      align="center"
    >
      {description || "No description available."}
    </Typography>
  );
}
