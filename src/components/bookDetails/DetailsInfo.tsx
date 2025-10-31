import { Typography } from "@mui/material";

interface DetailsInfoProps {
  title: string;
  authorName: string;
  isAuthorFetching?: boolean;
}

export default function DetailsInfo({
  title,
  authorName,
  isAuthorFetching,
}: DetailsInfoProps) {
  return (
    <>
      <Typography variant="h4" gutterBottom align="center">
        {title}
      </Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {isAuthorFetching ? "Loading author..." : `by ${authorName}`}
      </Typography>
    </>
  );
}
