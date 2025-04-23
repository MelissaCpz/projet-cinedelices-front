import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Media } from "../../@types/index";
import api from "../../utils/api";
import { useEffect } from "react";
import { ROUTES } from "../../App";

export default function MediaPage() {
  const { mediaid } = useParams<{ mediaid: string }>();
  const [media, setMedia] = useState<Media | null>(null);

  useEffect(() => {
    const getMedia = async () => {
      try {
        const { data } = await api.get(`/medias/${mediaid}/recipes`);
        setMedia(data);
      } catch (error) {
        console.error("Erreur lors de la récupération du média :", error);
      }
    };
    getMedia();
  }, [mediaid]);

  return (
    <div className="container">
      <div className="media-header">
        <h1>{media?.title}</h1>
      </div>

      <div className="media-content-detail">
        <img
          className="media-detail-image"
          src={media?.coverImage}
          alt={media?.title}
        />

        <div className="media-details">
          <div className="media-title">{media?.title}</div>
          <div className="media-anecdote">{media?.anecdote}</div>
        </div>
      </div>

      <div className="related-recipes">
        <h2>Recettes associées</h2>

        <div className="media-detail-recipe-grid">
          {media?.Recipes.map((recipe) => (
            <Link
              // to={`/recipes/${recipe.id}`}
              to={ROUTES.RECIPE.replace(":recipeid", recipe.id.toString())}
              key={recipe.id}
            >
              <div className="recipe-card-media" key={recipe.id}>
                <img
                  className="recipe-card-media-image"
                  src={recipe.coverImg}
                  alt={recipe.name}
                />
                <p className="recipe-card-media-title">{recipe.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
