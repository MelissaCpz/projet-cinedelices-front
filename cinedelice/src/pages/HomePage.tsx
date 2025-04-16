import { useEffect, useState } from "react";
import api from "../utils/api";
import type { Recipe, Category } from "../@types";
import { Link } from "react-router-dom";
// import { RecipeCategory } from "../RecipeCategory";
// import { Media } from "../Media";


export default function HomePage() { 

        const [recipes, setRecipes] = useState<Recipe[]>([]);
        const [recipeCategories, setRecipeCategories] = useState<Category[]>([]);
        
        useEffect(() => {
            const getRecipes = async () => {
                try {
                    const { data } = await api.get<Recipe[]>('/recipes');
                    console.log("Données reçues pour recipes :", data);
                    setRecipes(data);
                } catch (error) {
                    console.error("Error fetching recipes:", error);
                }
            };

            const getRecipeCategory = async () => {
                try {
                    const { data } = await api.get<Category[]>('/categories');
                    console.log("Données reçues pour categories :", data)
                    setRecipeCategories(data);
                } catch (error) {
                    console.error("Error fetching categories:", error);
                }
            };


            getRecipes();
            getRecipeCategory();
        }, []);
    
    return (


        <>
   
            <section className="search">
                <h1>Découvrez les recettes inspirées de vos films et séries préférés</h1>
                <div className="search-bar">
                    <input type="text" placeholder="Rechercher une recette, un film, une série..."/>
                </div>
            </section>

        
            <div className="sections"> 
                <div className="categories">
                    <h2>Catégories</h2>
                    <div className="category-buttons">
                        {recipeCategories.map((category) => (
                            <button type="button" className="category-btn">{category.name}</button>
                        ))}
                    </div>


            

                    <div className="recent-recipes"> 
                        <h3>Les recettes les plus récentes</h3>
                        <div className="recipe-grid">

                            {recipes.map((recipe) => (
                            <div className="recipe-card" key={recipe.id}>
                                <img src={recipe.coverImg} alt={recipe.name} className="recipe-img"/>
                                    <div className="recipe-info">
                                        <div className="recipe-title">{recipe.name}</div>
                                        <div className="recipe-origin">De "{recipe.Media.title}"</div>
                                    </div>
                                    <div className="recipe-category">{recipe.Category.name}</div>
                                    <Link to={`/recipe/${recipe.id}`} >Link</Link>
                            </div>
                            ))}
                        </div>

                            {/* // <div className="recipe-card">
                            //     <img src="/api/placeholder/200/150" alt="Pikachu sauté chasseur" className="recipe-img"/>
                            //         <div className="recipe-info">
                            //             <div className="recipe-title">Pikachu sauté chasseur</div>
                            //             <div className="recipe-origin">De "Pokemon"</div>
                            //         </div>
                            //         <div className="recipe-category">Plat</div>
                            // </div>

                            // <div className="recipe-card">
                            //     <img src="/api/placeholder/200/150" alt="Cheesecake" className="recipe-img"/>
                            //         <div className="recipe-info">
                            //             <div className="recipe-title">Cheesecake</div>
                            //             <div className="recipe-origin">De "Friends"</div>
                            //         </div>
                            //         <div className="recipe-category">Dessert</div>
                            // </div> */}
                    </div>
                </div>
        

                

                <div className="inspiration"> 
                    <h2>Trouvez votre inspiration</h2>
                    <div className="inspiration-cards"> 

                    {/* {Recipe.map((Recipe, RecipeCategory) => (
                        <div className="inspiration-card">
                            <img src={Recipe.coverImg} alt={Recipe.name} className="inspiration-img"/>
                                <div className="inspiration-info">
                                    <div className="recipe-title">{Recipe.name}</div>
                                      <div className="recipe-origin">De "{Media.name}"</div> 
                                    <div className="recipe-category">{RecipeCategory.id}</div>
                                </div>
                        </div>
                    ))} */}

                        {/* // <div className="inspiration-card">
                        //     <img src="/api/placeholder/100/80" alt="Tarte aux cerises" className="inspiration-img"/>
                        //         <div className="inspiration-info">
                        //             <div className="recipe-title">Tarte aux cerises</div>
                        //             <div className="recipe-origin">De "Twin Peaks"</div>
                        //             <div className="recipe-category">Dessert</div>
                        //         </div>
                        // </div>

                        // <div className="inspiration-card">
                        //     <img src="/api/placeholder/100/80" alt="Brochette Caprese" className="inspiration-img"/>
                        //         <div className="inspiration-info">
                        //             <div className="recipe-title">Brochette Caprese</div>
                        //             <div className="recipe-origin">De "Les Soprano"</div>
                        //             <div className="recipe-category">Entrée</div>
                        //         </div>
                        // </div>

                        // <div className="inspiration-card">
                        //     <img src="/api/placeholder/100/80" alt="White Russian" className="inspiration-img"/>
                        //         <div className="inspiration-info">
                        //             <div className="recipe-title">White Russian</div>
                        //             <div className="recipe-origin">De "The Big Lebowski"</div>
                        //             <div className="recipe-category">Boisson</div>
                        //         </div>
                        // </div> */}
                    </div>
                </div>
            </div>
     </>
 );
}    

