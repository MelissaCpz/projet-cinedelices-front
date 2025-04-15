export default function AuthentificationPage() {
    return (
      
      <form className="authentication-form">
      <input className="form-input-authentification" name="username" type="text" placeholder="Username" required />
      <input className="form-input-authentification" name="password" type="password" placeholder="Mot de passe" required />
      <button className="form-button-authentification" type="submit">Valider</button>
    </form>
  );
};

  