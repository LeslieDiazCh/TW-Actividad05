import { SearchX, UserRound } from 'lucide-react';
import FilaEstudiante from './FilaEstudiante.jsx';

export default function ListaEstudiantes({ estudiantes, busqueda, enEdicionId, eliminandoId, onEditar, onEliminar }) {
  if (estudiantes.length === 0) {
    return busqueda.trim() ? (
      <div className="vacio">
        <SearchX size={36} aria-hidden="true" />
        <p>No se encontraron estudiantes que coincidan con «{busqueda.trim()}».</p>
      </div>
    ) : (
      <div className="vacio">
        <UserRound size={36} aria-hidden="true" />
        <p>Aún no hay estudiantes registrados. Use el formulario para agregar el primero.</p>
      </div>
    );
  }

  return (
    <div className="tabla-contenedor">
      <table className="tabla">
        <thead>
          <tr>
            <th scope="col">Código</th>
            <th scope="col">Estudiante</th>
            <th scope="col">Carrera</th>
            <th scope="col">Ciclo</th>
            <th scope="col">
              <span className="solo-lectores">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((estudiante) => (
            <FilaEstudiante
              key={estudiante.id}
              estudiante={estudiante}
              busqueda={busqueda}
              enEdicion={estudiante.id === enEdicionId}
              eliminando={estudiante.id === eliminandoId}
              bloqueado={eliminandoId !== null}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
