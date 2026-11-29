import { limpiarEspacios, normalizarTexto } from '../utils/texto.js';

export default function Resaltado({ texto, busqueda }) {
  const termino = normalizarTexto(limpiarEspacios(busqueda));
  const posicion = termino ? normalizarTexto(texto).indexOf(termino) : -1;
  if (posicion < 0) {
    return texto;
  }
  return (
    <>
      {texto.slice(0, posicion)}
      <mark>{texto.slice(posicion, posicion + termino.length)}</mark>
      {texto.slice(posicion + termino.length)}
    </>
  );
}
