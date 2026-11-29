import { GraduationCap } from 'lucide-react';

export default function Encabezado() {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__contenido">
        <span className="encabezado__logo" aria-hidden="true">
          <GraduationCap size={26} />
        </span>
        <div>
          <h1>Gestión de Estudiantes</h1>
          <p>Facultad de Ingeniería de Sistemas e Informática · UNMSM</p>
        </div>
      </div>
    </header>
  );
}
