import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header>
      <Link className="logo" to="/">
        CinéDélices
      </Link>

      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/recettes">Recettes</Link>
        <Link to="/medias">Films/Séries</Link>
        {isAuthenticated ? (
          <button type="button" onClick={logout} className="logout-button">
            Déconnexion
          </button>
        ) : (
          <>
            <Link to="/inscription">Inscription</Link>
            <Link to="/connexion">Connexion</Link>
          </>
        )}
      </nav>
    </header>
  );
}
