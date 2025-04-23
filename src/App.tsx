import { Route, Routes } from "react-router-dom";
import AddRecipePage from "./pages/AddRecipePage";
import HomePage from "./pages/HomePage";
import Layout from "./pages/Layout";
import MediaPage from "./pages/MediaPage";
import MediasListPage from "./pages/mediasList/MediasListPage";
import RecipePage from "./pages/RecipePage";
import RegisterPage from "./pages/register/RegisterPage";
import RegisterConfirmation from "./pages/registerConfirmation/RegisterConfirmation";
import LoginPage from "./pages/login/LoginPage";
import RecipesListPage from "./pages/recipesList/RecipesListPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recipes" element={<RecipesListPage />} />
        <Route path="recipes/:id" element={<RecipePage />} />
        <Route path="addrecipe" element={<AddRecipePage />} />
        <Route path="medias" element={<MediasListPage />} />
        <Route path="media/:id" element={<MediaPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="registerConfirmation" element={<RegisterConfirmation />} />
        <Route path="login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}
