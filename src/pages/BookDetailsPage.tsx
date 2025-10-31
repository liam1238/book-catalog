import { useParams, useNavigate } from "react-router-dom";
import { useGetBookByIdQuery, useGetAuthorByKeyQuery } from "../api/booksApi";
import { Box, Button } from "@mui/material";
import DetailsCover from "../components/bookDetails/DetailsCover";
import DetailsInfo from "../components/bookDetails/DetailsInfo";
import DetailsDescription from "../components/bookDetails/DetailsDescription";
import DetailsError from "../components/bookDetails/DetailsError";
import DetailsLoading from "../components/bookDetails/DetailsLoading";

export default function BookDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: book,
    isFetching,
    isError,
    isSuccess,
    refetch,
  } = useGetBookByIdQuery(id ?? "");

  // Fetch author name dynamically if we only got an author key
  const authorKey =
    book?.author && book.author.startsWith("/authors/")
      ? book.author
      : undefined;

  const { data: authorData, isFetching: isAuthorFetching } =
    useGetAuthorByKeyQuery(authorKey!, { skip: !authorKey });

  if (isFetching && !isSuccess) return <DetailsLoading />;

  if (isError)
    return <DetailsError onRetry={refetch} onBack={() => navigate(-1)} />;

  if (!book)
    return (
      <DetailsError message="No book found." onBack={() => navigate(-1)} />
    );

  // Determine final author name
  const authorName =
    authorData?.name || (authorKey ? "Loading author..." : "Author unknown");

  return (
    <Box
      maxWidth={600}
      mx="auto"
      mt={4}
      display="flex"
      flexDirection="column"
      alignItems="center"
      p={2}
    >
      <DetailsCover coverUrl={book.coverUrl} title={book.title} />
      <DetailsInfo
        title={book.title}
        authorName={authorName}
        isAuthorFetching={isAuthorFetching}
      />
      <DetailsDescription description={book.description} />

      <Box mt={3}>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          Back
        </Button>
      </Box>
    </Box>
  );
}
