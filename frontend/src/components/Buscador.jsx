import { Search, X } from 'lucide-react';

export default function Buscador({ valor, onCambiar, deshabilitado }) {
  return (
    <div className="buscador">
      <label htmlFor="buscador" className="solo-lectores">
        Buscar estudiante por nombre
      </label>
      <Search size={18} className="buscador__icono" aria-hidden="true" />
      <input
        id="buscador"
        type="search"
        placeholder="Buscar por nombre o apellido"
        value={valor}
        onChange={(evento) => onCambiar(evento.target.value)}
        disabled={deshabilitado}
        autoComplete="off"
        maxLength={80}
      />
      {valor && (
        <button type="button" className="buscador__limpiar" onClick={() => onCambiar('')} aria-label="Limpiar búsqueda">
          <X size={16} />
        </button>
      )}
    </div>
  );
}
