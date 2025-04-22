import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function AuthentificationPage() {
  const navigate = useNavigate();

  const handleSubmit = async (formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      if (response.status === 200) {
        document.cookie = `token=${response.data.token}; path=/; max-age=3600`;
        navigate("/");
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
