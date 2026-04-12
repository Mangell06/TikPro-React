import { useState } from "react";
function handleLoginSubmit(event, availableUsers, setError) {
  event.preventDefault();
  const loginData = new FormData(event.currentTarget);
  const user = {
    name: loginData.get("inname"),
    password: loginData.get("inpass"),
  };
  const foundUser = availableUsers.find(
    (u) => u.name === user.name && u.password === user.password,
  );

  if (foundUser) {
    return foundUser;
  }
  setError("El usuario o contraseña es incorrecto");
  return null;
}

export default function Login({ availableUsers, setNowUser }) {
  const [error, setError] = useState(null);
  return (
    <form
      className="form-login"
      method="post"
      onSubmit={(event) => {
        setNowUser(handleLoginSubmit(event, availableUsers, setError));
      }}
    >
      <h2>Iniciar Sessió</h2>
      <div>
        <p className="text-error">{error && error}</p>
        <label htmlFor="inname">Nom d'usuari</label>
        <input
          type="text"
          id="inname"
          name="inname"
          placeholder="Nom d'usuari"
        />
      </div>
      <div>
        <label htmlFor="inpass">Contrasenya</label>
        <input
          type="password"
          id="inpass"
          name="inpass"
          placeholder="********"
        />
      </div>
      <button id="loginButton">Iniciar Sessió</button>
      <a href="/register">Donar d'alta a l'usuari</a>
      <button className="simLink">M'he oblidat de la contraseña</button>
    </form>
  );
}
