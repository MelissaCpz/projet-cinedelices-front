import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import RecipesListPage from "./pages/RecipesListPage";
import MediasListPage from "./pages/MediasListPage";
import RegisterPage from "./pages/RegisterPage";
import AuthentificationPage from "./pages/AuthentificationPage";
import RecipePage from "./pages/RecipePage";
import MediaPage from "./pages/MediaPage";
import AddRecipePage from "./pages/AddRecipePage";

export default function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recettes" element={<RecipesListPage />} />
        <Route path="recette/:id" element={<RecipePage />} />
        <Route path="addrecette" element={<AddRecipePage />} />
        <Route path="medias" element={<MediasListPage />} />
        <Route path="media/:id" element={<MediaPage />} />
        <Route path="inscription" element={<RegisterPage />} />
        <Route path="connexion" element={<AuthentificationPage />} />
      </Route>
    </Routes>
  
  );
}