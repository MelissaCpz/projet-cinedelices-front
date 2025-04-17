import { Link } from 'react-router-dom';
// import api from '../utils/api';

export default function Header() {

    // const handleButtonClick = () => {
    //     api.get('/auth/private')
    //         .then(response => {
    //             console.log('Réponse de la route privée :', response.data);
    //         })
    //         .catch(error => {
    //             console.error('Erreur lors de l\'accès à la route privée :', error);
    //         });
    // }

    return (
        <header>
           
                <Link className="logo"to="/">CinéDélices</Link>
            
            <nav>
                <Link to="/">Accueil</Link>
                <Link to="/recettes">Recettes</Link>
                <Link to="/medias">Films/Séries</Link>
                <Link to="/connexion">Inscription</Link>
                <Link to='/identification'>Connexion</Link>
                {/* <button onClick={handleButtonClick} type="button">Test Private Route</button> */}

            </nav>
            <div className='profil-icon'>
                <Link to="/profil">
                    {/* <img src="Mettre le lien de l'icone du profil.jpg alt="Profil Icon" /> */}
                </Link>
            </div>
        </header>
    );  
}