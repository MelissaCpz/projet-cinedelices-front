const MediaPage = () => {
  return (
    
    <div className="container">
    <div className="media-header">
        <h1>Nom du média</h1>
    </div>

    <div className="media-content">
        <div className="media-image">Image du média</div>
        <div className="media-details">
            <div className="media-title">Titre media</div>
            <div className="media-anecdote">Annecdote</div>
        </div>
    </div>

    <div className="related-recipes">
        <h2>Recettes associées</h2>
        <div className="recipe-grid">
            <div className="recipe-card">
                <div className="recipe-thumbnail">Image</div>
                <div className="recipe-info">
                    <h3>Nom de la recette</h3>
                </div>
            </div>
            <div className="recipe-card">
                <div className="recipe-thumbnail">Image</div>
                <div className="recipe-info">
                    <h3>Nom de la recette</h3>
                </div>
            </div>
            <div className="recipe-card">
                <div className="recipe-thumbnail">Image</div>
                <div className="recipe-info">
                    <h3>Nom de la recette</h3>
                </div>
            </div>
            <div className="recipe-card">
                <div className="recipe-thumbnail">Image</div>
                <div className="recipe-info">
                    <h3>Nom de la recette</h3>
                </div>
            </div>
            <div className="recipe-card">
                <div className="recipe-thumbnail">Image</div>
                <div className="recipe-info">
                    <h3>Nom de la recette</h3>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default MediaPage
