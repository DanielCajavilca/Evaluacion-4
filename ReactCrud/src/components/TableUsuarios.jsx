import { Usuarios } from "../pages/Usuarios";
import './TableUsuarios.css';

export function TableInfo({ data }) {
  return (
    
    <div className="tabla-Usuarios">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Direccion</th>
            <th>Edad</th>
          </tr>
        </thead>
        <tbody>
          {data.map((Usuarios) => (
            <tr key={Usuarios.id}>
              <td>{Usuarios.IdUsuario}</td>
              <td>{Usuarios.Nombre}</td>
              <td>{Usuarios.Apellido}</td>
              <td>{Usuarios.Direccion}</td>
              <td>{Usuarios.Edad}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="botones">
        <button className="btn-agregar">Agregar Usuario</button>
        <button className="btn-editar">Editar Usuario</button>
        <button className="btn-eliminar">Eliminar Usuario</button>
      </div>
    </div>
  );
}
