export default function AddRecipePage() {
    return (
        
        <>
            <div className="container" />
            <h1>[ Nom de la recette ]</h1>

            <div className="photo-upload">
                <div className="photo-box" id="photo-upload">
                    <span>+</span>
                </div>
            </div>

            <div className="form-group">
                <label>Nom :</label>
                <input type="text" />
            </div>

            <div className="form-group">
                <label>Catégorie :</label>
                <input type="text" />
            </div>

            <div className="form-group">
                <label>Nom du film :</label>
                <input type="text" />
            </div>

            <div className="form-group">
                <label>Ingrédients :</label>
                <div className="dynamic-list" id="ingredients-list">
                    <div className="dynamic-item">
                        <input type="text" className="ingredient-name" placeholder="Ingrédient" />
                        <input type="text" className="ingredient-quantity" placeholder="Quantité" />
                        <input type="text" className="ingredient-unit" placeholder="Unité" />
                        <div className="button-group">
                            <div className="add-button" onclick="addIngredient()">+</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="form-group">
                <label>Description :</label>
                <input type="text" placeholder="Nombre de personnes, temps de préparation, temps de cuisson, astuces..." />
            </div>

            <div className="form-group">
                <label>Etape :</label>
                <div className="dynamic-list" id="steps-list">
                    <div className="dynamic-item">
                        <input type="text" style="flex: 1;" />
                        <div className="button-group">
                            <div className="add-button" onclick="addStep()">+</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
} 