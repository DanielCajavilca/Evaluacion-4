import { useEffect, useState } from "react";
import { TableInfo } from "../components/TableUsuarios";

export function Usuarios() {
  const [Usuarios, setUsuarios] = useState([]);

const _url ="http://localhost:3000/Usuarios";

  useEffect(() => {
    fetch(_url)
      .then((response) => response.json())
      .then((data) => setUsuarios(data));
  }, []);

  return (
    <div>
      <h1>Usuarios</h1>
      <TableInfo data={Usuarios} />
    </div>
  );
}

