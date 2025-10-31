import { Box, Skeleton } from "@mui/material";

interface DetailsCoverProps {
  coverUrl?: string;
  title?: string;
}

export default function DetailsCover({ coverUrl, title }: DetailsCoverProps) {
  if (!coverUrl)
    return <Skeleton variant="rectangular" width={180} height={240} />;

  return (
    <Box mb={3}>
      <img
        src={coverUrl}
        alt={title || "Book cover"}
        style={{
          maxWidth: "100%",
          height: "auto",
          borderRadius: 8,
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      />
    </Box>
  );
}
