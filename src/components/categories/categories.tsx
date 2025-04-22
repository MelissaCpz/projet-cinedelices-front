import { useEffect, useState } from "react";
import "../button/button.scss";
import type { Category } from "../../@types";
import "./categories.scss";
import api from "../../utils/api";

export const Categories = () => {
  const [recipeCategories, setRecipeCategories] = useState<Category[]>([]);

  useEffect(() => {
    const getRecipeCategory = async () => {
      try {
        const { data } = await api.get<Category[]>("/categories");
        setRecipeCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    getRecipeCategory();
  }, []);

  return (
    <div className="categories">
      <h2>Catégories</h2>
      <div className="category-buttons">
        {recipeCategories.map((category) => (
          <button type="button" key={category.id} className="category-btn">
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};
