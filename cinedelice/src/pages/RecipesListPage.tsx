import  { useState, useEffect } from 'react';
import  {Recipe} from '../@types/index';


export default function RecipesListPage() {


const [recipes, setRecipes] = useState<Recipe[]>([]);





    return (

        <>
        
        <h1 className="category-name">NOM DE LA CATEGORIE</h1>
        <h2 className="recipes-title">Liste des recettes</h2>
    
        <div className="recipes-grid">
           
           {/* RecipeCard */}
            <div className="recipe-card-list">
                <div className="recipe-image">Image</div>
                <div className="recipe-name">Nom de la recette</div>
            </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
    
                    <div className="recipe-card-list">
                        <div className="recipe-image">Image</div>
                        <div className="recipe-name">Nom de la recette</div>
                    </div>
        </div>
    
        <div className="pagination">
            <button className="page-button" type="button" onClick={() => console.log('Previous page clicked')}> - </button>
            <p className="page-number"> 1 </p> 
            <button className="page-button "type="button" onClick={() => console.log('Previous page clicked')}> + </button>
        </div>
    
    </>
      )
    }
