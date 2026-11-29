import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import Buscador from './components/Buscador.jsx';
import Contador from './components/Contador.jsx';
import DialogoConfirmacion from './components/DialogoConfirmacion.jsx';
import Encabezado from './components/Encabezado.jsx';
import EstadoCarga from './components/EstadoCarga.jsx';
import FormularioEstudiante from './components/FormularioEstudiante.jsx';
import ListaEstudiantes from './components/ListaEstudiantes.jsx';
import Notificacion from './components/Notificacion.jsx';
import { ACCIONES, estudiantesReducer } from './reducers/estudiantesReducer.js';
import { estudiantesApi } from './services/estudiantesApi.js';
import { coincideConBusqueda, nombreCompleto } from './utils/texto.js';

export default function App() {
  const [estudiantes, dispatch] = useReducer(estudiantesReducer, []);
  const [carga, setCarga] = useState({ estado: 'cargando', error: '' });
  const [intentoCarga, setIntentoCarga] = useState(0);
  const [busqueda, setBusqueda] = useState('');
  const [estudianteEnEdicion, setEstudianteEnEdicion] = useState(null);
  const [versionFormulario, setVersionFormulario] = useState(0);
  const [enviando, setEnviando] = useState(false);
  const [porEliminar, setPorEliminar] = useState(null);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [notificacion, setNotificacion] = useState(null);

  useEffect(() => {
    const controlador = new AbortController();
    estudiantesApi
      .listar(controlador.signal)
      .then((datos) => {
        dispatch({ tipo: ACCIONES.CARGAR, estudiantes: datos });
        setCarga({ estado: 'listo', error: '' });
      })
      .catch((error) => {
        if (!controlador.signal.aborted) {
          setCarga({ estado: 'error', error: error.message });
        }
      });
    return () => controlador.abort();
  }, [intentoCarga]);

  const visibles = useMemo(
    () => estudiantes.filter((estudiante) => coincideConBusqueda(estudiante, busqueda)),
    [estudiantes, busqueda],
  );

  const notificar = (tipo, mensaje) => setNotificacion({ tipo, mensaje, id: Date.now() });
  const cerrarNotificacion = useCallback(() => setNotificacion(null), []);

  const reintentarCarga = () => {
    setCarga({ estado: 'cargando', error: '' });
    setIntentoCarga((intento) => intento + 1);
  };

  const retirarDeLaLista = (id) => {
    dispatch({ tipo: ACCIONES.ELIMINAR, id });
    setEstudianteEnEdicion((actual) => (actual?.id === id ? null : actual));
  };

  const guardar = async (datos) => {
    setEnviando(true);
    try {
      if (estudianteEnEdicion) {
        const actualizado = await estudiantesApi.actualizar(estudianteEnEdicion.id, datos);
        dispatch({ tipo: ACCIONES.ACTUALIZAR, estudiante: actualizado });
        setEstudianteEnEdicion(null);
        notificar('exito', `Se actualizaron los datos de ${nombreCompleto(actualizado)}.`);
      } else {
        const registrado = await estudiantesApi.registrar(datos);
        dispatch({ tipo: ACCIONES.AGREGAR, estudiante: registrado });
        setVersionFormulario((version) => version + 1);
        notificar('exito', `Se registró a ${nombreCompleto(registrado)} correctamente.`);
      }
      return { ok: true };
    } catch (error) {
      if (error.estado === 404 && estudianteEnEdicion) {
        retirarDeLaLista(estudianteEnEdicion.id);
      }
      notificar('error', error.message);
      return { ok: false, errores: error.errores ?? {} };
    } finally {
      setEnviando(false);
    }
  };

  const confirmarEliminacion = async () => {
    const estudiante = porEliminar;
    setEliminandoId(estudiante.id);
    try {
      await estudiantesApi.eliminar(estudiante.id);
      retirarDeLaLista(estudiante.id);
      notificar('exito', `Se retiró a ${nombreCompleto(estudiante)} de la lista.`);
    } catch (error) {
      if (error.estado === 404) {
        retirarDeLaLista(estudiante.id);
      }
      notificar('error', error.message);
    } finally {
      setEliminandoId(null);
      setPorEliminar(null);
    }
  };

  const editar = (estudiante) => {
    setEstudianteEnEdicion(estudiante);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const listo = carga.estado === 'listo';

  return (
    <>
      <Encabezado />
      <main className="contenedor principal">
        <section className="columna-formulario" aria-label="Formulario de estudiantes">
          <FormularioEstudiante
            key={estudianteEnEdicion ? `editar-${estudianteEnEdicion.id}` : `nuevo-${versionFormulario}`}
            estudianteEnEdicion={estudianteEnEdicion}
            enviando={enviando}
            onGuardar={guardar}
            onCancelar={() => setEstudianteEnEdicion(null)}
          />
        </section>

        <section className="tarjeta columna-lista" aria-labelledby="titulo-lista">
          <div className="lista__cabecera">
            <h2 id="titulo-lista">Estudiantes registrados</h2>
            <Contador total={estudiantes.length} visibles={visibles.length} filtrando={busqueda.trim() !== ''} />
          </div>
          <Buscador valor={busqueda} onCambiar={setBusqueda} deshabilitado={!listo} />
          {listo ? (
            <ListaEstudiantes
              estudiantes={visibles}
              busqueda={busqueda}
              enEdicionId={estudianteEnEdicion?.id}
              eliminandoId={eliminandoId}
              onEditar={editar}
              onEliminar={setPorEliminar}
            />
          ) : (
            <EstadoCarga estado={carga.estado} error={carga.error} onReintentar={reintentarCarga} />
          )}
        </section>
      </main>

      <DialogoConfirmacion
        estudiante={porEliminar}
        procesando={eliminandoId !== null}
        onConfirmar={confirmarEliminacion}
        onCancelar={() => setPorEliminar(null)}
      />
      <Notificacion key={notificacion?.id} notificacion={notificacion} onCerrar={cerrarNotificacion} />
    </>
  );
}
