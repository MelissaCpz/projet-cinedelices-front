import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../utils/api";
import { toast } from "react-toastify";
import "./loginPage.scss";

export default function LoginPage() {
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

      login(token);

      toast.success("Connexion réussie !", {
        hideProgressBar: true,
        autoClose: 2000,
      });

      naviagte("/");
    } catch (error) {
      console.error("Error logging in user:", error);
      toast.error("Erreur lors de la connexion !");
    }
  };

  return (
    <form action={handleSubmit} className="login">
      <div className="login__container">
        <h1>Connexion</h1>
        <div className="login__container__input">
          <label htmlFor="email">Email</label>
          <input type="text" placeholder="Email" name="email" />
          <label htmlFor="password">Mot de passe</label>
          <input type="password" placeholder="Mot de passe" name="password" />
        </div>
        <button type="submit">Se connecter</button>
      </div>
    </form>
  );
}
