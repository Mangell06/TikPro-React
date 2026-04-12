import { useState } from "react";
import Login from "./components/login";
import "./App.css";

function App() {
  const [availableUsers, setAvailableUsers] = useState([
    { name: "Miguel", password: "!Lolmillon303" },
  ]);
  const [nowUser, setNowUser] = useState(null);
  console.log(nowUser);
  return (
    <>
      {!nowUser && (
        <Login availableUsers={availableUsers} setNowUser={setNowUser} />
      )}
    </>
  );
}

export default App;
