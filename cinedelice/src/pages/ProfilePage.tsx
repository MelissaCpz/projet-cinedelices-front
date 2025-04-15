export default function ProfilePage() {

    
    return (
        <>
            <section className="welcome-section">
                <h1 className="welcome-title">Bienvenue [ Nom d'utilisateur ]</h1>
                <p className="welcome-subtitle">Que préparons-nous aujourd'hui ?</p>
            </section>
            <div className="content-section">
                <div className="left-column">
                    <h2 className="section-title">Mes créations</h2>
                    <div className="recipes-grid">
                        <div className="recipe-card">
                            <div className="recipe-image">Image</div>
                            <div className="recipe-title">Nom de la recette</div>
                        </div>
                    </div>
                    <div className="right-column">
                        <div className="new-recipe-card">
                            <h2 className="new-recipe-title">Une nouvelle recette a partager ?</h2>
                            <h3 className="new-recipe-subtitle">Créez-là !</h3>
                        </div>
                    </div>
                    <button type="button" className="create-recipe-btn">Ma nouvelle recette</button>
                </div>
            </div>
        </>
    )
}
