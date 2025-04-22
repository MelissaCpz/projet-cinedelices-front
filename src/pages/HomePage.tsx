import { useEffect, useState } from "react";
import api from "../utils/api";
import type { Recipe, Category } from "../@types";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [recipeCategories, setRecipeCategories] = useState<Category[]>([]);

  useEffect(() => {
    const getRecipes = async () => {
      try {
        const { data } = await api.get<Recipe[]>("/recipes");
        console.log("Données reçues pour recipes :", data);
        setRecipes(data);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };

    const getRecipeCategory = async () => {
      try {
        const { data } = await api.get<Category[]>("/categories");
        console.log("Données reçues pour categories :", data);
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
        <h1>
          Découvrez les recettes inspirées de vos films et séries préférés
        </h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Rechercher une recette, un film, une série..."
          />
        </div>
      </section>

      <div className="sections">
        <div className="categories">
          <h2>Catégories</h2>
          <div className="category-buttons">
            {recipeCategories.map((category) => (
              <button type="button" key={category.id} className="category-btn">
                {category.name}
              </button>
            ))}
          </div>

          <div className="recent-recipes">
            <h3>Les recettes les plus récentes</h3>
            <div className="recipe-grid">
              {recipes.map((recipe) => (
                <Link
                  to={`/recette/${recipe.id}`}
                  className="recipe-card-link"
                  key={recipe.id}
                >
                  <div className="recipe-card" key={recipe.id}>
                    <img
                      src={recipe.coverImg}
                      alt={recipe.name}
                      className="recipe-img"
                    />
                    <div className="recipe-info">
                      <div className="recipe-title">{recipe.name}</div>
                      <div className="recipe-origin">
                        De "{recipe.Media.title}"
                      </div>
                    </div>
                    <div className="recipe-category">
                      {recipe.Category.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="inspiration">
          <h2>Trouvez votre inspiration</h2>
          <div className="inspiration-cards">
            {recipes.map((recipe) => (
              <Link
                to={`/recette/${recipe.id}`}
                className="inspiration-card-link"
                key={recipe.id}
              >
                <div className="inspiration-card" key={recipe.id}>
                  <img
                    src={recipe.coverImg}
                    alt={recipe.name}
                    className="inspiration-img"
                  />
                  <div className="inspiration-info">
                    <div className="recipe-title">{recipe.name}</div>
                    <div className="recipe-origin">
                      De "{recipe.Media.title}"
                    </div>
                    <div className="recipe-category">
                      {recipe.Category.name}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
