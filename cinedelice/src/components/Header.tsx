import { Link } from 'react-router-dom'; // faudra t-il l'installer ou déjà natif? 


export default function Header() {
    return (
        <header>
           
                <Link className="logo"to="/">CinéDélices</Link>
            
            <nav>
                <Link to="/">Accueil</Link>
                <Link to="/recettes">Recettes</Link>
                <Link to="/media">Films/Séries</Link>
                <Link to="/register">Inscription</Link>
                <Link to='/authentification'>Connexion</Link>

            </nav>
            <div className='profil-icon'>
                <Link to="/profil">
                    {/* <img src="Mettre le lien de l'icone du profil.jpg alt="Profil Icon" /> */}
                </Link>
            </div>
        </header>
    );  
}

