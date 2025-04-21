import api from "../utils/api"
import { useEffect, useState } from "react";


export default function AddRecipePage() {

 const [name, setName] = useState("");
 const [description, setDescription] = useState("");
 const [ingredients, setIngredients] = useState([""]);
 const [steps, setSteps] = useState([""]);
 const [categoryId, setCategoryId] = useState(0);
 const [mediaId, setMediaId] = useState(0);
 const [categories, setCategories] = useState([]);
 const [media, setMedia] = useState([]);

useEffect(() => {

    // fetch des categories
    const fetchCategories = async () => {
        try {
            const response = await api.get("/categories");
            setCategories(response.data);
            console.log(response.data);
            
        } catch (error) {       
            console.error("Error fetching categories:", error);
        }
    };

    // fetch des medias
    const fetchMedia = async () => {
        try {
            const response = await api.get("/medias");
            setMedia(response.data);
            console.log(response.data);
        } catch (error) {
            console.error("Error fetching media:", error);
        }
    };
    fetchCategories();
    fetchMedia();
}, []);


const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
}
const handleChangeDescription = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
}
const handleChangeIngredients = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = e.target.value;
    setIngredients(newIngredients);
}
const handleChangeSteps = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const newSteps = [...steps];
    newSteps[index] = e.target.value;
    setSteps(newSteps);
}
const handleAddIngredient = () => {
    setIngredients([...ingredients, ""]);
}
const handleAddStep = () => {
    setSteps([...steps, ""]);
}
const handleCategory = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategoryId(parseInt(e.target.value));
}
const handleChangeMedia = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMediaId(parseInt(e.target.value));
}
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    const newRecipe = {
        name,
        description,
        ingredients,
        steps,
        categoryId,
        mediaId,
        cover: "https://images.immediate.co.uk/production/volatile/sites/30/2020/08/chorizo-mozarella-gnocchi-bake-cropped-9ab73a3.jpg",
    };
    try {
        const response = await api.post("/recipes", newRecipe);
        console.log("Recipe added successfully:", response.data);
        // Reset form fields after successful submission
        setName("");
        setDescription("");
        setIngredients([""]);
        setSteps([""]);
        setCategoryId(0);
        setMediaId(0);

    } catch (error) {
        console.error("Error adding recipe:", error);
    }
}







    return (
        
        <>

        <form onSubmit={handleSubmit} className="add-recipe-form">
            <input
                type="text"
                className="form-input-add-recipe"
                value={name}
                onChange={handleChangeName}
                placeholder="Nom de la recette"
            /> 
            <textarea
                className="form-input-add-recipe"
                value={description}
                onChange={handleChangeDescription}
                placeholder="Description de la recette"
            />
            {ingredients.map((ingredient, index) => (
                <input
                    key={index}
                    type="text"
                    className="form-input-add-recipe"
                    value={ingredient}
                    onChange={(e) => handleChangeIngredients(e, index)}
                    placeholder={`Ingrédient ${index + 1}`}
                />
            ))} 
            <button type="button" onClick={handleAddIngredient}>Ajouter un ingrédient</button>
            {steps.map((step, index) => (
                <input
                    key={index}
                    type="text"
                    className="form-input-add-recipe"
                    value={step}
                    onChange={(e) => handleChangeSteps(e, index)}
                    placeholder={`Étape ${index + 1}`}
                />
            ))}
            <button type="button" onClick={handleAddStep}>Ajouter une étape</button>
            <select value={categoryId} onChange={handleCategory}>
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
            </select>
            <select value={mediaId} onChange={handleChangeMedia}>
                <option value={0}>Media 1</option>
                <option value={1}>Media 2</option>
                <option value={2}>Media 3</option>
                <option value={3}>Media 4</option>
                <option value={4}>Media 5</option>
            </select>
            <button
                type="submit"
                className="form-button-add-recipe"
                >Ajouter la recette</button>
        </form> 


            </>
    )
} 