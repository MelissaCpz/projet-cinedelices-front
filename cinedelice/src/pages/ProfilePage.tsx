<main>
<section className="welcome-section">
    <h1 className="welcome-title">Bienvenue [ Nom d'utilisateur ]</h1>
    <p className="welcome-subtitle">Que préparons-nous aujourd'hui ?</p>
</section>

<div className="content-section">
    <!-- Colonne gauche -->
    <div className="left-column">
        <h2 className="section-title">Mes créations</h2>

        <!-- Grille de recettes -->
        <div className="recipes-grid">
            <!-- Carte de recette 1 -->
            <div className="recipe-card">
                <div className="recipe-image">Image</div>
                <div className="recipe-title">Nom de la recette</div>
            </div>

            <!-- Carte de recette 2 -->
            <div className="recipe-card">
                <div className="recipe-image">Image</div>
                <div className="recipe-title">Nom de ma recette</div>
            </div>

            <!-- Carte de recette 3 -->
            <div className="recipe-card">
                <div className="recipe-image">Image</div>
                <div className="recipe-title">Nom de la recette</div>
            </div>
        </div>

    <!-- Colonne droite -->
    <div className="right-column">
        <!-- Carte de nouvelle recette -->
        <div className="new-recipe-card">
            <h2 className="new-recipe-title">Une nouvelle recette a partager ?</h2>
            <h3 className="new-recipe-subtitle">Créez-là !</h3>
        </div>

        <!-- Bouton de création de recette -->
        <button className="create-recipe-btn">Ma nouvelle recette</button>
    </div>
</div>
</main>