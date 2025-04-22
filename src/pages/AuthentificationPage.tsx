import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import { toast } from "react-toastify";

export default function AuthentificationPage() {
  const { login } = useAuth();
  const naviagte = useNavigate();

  const handleSubmit = async (formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const token = response.data.token;

      if (response.status === 200) {
        login(token);
        toast.success("Connexion réussie !");
        naviagte("/");
      }
    } catch (error) {
      console.error("Error logging in user:", error);
    }
  };

  return (
    <form action={handleSubmit} className="authentification-form">
      <input
        className="form-input-authentification"
        type="text"
        placeholder="Email"
        name="email"
      />

      <input
        className="form-input-authentification"
        type="password"
        placeholder="Mot de passe"
        name="password"
      />

      <button className="form-button-authentification" type="submit">
        Valider
      </button>
    </form>
  );
}
