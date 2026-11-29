import { useEffect, useRef } from 'react';
import { LoaderCircle, TriangleAlert } from 'lucide-react';
import { nombreCompleto } from '../utils/texto.js';

export default function DialogoConfirmacion({ estudiante, procesando, onConfirmar, onCancelar }) {
  const dialogo = useRef(null);

  useEffect(() => {
    const elemento = dialogo.current;
    if (estudiante && !elemento.open) {
      elemento.showModal();
    }
    if (!estudiante && elemento.open) {
      elemento.close();
    }
  }, [estudiante]);

  const cancelar = (evento) => {
    evento.preventDefault();
    if (!procesando) {
      onCancelar();
    }
  };

  return (
    <dialog ref={dialogo} className="dialogo" onCancel={cancelar} aria-labelledby="dialogo-titulo">
      {estudiante && (
        <>
          <span className="dialogo__icono" aria-hidden="true">
            <TriangleAlert size={26} />
          </span>
          <h2 id="dialogo-titulo">Eliminar estudiante</h2>
          <p>
            ¿Desea retirar a <strong>{nombreCompleto(estudiante)}</strong> (código {estudiante.codigo}) de la lista? Esta acción no se
            puede deshacer.
          </p>
          <div className="dialogo__acciones">
            <button type="button" className="boton boton--secundario" onClick={cancelar} disabled={procesando} autoFocus>
              Cancelar
            </button>
            <button type="button" className="boton boton--peligro" onClick={onConfirmar} disabled={procesando}>
              {procesando && <LoaderCircle size={17} className="girando" />}
              {procesando ? 'Eliminando...' : 'Eliminar'}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
