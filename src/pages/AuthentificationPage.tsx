import api from "../utils/api";
import { toast } from "react-toastify";

export default function AuthentificationPage() {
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
        toast("Connexion réussie, redirection vers la page d'accueil...", {
          theme: "dark",
          type: "success",
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
        });

        setTimeout(() => {
         window.location.href = "/";
        }, 3000);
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
