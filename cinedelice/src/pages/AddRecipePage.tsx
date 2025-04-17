import api from "../utils/api"
import { useState } from "react";


export default function AddRecipePage() {

const [name , setName] = useState<string>("");
const [description , setDescription] = useState<string>("");
const [ingredients , setIngredients] = useState<string[]>([""]);
const [steps , setSteps] = useState<string[]>([""]);
const [category, setCategory] = useState<number>(0);
const [mediaId, setMediaId] = useState<number>("");

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
        const response = await api.post("/recipes", { 
            name: name,
            description: description,
            ingredients: ingredients,
            steps: steps,
            media: media,
        });
        console.log("Recette ajoutée avec succès:", response.data);
        alert("Recette ajoutée avec succès !");
    } catch(e) {
        console.log("Erreur lors de l'ajout de la recette");
        console.log(e);
        alert("Erreur lors de l'ajout de la recette");
    }
}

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
const handleChangeMedia = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMedia(parseInt(e.target.value));
}
const handleCategory = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(parseInt(e.target.value));
}       
const handleAddIngredient = () => {
    setIngredients([...ingredients, ""]);
}

    return (
        
        <>
          
        </>
    )
} 