import { Routes, Route } from "react-router-dom";
import BookListPage from "./pages/BookListPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import AppLayout from "./layouts/AppLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<BookListPage />} />
        <Route path="/book/:id" element={<BookDetailsPage />} />
      </Route>
    </Routes>
  );
}
