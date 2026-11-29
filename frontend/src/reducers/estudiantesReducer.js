import { ordenarPorApellido } from '../utils/texto.js';

export const ACCIONES = Object.freeze({
  CARGAR: 'cargar',
  AGREGAR: 'agregar',
  ACTUALIZAR: 'actualizar',
  ELIMINAR: 'eliminar',
});

export function estudiantesReducer(estudiantes, accion) {
  switch (accion.tipo) {
    case ACCIONES.CARGAR:
      return ordenarPorApellido(accion.estudiantes);
    case ACCIONES.AGREGAR:
      return ordenarPorApellido([...estudiantes, accion.estudiante]);
    case ACCIONES.ACTUALIZAR:
      return ordenarPorApellido(
        estudiantes.map((estudiante) => (estudiante.id === accion.estudiante.id ? accion.estudiante : estudiante)),
      );
    case ACCIONES.ELIMINAR:
      return estudiantes.filter((estudiante) => estudiante.id !== accion.id);
    default:
      throw new Error(`Acción no soportada: ${accion.tipo}`);
  }
}
