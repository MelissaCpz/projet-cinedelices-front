const AuthenticationPage = () => {
  return (
    
    <form className="login-form">
      <input type="text" placeholder="Username" required />
      <input type="password" placeholder="Mot de passe" required />
      <button type="submit">Valider</button>
    </form>
  );
};

export default AuthenticationPage;
