import { CloudOff, LoaderCircle, RotateCw } from 'lucide-react';

export default function EstadoCarga({ estado, error, onReintentar }) {
  if (estado === 'cargando') {
    return (
      <div className="estado" role="status">
        <LoaderCircle size={34} className="girando" aria-hidden="true" />
        <p>Cargando estudiantes...</p>
      </div>
    );
  }

  return (
    <div className="estado estado--error" role="alert">
      <CloudOff size={36} aria-hidden="true" />
      <p>{error}</p>
      <button type="button" className="boton boton--secundario" onClick={onReintentar}>
        <RotateCw size={17} />
        Reintentar
      </button>
    </div>
  );
}
