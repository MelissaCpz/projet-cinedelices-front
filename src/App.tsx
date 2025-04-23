import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import AddRecipePage from "./pages/addRecipePage/AddRecipePage";
import HomePage from "./pages/homePage/HomePage";
import LoginPage from "./pages/login/LoginPage";
import MediaPage from "./pages/mediaPage/MediaPage";
import MediasListPage from "./pages/mediasListPage/MediasListPage";
import RecipePage from "./pages/recipePage/RecipePage";
import RecipesListPage from "./pages/recipesList/RecipesListPage";
import RegisterPage from "./pages/register/RegisterPage";
import RegisterConfirmation from "./pages/registerConfirmation/RegisterConfirmation";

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
