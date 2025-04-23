import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import type { Recipe } from "../@types/index";
import { Card } from "../components/card/card";
import "../components/recipes/recipeList.scss";

export default function RecipesListPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const getRecipes = async () => {
      try {
        const { data } = await api.get<Recipe[]>("/recipes");
        console.log("Données reçues pour les recettes :", data);
        setRecipes(data);
      } catch (error) {
        console.error("Erreur lors de la récupération des recettes :", error);
      }
    };
    getRecipes();
  }, []);

  return (
    <>
      <div className="recipes-wrapper">
        <h2 className="recipes-title">Liste des recettes</h2>

        <div className="recipes-grid">
          {recipes.map((recipe) => (
            <Link
              to={`/recette/${recipe.id}`}
              key={recipe.id}
              className="recipe-card-link"
            >
              <Card
                orientation="vertical"
                title={recipe.name}
                img={{
                  src: recipe.coverImg,
                  alt: `Affiche de la recette ${recipe.name}`,
                }}
                description={recipe.description}
                category={recipe.Category?.name}
              />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
