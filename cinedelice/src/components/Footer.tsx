
import { Link } from "react-router-dom"; 

// Ajouter les imports utiles

export default function Footer() {
    return (
        <footer>
            <div className="footer">
                <p>&copy; 2025 CinéDélices.</p> 
                <nav>
                    <Link to="/about">À propos</Link> 
                    <Link to="/legalnotices">Mentions légales</Link>
                    <Link to="/socialnetwork">Réseaux sociaux</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            </div>
        </footer>
    );
}