export default function HomePage() { // inclure Header, les Components utile et Footer
    return (

        <>
   
            <section className="search">
                <h1>Découvrez les recettes inspirées de vos films et séries préférés</h1>
                <div className="search-bar">
                    <input type="text" placeholder="Rechercher une recette, un film, une série..."/>
                </div>
            </section>

        
            <div className="sections"> 
                <div className="categories">
                    <h2>Catégories</h2>
                    <div className="category-buttons">
                        <button type="button" className="category-btn">Entrée</button>
                        <button type="button" className="category-btn plat">Plat</button>
                        <button type="button" className="category-btn dessert">Dessert</button>
                        <button type="button" className="category-btn boisson">Boisson</button>
                    </div>


            

                    <div className="recent-recipes"> 
                        <h3>Les recettes les plus récentes</h3>
                        <div className="recipe-grid">
                            
                            <div className="recipe-card">
                                <img src="/api/placeholder/200/150" alt="Soupe aux choux" className="recipe-img"/>
                                    <div className="recipe-info">
                                        <div className="recipe-title">Soupe aux choux</div>
                                        <div className="recipe-origin">De "La soupe aux choux"</div>
                                    </div>
                                    <div className="recipe-category">Plat</div>
                            </div>

                            <div className="recipe-card">
                                <img src="/api/placeholder/200/150" alt="Pikachu sauté chasseur" className="recipe-img"/>
                                    <div className="recipe-info">
                                        <div className="recipe-title">Pikachu sauté chasseur</div>
                                        <div className="recipe-origin">De "Pokemon"</div>
                                    </div>
                                    <div className="recipe-category">Plat</div>
                            </div>

                            <div className="recipe-card">
                                <img src="/api/placeholder/200/150" alt="Cheesecake" className="recipe-img"/>
                                    <div className="recipe-info">
                                        <div className="recipe-title">Cheesecake</div>
                                        <div className="recipe-origin">De "Friends"</div>
                                    </div>
                                    <div className="recipe-category">Dessert</div>
                            </div>
                        </div>
                    </div>
                </div>

                

                <div className="inspiration"> 
                    <h2>Trouvez votre inspiration</h2>
                    <div className="inspiration-cards">
                        <div className="inspiration-card">
                            <img src="/api/placeholder/100/80" alt="Ratatouille" className="inspiration-img"/>
                                <div className="inspiration-info">
                                    <div className="recipe-title">Ratatouille</div>
                                    <div className="recipe-origin">De "Ratatouille"</div>
                                    <div className="recipe-category">Plat</div>
                                </div>
                        </div>

                        <div className="inspiration-card">
                            <img src="/api/placeholder/100/80" alt="Tarte aux cerises" className="inspiration-img"/>
                                <div className="inspiration-info">
                                    <div className="recipe-title">Tarte aux cerises</div>
                                    <div className="recipe-origin">De "Twin Peaks"</div>
                                    <div className="recipe-category">Dessert</div>
                                </div>
                        </div>

                        <div className="inspiration-card">
                            <img src="/api/placeholder/100/80" alt="Brochette Caprese" className="inspiration-img"/>
                                <div className="inspiration-info">
                                    <div className="recipe-title">Brochette Caprese</div>
                                    <div className="recipe-origin">De "Les Soprano"</div>
                                    <div className="recipe-category">Entrée</div>
                                </div>
                        </div>

                        <div className="inspiration-card">
                            <img src="/api/placeholder/100/80" alt="White Russian" className="inspiration-img"/>
                                <div className="inspiration-info">
                                    <div className="recipe-title">White Russian</div>
                                    <div className="recipe-origin">De "The Big Lebowski"</div>
                                    <div className="recipe-category">Boisson</div>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
     </>
 );
}  
