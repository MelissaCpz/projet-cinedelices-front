import api from "../utils/api";
import { useState } from "react";
// import {useForm, SubmitHandler} from "react-hook-form";

export default function RegisterPage() {
  // Formulaire d'inscription qui va contenir les champs, username, email et mot de passe
  // Pour chacun des champs on va se définir un state pour avoir un controle parfait dessus
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [errorEmail, setErrorEmail] = useState<string>("");
  const [errorPassword, setErrorPassword] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const response = await api.post("/auth/register", {
      username: username,
      email: email,
      password: password,
    });

    console.log("User registered successfully:", response.data);
  }

  const handleChangeUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
    if(e.target.value.length < 30) {
      setUsername(e.target.value);
    }
  }

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    // if email is not valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(e.target.value)) {
      setErrorEmail("Email non valide");
    }
    else {
      setErrorEmail("");
    }
    setEmail(e.target.value);
  }


  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const has8Chars = e.target.value.length >= 8;
    const hasUpperCase = /[A-Z]/.test(e.target.value);
    const hasLowerCase = /[a-z]/.test(e.target.value);
    const hasNumber = /\d/.test(e.target.value);
    const hasSpecialChar = /[@$!%*?&]/.test(e.target.value);

    let sentence = "Le mot de passe n'est pas correct, il doit<br>";

    if(!has8Chars) {
      sentence += "⛔avoir au moins 8 caractères <br> ";
    } else {
      sentence += "✅avoir au moins 8 caractères <br>";
    }
    if(!hasUpperCase) {
      sentence += "⛔avoir au moins une majuscule <br>";
    } else {
      sentence += "✅avoir au moins une majuscule <br>";
    }
    if(!hasLowerCase) {
      sentence += "⛔avoir au moins une minuscule <br>";
    }else {
      sentence += "✅avoir au moins une minuscule <br>";
    }
    if(!hasNumber) {
      sentence += "⛔avoir au moins un chiffre <br>";
    } else {
      sentence += "✅avoir au moins un chiffre <br>";
    }
    if(!hasSpecialChar) {
      sentence += "⛔avoir au moins un caractère spécial<br> ";
    } else {
      sentence += "✅avoir au moins un caractère spécial<br>";
    }

    if(!has8Chars || !hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
      sentence = sentence.slice(0, -2);
      setErrorPassword(sentence);
    }
    else {
      setErrorPassword("");
    }
  
    setPassword(e.target.value);
  }
    

  return (
    <>
      <form onSubmit={handleSubmit} className="login-form-register">
        <input
          type="text"
          className=""
          value={username}
          onChange={handleChangeUsername}
          placeholder="Username"
          />
        <input
          type="email"
          className=""
          value={email}
          onChange={handleChangeEmail}
          placeholder="Email"
          />
        {errorEmail && <p style={{color: "red"}}>{errorEmail}</p>}
        <input
          type="password"
          className=""
          value={password}
          onChange={handleChangePassword}
          placeholder="Mot de passe"
          />
        {errorPassword && <p dangerouslySetInnerHTML={{__html: errorPassword}} />}
          <button
            type="submit"
            className=""
            >S'inscrire</button>
      </form>
    </> 
  )
}





// export default function RegisterPage() {

// type FormValues = {
//   username: string;
//   email: string;
//   password: string;
// };


//   const {
//     register,
//     handleSubmit,
//     formState: {errors},

//   } = useForm<FormValues>();
  
//   const onSubmit: SubmitHandler<FormValues> = async (data) => {
//     try {
//       const response = await api.post("/register", {
//         username: data.username,
//         email: data.email,
//         password: data.password,
//       });
//       console.log("User registered successfully:", response.data);
//     } catch (error) {
//       console.error("Error registering user:", error);
//     }
//   };




//     return (

    
//         <>
//           <form onSubmit={handleSubmit(onSubmit)} className="login-form-register">
//             <input
//               type="text"
//               className="form-input-register"
//               {...register("username", {required: true})}
//               placeholder="Username"
//               required
//             />
//             <input
//               type="email"
//               className="form-input-register"
//               {...register("email", {required: true})}
//               placeholder="Email"
//               required
//             />
//             <input
//               type="password"
//               className="form-input-register"
//               {...register("password", {required: true})}
//               placeholder="Mot de passe"
//               required
//             />
//             <button type="submit" className="form-button-register">
//               Valider
//             </button>
//           </form>
//         </>
//       );
//     };
