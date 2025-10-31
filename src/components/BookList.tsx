import type { RefObject } from "react";
import { Box, CircularProgress } from "@mui/material";
import BookCard from "./BookCard";
import SkeletonBookCard from "./SkeletonBookCard";
import type { Book } from "../types";

interface Props {
  books: Book[];
  isFetching: boolean;
  loaderRef: RefObject<HTMLDivElement>;
  hasMore: boolean;
}

export default function BookList({
  books,
  isFetching,
  loaderRef,
  hasMore,
}: Props) {
  return (
    <Box p={3} alignContent="center">
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          maxWidth: 1200,
          justifyContent: "center",
        }}
      >
        {books.map((book) => (
          <li key={book.id}>
            <BookCard book={book} />
          </li>
        ))}

        {isFetching &&
          Array.from({ length: 20 }).map((_, i) => (
            <li key={`skeleton-${i}`}>
              <SkeletonBookCard />
            </li>
          ))}
      </ul>

      {hasMore && (
        <Box
          ref={loaderRef}
          display="flex"
          justifyContent="center"
          alignItems="center"
          mt={3}
          minHeight={40}
        >
          {isFetching && books.length > 0 && <CircularProgress size={24} />}
        </Box>
      )}
    </Box>
  );
}
