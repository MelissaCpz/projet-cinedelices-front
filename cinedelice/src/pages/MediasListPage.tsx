const MediasListPage = () => {
  return (
    <>
      <main className="main-content">
        <div className="top-section">
          <h1>Recettes de films et séries</h1>
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            tincidunt faucibus tristique. Proin in rhoncus velit, sit amet
            malesuada erat. Aenean pretium turpis quam, ac fermentum nunc tempus
            eu.
          </p>
          <div className="search-container">
            <input type="text" placeholder="Rechercher un média..." />
            <button type="button">Rechercher</button>
          </div>
        </div>

        <div className="media-section">
          

          <div className="media-grid">

            <div className="media-item">
              <div className="media-image">
                <image src="" alt="photo de la recette" />
              </div>
              <h3>Title</h3>
              <p>Description</p>
            </div>

            <div className="media-item">
              <div className="media-image">
                <image />
              </div>
              <h3>Title</h3>
              <p>Description</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default MediasListPage;
