import api from "../utils/api";
import { useState } from "react";

export default function RegisterPage() {

  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/register", {
        username: username,
        email: email,
        password: password,
      });

     console.log("User registered successfully:", response.data);
     alert("Inscription réussie !");

    } catch(e) {
      console.log("Erreur lors de l'inscription");
      console.log(e);
      alert("Erreur lors de l'inscription");
    }
  }
  const handleChangeUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
   setUsername(e.target.value);
  }
  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }
  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
 
    setPassword(e.target.value);
  }
    

  return (
    <>
      <form onSubmit={handleSubmit} className="login-form-register">
        <input
          type="text"
          className="form-input-register"
          value={username}
          onChange={handleChangeUsername}
          placeholder="Username"
          />
        <input
          type="email"
          className="form-input-register"
          value={email}
          onChange={handleChangeEmail}
          placeholder="Email"
          />
        {/* {errorEmail && <p style={{color: "red"}}>{errorEmail}</p>} */}
        <input
          type="password"
          className="form-input-register"
          value={password}
          onChange={handleChangePassword}
          placeholder="Mot de passe"
          />
        {/* {errorPassword && <p dangerouslySetInnerHTML={{__html: errorPassword}} />} */}
          <button
            type="submit"
            className="form-button-register"
            >S'inscrire</button>
      </form>
    </> 
  )
}