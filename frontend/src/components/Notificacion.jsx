import { useEffect } from 'react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';

const DURACION_MS = 4500;

export default function Notificacion({ notificacion, onCerrar }) {
  useEffect(() => {
    if (!notificacion) {
      return undefined;
    }
    const temporizador = setTimeout(onCerrar, DURACION_MS);
    return () => clearTimeout(temporizador);
  }, [notificacion, onCerrar]);

  return (
    <div className="notificaciones" aria-live="polite">
      {notificacion && (
        <div className={`notificacion notificacion--${notificacion.tipo}`} role={notificacion.tipo === 'error' ? 'alert' : 'status'}>
          {notificacion.tipo === 'exito' ? <CircleCheck size={20} aria-hidden="true" /> : <CircleAlert size={20} aria-hidden="true" />}
          <p>{notificacion.mensaje}</p>
          <button type="button" onClick={onCerrar} aria-label="Cerrar notificación">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
