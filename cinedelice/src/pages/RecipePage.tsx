export default function RecipePage() {


  
  return (



    <div className="recipe-id-container">

      <div className="recipe-id-header">
        <h1>Nom de la recette</h1>
      </div>

      <div className="recipe-id-content">
       <img src="" alt=""  className="recipe-id-image"/>
        <div className="recipe-id-details">
          <div className="recipe-id-author">
            <p>
              <strong>Recette créée par :</strong> xxxxxxx
            </p>
            <p>
              <strong>Inspirée par :</strong> xxxxxxx
            </p>
          </div>

          <div className="recipe-id-description">
            <p>
              <strong>Description :</strong>
            </p>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting.
            </p>
          </div>
        </div>
      </div>

        <h2>Ingrédients :</h2>

      <div className="recipe-id-ingredient-grid">
        <div className="recipe-id-ingredient-list">

          <ul>
            <li>Champignons 250 gr </li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
          </ul>

        </div>

        <div className="recipe-id-quantity-list">

          <ul>
            <li>Champignons 250 gr </li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
            <li>xxxxxxxxxxxxxxxx</li>
          </ul>
      </div>
      </div>

        <h2>Préparation :</h2>

      <div className="recipe-id-preparation-step">
        <ol>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
        </ol>
      </div>
    </div>
  );
};



