export default function RecipePage() {

    return (
        <div className="container">
          <div className="recipe-header">
            <h1>Nom de la recette</h1>
          </div>
    
          <div className="recipe-content">
            <div className="recipe-image">Image</div>
            <div className="recipe-details">
              <div className="recipe-meta">
                <p>
                  <strong>Recette créée par :</strong> xxxxxxx
                </p>
                <p>
                  <strong>Inspirée par :</strong> xxxxxxx
                </p>
              </div>
              <div className="description">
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
    
          <div className="ingredients">
            <h2>Ingrédients :</h2>
            <ul>
              <li>xxxxxxxxxxxxxxxx</li>
              <li>xxxxxxxxxxxxxxxx</li>
              <li>xxxxxxxxxxxxxxxx</li>
              <li>xxxxxxxxxxxxxxxx</li>
              <li>xxxxxxxxxxxxxxxx</li>
              <li>xxxxxxxxxxxxxxxx</li>
              <li>xxxxxxxxxxxxxxxx</li>
            </ul>
          </div>
    
          <div className="preparation">
            <h2>Préparation :</h2>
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
