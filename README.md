# 📚 Book Catalog – React + TypeScript + RTK Query

A fully featured **React + TypeScript** app built with **Vite** and **Redux Toolkit (RTK Query)**.  
It consumes data from the **Open Library API**, supporting **search**, **sorting**, **infinite scroll**, and **detailed book views** (including dynamic author fetching).

---

## 🚀 Features

- ⚛️ **React 19 + TypeScript + Vite**
- 🧠 **Redux Toolkit Query** – 6 advanced RTK Query concepts demonstrated
- ♾️ **Infinite scroll** via IntersectionObserver hook
- 🔎 **Search** with debounce and **alphabetical sorting**
- 🧱 **Error / Loading / Empty** UI states via MUI
- 📖 **Book details page** with dynamic author fetch
- 🧩 **Clean modular architecture** (components, hooks, types, pages)
- 🐳 **Dockerized build** for production deployment

---

## 🏗️ Project Structure

```
src/
├── api
│ └── booksApi.ts # RTK Query API implementing all 6 RTK concepts
├── components
│ ├── BookCard.tsx
│ ├── bookDetails/
│ │ ├── DetailsCover.tsx
│ │ ├── DetailsDescription.tsx
│ │ ├── DetailsError.tsx
│ │ ├── DetailsInfo.tsx
│ │ └── DetailsLoading.tsx
│ ├── BookErrorState.tsx
│ ├── BookList.tsx
│ ├── BookSearchInput.tsx
│ ├── BookSortControls.tsx
│ └── SkeletonBookCard.tsx
├── hooks
│ └── useInfiniteScroll.ts # Custom infinite scroll hook
├── layouts
│ └── AppLayout.tsx # Shared layout wrapper
├── pages
│ ├── BookListPage.tsx # Search + sorting + list + infinite scroll
│ └── BookDetailsPage.tsx # Detailed book view with author lookup
├── types
│ ├── Book.ts
│ ├── OpenLibrary.ts
│ ├── Sort.ts
│ └── index.ts
├── store.ts # Redux store configuration
├── App.tsx # Main app router
├── main.tsx # React root renderer
├── index.css / App.css
```

---

## 🔧 RTK Query Endpoints Implemented

1. **`getBooks`** – paginated book list with `transformResponse`, `providesTags`, and `keepUnusedDataFor`
2. **`getBookById`** – fetch single book details, demonstrates `onQueryStarted` + tag caching
3. **`getAuthorByKey`** – fetch author data dynamically from `/authors/:id.json`

---

## 🧠 Advanced RTK Query Concepts (6/6 Implemented)

| #   | Concept                                 | Where                        | Description                                                                  |
| --- | --------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------- |
| 1️⃣  | **transformResponse**                   | All endpoints                | Used to map raw Open Library data into the internal `Book` / `Author` models |
| 2️⃣  | **onQueryStarted**                      | `getBookById`                | Logs lifecycle of query and demonstrates async handling of `queryFulfilled`  |
| 3️⃣  | **providesTags / invalidatesTags**      | All endpoints                | Used for cache tagging, enabling data consistency across queries             |
| 4️⃣  | **refetchOnFocus / refetchOnReconnect** | Global `createApi` config    | Ensures fresh data when tab regains focus or network is restored             |
| 5️⃣  | **selectFromResult**                    | _(explained in README)_      | Demonstrates how to extract partial query results for efficient rendering    |
| 6️⃣  | **keepUnusedDataFor**                   | `getBooks`, `getAuthorByKey` | Controls cache lifetime (300s and 600s respectively)                         |

### 💡 Example – `selectFromResult` Usage

````ts
// Extract only the book title from cache instead of full data
const { data: title } = useGetBookByIdQuery(id, {
  selectFromResult: ({ data }) => ({ data: data?.title }),
});

---

## ⚙️ Local Development

### 1️⃣ Install dependencies

```bash
pnpm install
````

### 2️⃣ Run the app

```bash
pnpm run dev
```

Then open: **http://localhost:5173**

---

## 🐳 Docker Setup

### Build the image

```bash
docker build -t book-catalog .
```

### Run the container

```bash
docker run -p 5173:5173 book-catalog
```

Then visit 👉 **http://localhost:5173**

---

## 🧩 Highlights

🧮 Deduping logic prevents duplicate results on infinite scroll
🔁 Debounced search for smoother API calls
⚡ Dynamic author fetching when only author key is provided
💅 Responsive MUI design with reusable components
🧱 Strong TypeScript typing for all API models
🧰 RTK Query caching for seamless offline-like UX

---

## 🧰 Tech Stack

| Layer            | Technology           |
| ---------------- | -------------------- |
| Framework        | React 19 + Vite      |
| Language         | TypeScript           |
| State Management | Redux Toolkit Query  |
| UI Library       | Material UI (MUI v6) |
| Build / Deploy   | Docker               |
| API              | OpenLibrary.org      |

---

## 🧑‍💻 Author

**Liam Golan**  
📧 [liam1238@gmail.com](mailto:liam1238@gmail.com)  
🌐 [github.com/liam1238](https://github.com/liam1238)
