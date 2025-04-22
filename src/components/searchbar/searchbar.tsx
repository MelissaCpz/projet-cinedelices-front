import "./searchbar.scss";
import classnames from "classnames";

export const SearchBar = ({
  className,
}: {
  className?: React.HTMLAttributes<HTMLDivElement>["className"];
}) => {
  return (
    <section className={classnames("search", className)}>
      <h1>Découvrez les recettes inspirées de vos films et séries préférés</h1>
      <input
        type="text"
        placeholder="Rechercher une recette, un film, une série..."
      />
    </section>
  );
};
