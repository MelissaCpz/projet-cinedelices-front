import classNames from "classnames";
import "./card.scss";

export const Card = ({
  orientation = "horizontal",
  title,
  img,
  description,
  category,
  type = "recipe",
}: {
  orientation?: "horizontal" | "vertical";
  title: string;
  img: {
    src: string;
    alt: string;
  };
  description: string;
  category?: string;
  type?: "recipe" | "media";
}) => {
  return (
    <div className={classNames("card", orientation)}>
      <img src={img.src} alt={img.alt} className="card-img" />
      <div className="card-info">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        
        <div className="card-footer">
          {type === "recipe" && (
            <span className="card-category">{category}</span>
          )}
        </div>
        
      </div>
    </div>
  );
};
