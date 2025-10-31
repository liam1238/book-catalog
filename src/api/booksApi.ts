import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  Book,
  OpenLibrarySearchResponse,
  OpenLibraryBookResponse,
  OpenLibraryAuthorResponse,
} from "../types";

/**
 * RTK Query API — Books API
 *
 * Demonstrates all 6 advanced RTK Query concepts:
 * 1️⃣ transformResponse
 * 2️⃣ onQueryStarted
 * 3️⃣ providesTags / invalidatesTags
 * 4️⃣ refetchOnFocus / refetchOnReconnect
 * 5️⃣ selectFromResult (shown in README example)
 * 6️⃣ keepUnusedDataFor
 */
export const booksApi = createApi({
  reducerPath: "booksApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),

  // (4️⃣) Automatically refetch data when the user refocuses the app
  // or when the network connection is restored.
  refetchOnFocus: true,
  refetchOnReconnect: true,

  // (3️⃣) Declare tag types for caching and invalidation
  tagTypes: ["Books", "Book"],

  endpoints: (builder) => ({
    /**
     * 1️⃣ getBooks
     * - Demonstrates `transformResponse`, `providesTags`, and `keepUnusedDataFor`
     * - Fetches paginated books with title, author, and cover data
     * - Transforms raw OpenLibrary API response into `Book` objects
     * - Caches results for 5 minutes (300 seconds)
     */
    getBooks: builder.query<
      Book[],
      { limit: number; offset: number; q?: string }
    >({
      query: ({ limit, offset, q = "harry" }) => {
        const page = Math.floor(offset / limit) + 1;
        return {
          url: "/search.json",
          params: { q, page, limit, fields: "key,title,author_name,cover_i" },
        };
      },
      transformResponse: (response: OpenLibrarySearchResponse) =>
        response.docs.map((book) => ({
          id: book.key,
          title: book.title,
          author: book.author_name?.[0],
          coverUrl: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : undefined,
        })),
      providesTags: ["Books"],
      keepUnusedDataFor: 300, // cache for 5 minutes
    }),

    /**
     * 2️⃣ getBookById
     * - Demonstrates `onQueryStarted` and `providesTags`
     * - Fetches detailed information for a single book by ID
     * - Includes description and cover image
     * - Logs query lifecycle events in `onQueryStarted`
     */
    getBookById: builder.query<Book, string>({
      query: (id) => `${id}.json`,
      transformResponse: (book: OpenLibraryBookResponse) => ({
        id: book.key,
        title: book.title,
        description:
          typeof book.description === "string"
            ? book.description
            : book.description?.value,
        author:
          book.authors && book.authors[0]?.author?.key
            ? book.authors[0].author.key
            : undefined,
        coverUrl: book.covers?.[0]
          ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
          : undefined,
      }),
      providesTags: (result) =>
        result ? [{ type: "Book", id: result.id }] : [],

      async onQueryStarted(id, { queryFulfilled }) {
        console.log(`[RTK] Fetching book details for ${id}...`);
        try {
          await queryFulfilled;
          console.log(`[RTK] Book ${id} fetched successfully.`);
        } catch (err) {
          console.error(`[RTK] Failed to fetch book ${id}:`, err);
        }
      },
    }),

    /**
     * 3️⃣ getAuthorByKey
     * - Demonstrates `transformResponse` and `keepUnusedDataFor`
     * - Fetches author details by their key (/authors/OLXXXXA.json)
     * - Caches data for 10 minutes (600 seconds)
     */
    getAuthorByKey: builder.query<{ name: string }, string>({
      query: (authorKey) => `${authorKey}.json`,
      transformResponse: (response: OpenLibraryAuthorResponse) => ({
        name: response.name,
      }),
      keepUnusedDataFor: 600, // cache for 10 minutes
    }),
  }),
});

export const { useGetBooksQuery, useGetBookByIdQuery, useGetAuthorByKeyQuery } =
  booksApi;
