import {
  Card,
  CardContent,
  CardMedia,
  Skeleton,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import type { Book } from "../types";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Card
      component={Link}
      to={`/book/${encodeURIComponent(book.id)}`}
      sx={{
        width: 180,
        textDecoration: "none",
        color: "inherit",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease",
        "&:hover": { transform: "scale(1.03)" },
      }}
    >
      {book.coverUrl ? (
        <CardMedia
          component="img"
          height="240"
          image={book.coverUrl}
          alt={book.title || "Book cover"}
        />
      ) : (
        <Skeleton variant="rectangular" width={180} height={240} />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" fontWeight={600} noWrap>
          {book.title}
        </Typography>
        {book.author && (
          <Typography variant="body2" color="text.secondary" noWrap>
            {book.author}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
