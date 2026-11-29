import { Users } from 'lucide-react';

export default function Contador({ total, visibles, filtrando }) {
  return (
    <div className="contador" aria-live="polite">
      <span className="contador__icono" aria-hidden="true">
        <Users size={20} />
      </span>
      <div>
        <strong>{total}</strong>
        <span>{total === 1 ? 'estudiante registrado' : 'estudiantes registrados'}</span>
        {filtrando && (
          <small>
            Mostrando {visibles} de {total}
          </small>
        )}
      </div>
    </div>
  );
}
