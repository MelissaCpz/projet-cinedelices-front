
import { Link } from "react-router-dom"; 

// Ajouter les imports utiles

export default function Footer() {
    return (
        <footer>
            <div className="footer">
                <p>&copy; 2025 CinéDélices.</p> // 2025 à rendre dynamique 
                <nav>
                    <Link to="/about">À propos</Link> // nom des pages à définir
                    <Link to="/legalnotices">Mentions légales</Link>
                    <Link to="/socialnetwork">Réseaux sociaux</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            </div>
        </footer>
    );
}