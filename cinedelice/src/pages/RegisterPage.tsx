import api from "../utils/api";


export default function RegisterPage() {

    const handleSubmit = async (e) => {
        e.preventDefault();
        // je récupère mes données de formulaire via FormData
        const form = e.currentTarget;
        const formData = new FormData(form);
        console.log(formData);
        // je transforme en objet
        const objData = Object.fromEntries(formData);
        try {
            const response = await api.post("/register", objData);
            console.log(response);
        } catch (error) {
            console.error(error);
        }
    };


    return (


        <>
            <form className="login-form-register" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="username"
                    className="form-input-register"
                    placeholder="Username"
                    required
                />
                <input
                    type="email"
                    name="email"
                    className="form-input-register"
                    placeholder="Email"
                    required
                />
                <input
                    type="password"
                    name="password"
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

