// import { useEffect, useState } from "react";
// import { useGetBooksQuery } from "../api/booksApi";
// import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
// import type { Book, SortOrder } from "../types";

// import BookSearchInput from "../components/BookSearchInput";
// import BookSortControls from "../components/BookSortControls";
// import BookErrorState from "../components/BookErrorState";
// import BookList from "../components/BookList";

// export default function BookListPage() {
//   const [limit] = useState(20);
//   const [offset, setOffset] = useState(0);
//   const [books, setBooks] = useState<Book[]>([]);
//   const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
//   const [searchTerm, setSearchTerm] = useState("harry");
//   const [debouncedSearch, setDebouncedSearch] = useState(searchTerm);

//   // debounce search
//   useEffect(() => {
//     const timeout = setTimeout(() => setDebouncedSearch(searchTerm), 300);
//     return () => clearTimeout(timeout);
//   }, [searchTerm]);

//   const {
//     data = [],
//     isFetching,
//     isError,
//     refetch,
//     isSuccess,
//   } = useGetBooksQuery({
//     limit,
//     offset,
//     q: debouncedSearch,
//   });

//   const handleRetry = () => {
//     setBooks([]);
//     setOffset(0);
//     refetch();
//   };

//   useEffect(() => {
//     setBooks([]);
//     setOffset(0);
//   }, [debouncedSearch]);

//   useEffect(() => {
//     if (isSuccess && data.length > 0) {
//       setBooks((prev) => {
//         const existingIds = new Set(prev.map((b) => b.id));
//         const newBooks = data.filter((b) => !existingIds.has(b.id));
//         const merged = [...prev, ...newBooks];

//         return [...merged].sort((a, b) =>
//           sortOrder === "asc"
//             ? a.title.localeCompare(b.title)
//             : b.title.localeCompare(a.title)
//         );
//       });
//     }
//   }, [isSuccess, data, sortOrder]);

//   const hasMore = data.length > 0 && !isFetching;
//   const loaderRef = useInfiniteScroll({
//     hasMore,
//     isLoading: isFetching,
//     onLoadMore: () => setOffset((prev) => prev + limit),
//   });

//   return (
//     <>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           marginTop: 16,
//           marginBottom: 16,
//         }}
//       >
//         <BookSearchInput value={searchTerm} onChange={setSearchTerm} />
//       </div>

//       {!isFetching && !isError && (
//         <BookSortControls sortOrder={sortOrder} onChange={setSortOrder} />
//       )}

//       {isError && <BookErrorState onRetry={handleRetry} />}

//       <BookList
//         books={books}
//         isFetching={isFetching}
//         loaderRef={loaderRef}
//         hasMore={hasMore}
//       />
//     </>
//   );
// }

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetBooksQuery } from "../api/booksApi";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import type { Book, SortOrder } from "../types";

import BookSearchInput from "../components/BookSearchInput";
import BookSortControls from "../components/BookSortControls";
import BookErrorState from "../components/BookErrorState";
import BookList from "../components/BookList";

export default function BookListPage() {
  // Read "q" from URL so it survives navigation
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("q") || "harry";

  const [limit] = useState(20);
  const [offset, setOffset] = useState(0);
  const [books, setBooks] = useState<Book[]>([]);
  const [sortOrder, setSortOrder] = useState<SortOrder>("none");
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);

  // Debounce searchTerm
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setSearchParams({ q: searchTerm }); // keep it in the URL
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchTerm, setSearchParams]);

  // Fetch books
  const {
    data = [],
    isFetching,
    isError,
    refetch,
    isSuccess,
  } = useGetBooksQuery({
    limit,
    offset,
    q: debouncedSearch,
  });

  // Reset list on new search
  useEffect(() => {
    setBooks([]);
    setOffset(0);
  }, [debouncedSearch]);

  // Merge new results (no duplicates)
  useEffect(() => {
    if (isSuccess && data.length > 0) {
      setBooks((prev) => {
        const ids = new Set(prev.map((b) => b.id));
        const newBooks = data.filter((b) => !ids.has(b.id));
        return [...prev, ...newBooks];
      });
    }
  }, [isSuccess, data]);

  // Infinite scroll
  const hasMore = data.length > 0 && !isFetching;
  const loaderRef = useInfiniteScroll({
    hasMore,
    isLoading: isFetching,
    onLoadMore: () => setOffset((prev) => prev + limit),
  });

  // Handle retry
  const handleRetry = () => {
    setBooks([]);
    setOffset(0);
    refetch();
  };

  // Sorted view for rendering
  const visibleBooks = (() => {
    if (sortOrder === "asc") {
      return [...books].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortOrder === "desc") {
      return [...books].sort((a, b) => b.title.localeCompare(a.title));
    }
    return books;
  })();

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: 16,
          marginBottom: 16,
        }}
      >
        <BookSearchInput value={searchTerm} onChange={setSearchTerm} />
      </div>

      {!isFetching && !isError && (
        <BookSortControls sortOrder={sortOrder} onChange={setSortOrder} />
      )}

      {isError && <BookErrorState onRetry={handleRetry} />}

      <BookList
        books={visibleBooks}
        isFetching={isFetching}
        loaderRef={loaderRef}
        hasMore={hasMore}
      />
    </>
  );
}
