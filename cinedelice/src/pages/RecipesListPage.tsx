
const RecipesListPage = () => {
  return (

    <>
    
    <h1 className="category-name">NOM DE LA CATEGORIE</h1>
    <h2 className="recipes-title">Listes des recettes</h2>

    <div className="recipes-grid">
       
       {/* RecipeCard */}
        <div className="recipe-card">
            <div className="recipe-image">Image</div>
            <div className="recipe-name">Nom de la recette</div>
        </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

            
                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>

                <div className="recipe-card">
                    <div className="recipe-image">Image</div>
                    <div className="recipe-name">Nom de la recette</div>
                </div>
    </div>

    <div className="pagination">
        <button type="button" onClick={() => console.log('Previous page clicked')}>Précédent</button>
        <div className="page-number">Pagination</div>
        <button type="button" onClick={() => console.log('Previous page clicked')}>Suivant</button>
    </div>

</>
  )
}

export default RecipesListPage
