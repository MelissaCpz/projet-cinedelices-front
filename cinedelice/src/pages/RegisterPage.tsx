export default function RegisterPage() {
    return (

    
        <>
          <form className="login-form-register">
            <input
              type="text"
              className="form-input-register"
              placeholder="Username"
              required
            />
            <input
              type="email"
              className="form-input-register"
              placeholder="Email"
              required
            />
            <input
              type="password"
              className="form-input-register"
              placeholder="Mot de passe"
              required
            />
            <button type="submit" className="form-button-register">
              Valider
            </button>
          </form>
        </>
      );
    };
