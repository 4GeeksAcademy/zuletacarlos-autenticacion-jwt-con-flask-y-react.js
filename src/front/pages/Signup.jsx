import React, { useState, useContext } from "react";
import { Context } from "../store/appContext";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
    const { actions } = useContext(Context);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await actions.signup(email, password);
        if (success) {
            navigate("/login");
        }
    };

    return (
        <div className="container text-center mt-5">
            <h1>Regístrate</h1>
            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3 w-50 mx-auto">
                <input
                    type="email"
                    placeholder="Email"
                    className="form-control"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    required
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    className="form-control"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    required
                />
                <button type="submit" className="btn btn-primary">Registrarme</button>
            </form>
        </div>
    );
};