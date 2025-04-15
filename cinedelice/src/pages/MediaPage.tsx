export default function MediaPage() {
  
    return (
      <div className="container">
        <div className="media-header">
          <h1>Nom du média</h1>
        </div>
  
        <div className="media-content-detail">
          <img
            className="media-detail-image"
            src="https://via.placeholder.com/150"
            alt="Media Thumbnail"
          />
  
          <div className="media-details">
            <div className="media-title">Titre media</div>
            <div className="media-anecdote">Annecdote</div>
          </div>
        </div>
  
        <div className="related-recipes">
          <h2>Recettes associées</h2>
  
          <div className="media-detail-recipe-grid">
            <div className="recipe-card-media">
              <img
                className="recipe-card-media-image"
                src="https://via.placeholder.com/150"
                alt="Media Thumbnail"
              />
              <p className="recipe-card-media-title">Nom Recette</p>
            </div>
            <div className="recipe-card-media">
              <img
                className="recipe-card-media-image"
                src="https://via.placeholder.com/150"
                alt="Media Thumbnail"
              />
              <p className="recipe-card-media-title">Nom Recette</p>
            </div>
            <div className="recipe-card-media">
              <img
                className="recipe-card-media-image"
                src="https://via.placeholder.com/150"
                alt="Media Thumbnail"
              />
              <p className="recipe-card-media-title">Nom Recette</p>
            </div>
          </div>
        </div>
      </div>
    );
  };
