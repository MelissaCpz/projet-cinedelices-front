import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../button/button";
import "./header.scss";

export default function Header() {
  const { IsAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const authStatus = await IsAuthenticated();
      setIsAuthenticated(authStatus);
    };
    checkAuth();
  }, [IsAuthenticated]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header>
      <Link to="/">CinéDélices</Link>

      <button type="button" className="burger-menu" onClick={toggleMenu}>
        <span />
        <span />
        <span />
      </button>

      <nav className={menuOpen ? "mobile-active" : ""}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Accueil
        </Link>
        <Link to="/recipes" onClick={() => setMenuOpen(false)}>
          Recettes
        </Link>
        <Link to="/medias" onClick={() => setMenuOpen(false)}>
          Films/Séries
        </Link>
        {isAuthenticated ? (
          <Button
            className="test"
            onClick={() => {
              logout();
              setMenuOpen(false);
            }}
          >
            Déconnexion
          </Button>
        ) : (
          <>
            <Link to="/register" onClick={() => setMenuOpen(false)}>
              Inscription
            </Link>
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Connexion
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
