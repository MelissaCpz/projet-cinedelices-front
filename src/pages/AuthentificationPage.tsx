import api from "../utils/api";
import { useState } from "react";

export default function AuthentificationPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      if (response.status === 200) {
        localStorage.setItem("token", response.data.token);
      }

      console.log("User logged in successfully:", response.data);
      // Redirection ou autre action après la connexion réussie
    } catch (error) {
      console.error("Error logging in user:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="authentification-form">
      <input
        className="form-input-authentification"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="text"
        placeholder="Email"
      />

      <input
        className="form-input-authentification"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="Mot de passe"
      />

      <button className="form-button-authentification" type="submit">
        Valider
      </button>
    </form>
  );
}
