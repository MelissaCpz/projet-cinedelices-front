import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Recipe } from "../@types/index";
import api from "../utils/api";

export default function RecipePage() {
  const { id } = useParams<{ id: string }>();

  const [recipe, setRecipe] = useState<Recipe| null >(null);

  useEffect(() => {

    const getRecipe = async () => {
      try {
        const{ data } = await api.get(`/recipes/${id}`);
        console.log("Données reçues pour la recette :", data);
        setRecipe(data);
      } catch (error) {
        console.error("Erreur lors de la récupération de la recette :", error);
      }
    };
    getRecipe();
  }, [id]);



  return (
    <div className="recipe-id-container">
      <div className="recipe-id-header">
        <h1>{recipe?.name}</h1>
      </div>

      <div className="recipe-id-content">
        <img src={recipe?.coverImg} alt="" className="recipe-id-image" />
        <div className="recipe-id-details">
          <div className="recipe-id-author">
            <p>
              <strong>Recette créée par :</strong> {recipe?.User?.username}
            </p>
            <p>
              <strong>Inspirée par :</strong> {recipe?.Media?.title}
            </p>
          </div>

          <div className="recipe-id-description">
            <p>
              <strong>Description :</strong>
            </p>
            <p>
           {recipe?.description}
            </p>
          </div>
        </div>
      </div>

      <h2>Ingrédients :</h2>

      <div className="recipe-id-ingredient-grid">
        <div className="recipe-id-ingredient-list">
          <ul>
            {recipe?.Compositions.map((ingredient) => (
              <li key={ingredient.id}>
                {ingredient.quantity} {ingredient.unit} de {ingredient.ingredientId}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2>Préparation :</h2>

      <div className="recipe-id-preparation-step">
        <ol>
          {recipe?.Steps.map((step) => (
            <li key={step.id}>
              {step.description}
            </li>
          ))}
         
        </ol>
      </div>
    </div>
  );
}
