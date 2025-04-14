const AuthenticationPage = () => {
  return (
    
    <form className="authentication-form">
      <input className="form-input-authentication" name="username" type="text" placeholder="Username" required />
      <input className="form-input-authentication" name="password" type="password" placeholder="Mot de passe" required />
      <button className="form-button-authentication" type="submit">Valider</button>
    </form>
  );
};

export default AuthenticationPage;
