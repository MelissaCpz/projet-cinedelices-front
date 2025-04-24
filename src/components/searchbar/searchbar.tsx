import "./searchbar.scss";
import classnames from "classnames";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const SearchBar = ({
    className,
  }: {
    className?: React.HTMLAttributes<HTMLDivElement>["className"];
  }) => {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && search.trim()) {
        console.log("recherche :", search);
        navigate(`/recipes?name=${search}`);
      }
    };
  return (
    <section className={classnames("search", className)}>
      <h1>Découvrez les recettes inspirées de vos films et séries préférés</h1>
      <input
        type="text"
        placeholder="Rechercher une recette, un film, une série..."
        value={search}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </section>
  ); 
};