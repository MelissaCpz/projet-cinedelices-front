import { useEffect, useState } from "react";
import api from "../utils/api";
import { Media } from "../@types";
import { Link } from "react-router-dom";

export default function MediasListPage() {
  const [medias, setMedias] = useState<Media[]>([]);

  useEffect(() => {
    const getMedias = async () => {
      try {
        const { data } = await api.get<Media[]>("/medias");
        console.log("Données reçues pour medias :", data);
        setMedias(data);
      } catch (error) {
        console.error("Error fetching medias:", error);
      }
    };

    getMedias();
  }, []);

  return (
    <>
      <div className="top-section">
        <h1>Liste des films et séries</h1>

        <div className="search-bar">
          <input type="text" placeholder="Rechercher un film ou série" />
        </div>
      </div>

      <div className="media-grid">
        {medias.map((media) => (
          <Link
            to={`/media/${media.id}`}
            className="media-item-link"
            key={media.id}
          >
            <div className="media-item" key={media.id}>
              <img
                className="media-item-image"
                src={media.coverImage}
                alt="photo de couverture du film ou de la série"
              />
              <p className="media-item-title">{media.title}</p>
              <p className="media-item-description"> {media.anecdote}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
