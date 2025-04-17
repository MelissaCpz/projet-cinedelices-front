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
    // const has8Chars = e.target.value.length >= 8;
    // // const hasUpperCase = /[A-Z]/.test(e.target.value);
    // // const hasLowerCase = /[a-z]/.test(e.target.value);
    // // const hasNumber = /\d/.test(e.target.value);
    // // const hasSpecialChar = /[@$!%*?&]/.test(e.target.value);

    // let sentence = "Le mot de passe n'est pas correct, il doit<br>";

    // if(!has8Chars) {
    //   sentence += "⛔avoir au moins 8 caractères <br> ";
    // } else {
    //   sentence += "✅avoir au moins 8 caractères <br>";
    // }
    // if(!hasUpperCase) {
    //   sentence += "⛔avoir au moins une majuscule <br>";
    // } else {
    //   sentence += "✅avoir au moins une majuscule <br>";
    // }
    // if(!hasLowerCase) {
    //   sentence += "⛔avoir au moins une minuscule <br>";
    // }else {
    //   sentence += "✅avoir au moins une minuscule <br>";
    // }
    // if(!hasNumber) {
    //   sentence += "⛔avoir au moins un chiffre <br>";
    // } else {
    //   sentence += "✅avoir au moins un chiffre <br>";
    // }
    // if(!hasSpecialChar) {
    //   sentence += "⛔avoir au moins un caractère spécial<br> ";
    // } else {
    //   sentence += "✅avoir au moins un caractère spécial<br>";
    // }

    // if(!has8Chars || !hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
    //   sentence = sentence.slice(0, -2);
    //   setErrorPassword(sentence);
    // }
    // else {
    //   setErrorPassword("");
    // }
  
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