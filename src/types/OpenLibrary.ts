// A single book returned from the search endpoint
export interface OpenLibrarySearchDoc {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
}

// The entire search response (list of books)
export interface OpenLibrarySearchResponse {
  docs: OpenLibrarySearchDoc[];
}

// Represents the nested author reference in /works/:id.json
export interface OpenLibraryAuthorRef {
  author: {
    key: string; // e.g. "/authors/OL24638A"
  };
}

// A single book returned from the /works/:id.json endpoint
export interface OpenLibraryBookResponse {
  key: string;
  title: string;
  description?: string | { value: string };
  authors?: OpenLibraryAuthorRef[];
  covers?: number[];
}

// Author details returned from /authors/:id.json
export interface OpenLibraryAuthorResponse {
  key: string;
  name: string;
  personal_name?: string;
  bio?: string | { value: string };
}
