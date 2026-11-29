const URL_API = (import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api').replace(/\/$/, '');
const TIEMPO_LIMITE_MS = 10000;

const MENSAJES_POR_ESTADO = {
  400: 'Revise los datos ingresados.',
  404: 'El estudiante ya no existe.',
  409: 'El estudiante ya se encuentra registrado.',
  500: 'Ocurrió un error en el servidor. Intente nuevamente.',
};

export class ErrorApi extends Error {
  constructor(mensaje, estado = 0, errores = {}) {
    super(mensaje);
    this.name = 'ErrorApi';
    this.estado = estado;
    this.errores = errores;
  }
}

async function solicitar(ruta, { metodo = 'GET', cuerpo, senal } = {}) {
  const controlador = new AbortController();
  let tiempoAgotado = false;
  const temporizador = setTimeout(() => {
    tiempoAgotado = true;
    controlador.abort();
  }, TIEMPO_LIMITE_MS);
  const cancelar = () => controlador.abort();
  senal?.addEventListener('abort', cancelar);

  try {
    const respuesta = await fetch(`${URL_API}${ruta}`, {
      method: metodo,
      headers: cuerpo ? { 'Content-Type': 'application/json' } : undefined,
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
      signal: controlador.signal,
    });
    if (respuesta.status === 204) {
      return null;
    }
    const datos = await respuesta.json().catch(() => null);
    if (!respuesta.ok) {
      throw new ErrorApi(
        datos?.mensaje ?? MENSAJES_POR_ESTADO[respuesta.status] ?? 'No se pudo completar la solicitud.',
        respuesta.status,
        datos?.errores ?? {},
      );
    }
    return datos;
  } catch (error) {
    if (error instanceof ErrorApi || senal?.aborted) {
      throw error;
    }
    if (tiempoAgotado) {
      throw new ErrorApi('El servidor tardó demasiado en responder. Intente nuevamente.');
    }
    throw new ErrorApi('No se pudo conectar con el servidor. Verifique que la API esté en ejecución.');
  } finally {
    clearTimeout(temporizador);
    senal?.removeEventListener('abort', cancelar);
  }
}

export const estudiantesApi = {
  listar: (senal) => solicitar('/estudiantes', { senal }),
  registrar: (estudiante) => solicitar('/estudiantes', { metodo: 'POST', cuerpo: estudiante }),
  actualizar: (id, estudiante) => solicitar(`/estudiantes/${id}`, { metodo: 'PUT', cuerpo: estudiante }),
  eliminar: (id) => solicitar(`/estudiantes/${id}`, { metodo: 'DELETE' }),
};
