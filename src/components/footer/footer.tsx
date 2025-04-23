import { Link } from "react-router-dom";
import "./footer.scss";

export default function Footer() {
  return (
    <footer>
      <Link to="/about">À propos</Link>
      <Link to="/legal">Mentions légales</Link>
      <Link to="/social">Réseaux sociaux</Link>
      <Link to="/contact">Contact</Link>
    </footer>
  );
}
