import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import type { Category } from "../../@types";
import "./categories.scss";

export const Categories = () => {
  const [recipeCategories, setRecipeCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getRecipeCategory = async () => {
      try {
        const { data } = await api.get<Category[]>("/categories");
        console.log("Data received from API:", data);

        // S'assure que data est bien un tableau
        setRecipeCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setRecipeCategories([]);
      } finally {
        setLoading(false);
      }
    };

    getRecipeCategory();
  }, []);

  if (loading) return <p>Chargement des catégories...</p>;

  if (!Array.isArray(recipeCategories) || recipeCategories.length === 0) {
    return <p>Aucune catégorie disponible</p>;
  }

  return (
    <div>
      <h2>Catégories</h2>
      <div className="categories__container">
        {recipeCategories.map((category) => (
          <Link
            to={`/recipes?categoryId=${category.id}`}
            key={category.id}
            className="category--btn"
          >
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

