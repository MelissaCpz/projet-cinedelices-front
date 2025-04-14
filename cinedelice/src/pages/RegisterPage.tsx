const RegisterPage = () => {
  return (

    
    <>
      <form className="login-form">
        <input
          type="text"
          className="form-input"
          placeholder="Username"
          required
        />
        <input
          type="email"
          className="form-input"
          placeholder="Email"
          required
        />
        <input
          type="password"
          className="form-input"
          placeholder="Mot de passe"
          required
        />
        <button type="submit" className="form-button">
          Valider
        </button>
      </form>
    </>
  );
};

export default RegisterPage;
