import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function LoginPage() {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!userName.trim()) return;

    const userData = {
      id: 1,
      name: userName,
    };

    login(userData);

    navigate("/dashboard");
  };

  return (
    <div className="page-container">
      <h1>Iniciar sesion</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">
          Nombre de usuario:
          <input
            type="text"
            placeholder="Escribe tu nombre"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </label>
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}

export default LoginPage;
