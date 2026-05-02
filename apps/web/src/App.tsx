import { Routes, Route } from "react-router";
import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import ArticlePage from "@/pages/ArticlePage";
import CategoryPage from "@/pages/CategoryPage";
import StaticPage from "@/pages/StaticPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="article/:slug" element={<ArticlePage />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="page/:slug" element={<StaticPage />} />
      </Route>
    </Routes>
  );
}
