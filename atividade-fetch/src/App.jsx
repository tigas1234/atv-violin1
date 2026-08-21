import { useEffect, useState } from "react";
import ListaUsuarios from "./ListaUsuarios";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data));
  }, []);

  return (
    <div>
      <h1>Usuários</h1>
      <ListaUsuarios usuarios={usuarios} />
    </div>
  );
}

export default App;