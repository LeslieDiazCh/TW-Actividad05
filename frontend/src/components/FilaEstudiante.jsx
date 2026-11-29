import { LoaderCircle, Pencil, Trash2 } from 'lucide-react';
import { nombreCarrera } from '../utils/carreras.js';
import { nombreCompleto } from '../utils/texto.js';
import Resaltado from './Resaltado.jsx';

export default function FilaEstudiante({ estudiante, busqueda, enEdicion, eliminando, bloqueado, onEditar, onEliminar }) {
  const nombre = nombreCompleto(estudiante);
  return (
    <tr className={enEdicion ? 'fila--edicion' : undefined}>
      <td data-titulo="Código" className="monoespaciado">
        {estudiante.codigo}
      </td>
      <td data-titulo="Estudiante">
        <strong>
          <Resaltado texto={nombre} busqueda={busqueda} />
        </strong>
        <small>{estudiante.correo}</small>
      </td>
      <td data-titulo="Carrera">{nombreCarrera(estudiante.carrera)}</td>
      <td data-titulo="Ciclo">{estudiante.ciclo}.°</td>
      <td className="acciones">
        <button
          type="button"
          className="boton-icono"
          onClick={() => onEditar(estudiante)}
          disabled={bloqueado}
          aria-label={`Editar a ${nombre}`}
          title="Editar"
        >
          <Pencil size={17} />
        </button>
        <button
          type="button"
          className="boton-icono boton-icono--peligro"
          onClick={() => onEliminar(estudiante)}
          disabled={bloqueado}
          aria-label={`Eliminar a ${nombre}`}
          title="Eliminar"
        >
          {eliminando ? <LoaderCircle size={17} className="girando" /> : <Trash2 size={17} />}
        </button>
      </td>
    </tr>
  );
}
