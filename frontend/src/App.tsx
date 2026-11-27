import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

function App() {
  const [message, setMessage] = useState("Cargando...");

  useEffect(() => {
    fetch(`${API_URL}/api/v1/health`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("No pude conectar con el backend"));
  }, []);

  return <h1>{message}</h1>;
}

export default App;
