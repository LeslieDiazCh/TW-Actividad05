import { useState } from 'react';
import { LoaderCircle, Save, UserPlus, X } from 'lucide-react';
import { CARRERAS, CICLOS } from '../utils/carreras.js';
import { prepararEstudiante, validarCampo, validarEstudiante, valoresDesdeEstudiante } from '../utils/validaciones.js';

export default function FormularioEstudiante({ estudianteEnEdicion, enviando, onGuardar, onCancelar }) {
  const [valores, setValores] = useState(() => valoresDesdeEstudiante(estudianteEnEdicion));
  const [errores, setErrores] = useState({});
  const [tocados, setTocados] = useState({});
  const editando = Boolean(estudianteEnEdicion);

  const cambiar = (evento) => {
    const { name, value } = evento.target;
    const valor = name === 'codigo' ? value.replace(/\D/g, '').slice(0, 8) : value;
    setValores((anteriores) => ({ ...anteriores, [name]: valor }));
    if (tocados[name] || errores[name]) {
      setErrores((anteriores) => ({ ...anteriores, [name]: validarCampo(name, valor) }));
    }
  };

  const salir = (evento) => {
    const { name, value } = evento.target;
    setTocados((anteriores) => ({ ...anteriores, [name]: true }));
    setErrores((anteriores) => ({ ...anteriores, [name]: validarCampo(name, value) }));
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    const encontrados = validarEstudiante(valores);
    setTocados(Object.fromEntries(Object.keys(valores).map((campo) => [campo, true])));
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) {
      evento.currentTarget.querySelector(`[name="${Object.keys(encontrados)[0]}"]`)?.focus();
      return;
    }
    const resultado = await onGuardar(prepararEstudiante(valores));
    if (!resultado.ok) {
      setErrores(resultado.errores);
    }
  };

  const propiedadesCampo = (campo) => ({
    id: campo,
    name: campo,
    value: valores[campo],
    onChange: cambiar,
    onBlur: salir,
    disabled: enviando,
    'aria-invalid': Boolean(errores[campo]),
    'aria-describedby': errores[campo] ? `${campo}-error` : undefined,
  });

  const mensaje = (campo) =>
    errores[campo] ? (
      <span id={`${campo}-error`} className="campo__error" role="alert">
        {errores[campo]}
      </span>
    ) : null;

  return (
    <form className="tarjeta formulario" onSubmit={enviar} noValidate>
      <div className="tarjeta__titulo">
        <h2>{editando ? 'Editar estudiante' : 'Registrar estudiante'}</h2>
        {editando && <span className="etiqueta">Código {estudianteEnEdicion.codigo}</span>}
      </div>

      <div className="campo">
        <label htmlFor="codigo">Código de estudiante</label>
        <input {...propiedadesCampo('codigo')} inputMode="numeric" placeholder="Ej. 23200145" autoComplete="off" />
        {mensaje('codigo')}
      </div>

      <div className="campos-dobles">
        <div className="campo">
          <label htmlFor="nombres">Nombres</label>
          <input {...propiedadesCampo('nombres')} maxLength={60} autoComplete="given-name" />
          {mensaje('nombres')}
        </div>
        <div className="campo">
          <label htmlFor="apellidos">Apellidos</label>
          <input {...propiedadesCampo('apellidos')} maxLength={60} autoComplete="family-name" />
          {mensaje('apellidos')}
        </div>
      </div>

      <div className="campo">
        <label htmlFor="correo">Correo institucional</label>
        <input {...propiedadesCampo('correo')} type="email" maxLength={100} placeholder="nombre.apellido@unmsm.edu.pe" autoComplete="email" />
        {mensaje('correo')}
      </div>

      <div className="campos-dobles">
        <div className="campo">
          <label htmlFor="carrera">Carrera</label>
          <select {...propiedadesCampo('carrera')}>
            <option value="">Seleccione</option>
            {CARRERAS.map((carrera) => (
              <option key={carrera.valor} value={carrera.valor}>
                {carrera.nombre}
              </option>
            ))}
          </select>
          {mensaje('carrera')}
        </div>
        <div className="campo">
          <label htmlFor="ciclo">Ciclo</label>
          <select {...propiedadesCampo('ciclo')}>
            <option value="">Seleccione</option>
            {CICLOS.map((ciclo) => (
              <option key={ciclo} value={ciclo}>
                {ciclo}.° ciclo
              </option>
            ))}
          </select>
          {mensaje('ciclo')}
        </div>
      </div>

      <div className="formulario__acciones">
        <button type="submit" className="boton boton--primario" disabled={enviando}>
          {enviando ? <LoaderCircle size={18} className="girando" /> : editando ? <Save size={18} /> : <UserPlus size={18} />}
          {enviando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Registrar'}
        </button>
        {editando && (
          <button type="button" className="boton boton--secundario" onClick={onCancelar} disabled={enviando}>
            <X size={18} />
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
