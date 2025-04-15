import Header from "./components/Header";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MediasListPage from "./pages/MediasListPage";
import RecipesListPage from "./pages/RecipesListPage";
import RegisterPage from "./pages/RegisterPage";
import MediaPage from "./pages/MediaPage";
import RecipePage from "./pages/RecipePage";
import AuthentificationPage from "./pages/AuthentificationPage";
import ProfilePage from "./pages/ProfilePage";

const App = () => {
  return (
    <>
      <Header />

      <main>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recettes" element={<RecipesListPage />} />
          <Route path="/recette/id" element={<RecipePage />} />
          <Route path="/media" element={<MediasListPage />} />
          <Route path="/mediaDetail" element={<MediaPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/authentification" element={<AuthentificationPage />} />
          <Route path="/profil" element={<ProfilePage />} />
        </Routes>
        
      </main>

      <Footer />
    </>
  );
};

export default App;
