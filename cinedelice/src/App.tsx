import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import RecipesListPage from "./pages/RecipesListPage";
import MediasListPage from "./pages/MediasListPage";
import RegisterPage from "./pages/RegisterPage";
import AuthentificationPage from "./pages/AuthentificationPage";

export default function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="recettes" element={<RecipesListPage />} />
        <Route path="medias" element={<MediasListPage />} />
        <Route path="connexion" element={<RegisterPage />} />
        <Route path="inscription" element={<AuthentificationPage />} />
      </Route>
    </Routes>
  
  );
}