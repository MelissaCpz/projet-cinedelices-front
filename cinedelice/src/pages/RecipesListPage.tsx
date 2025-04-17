import  { useState, useEffect, use } from 'react';
import api from '../utils/api';
import { Recipe } from '../@types/index';


export default function RecipesListPage() {


const [recipes, setRecipes] = useState<Recipe[]>([]);

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const { data } = await api.get<Recipe[]>('/recipes');
                console.log('Données reçues pour les recettes :', data);
                setRecipes(data);
            } catch (error) {
                console.error('Erreur lors de la récupération des recettes :', error);
            }
        };
        getRecipes();
    }, []);

    return (

        <>
        
        <h1 className="category-name">NOM DE LA CATEGORIE</h1>
        <h2 className="recipes-title">Liste des recettes</h2>
    
        <div className="recipes-grid">
           
            {recipes.map((recipe) => (
            <div className="recipe-card-list" key={recipe.id}> 
                <img className="recipe-image" src={recipe.coverImg} alt="photo du film"/>
                <div className="recipe-name">{recipe.name}</div>
            </div>
            ))}
    
        </div>
    
        <div className="pagination">
            <button className="page-button" type="button" onClick={() => console.log('Previous page clicked')}> - </button>
            <p className="page-number"> 1 </p> 
            <button className="page-button "type="button" onClick={() => console.log('Previous page clicked')}> + </button>
        </div>
    
    </>
      )
    }
