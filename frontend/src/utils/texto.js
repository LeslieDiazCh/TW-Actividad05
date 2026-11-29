export function normalizarTexto(texto) {
  return Array.from(texto)
    .map((caracter) => caracter.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase())
    .join('');
}

export function limpiarEspacios(texto) {
  return texto.trim().replace(/\s+/g, ' ');
}

export function nombreCompleto(estudiante) {
  return `${estudiante.nombres} ${estudiante.apellidos}`;
}

export function coincideConBusqueda(estudiante, busqueda) {
  const termino = normalizarTexto(limpiarEspacios(busqueda));
  if (!termino) {
    return true;
  }
  const directo = normalizarTexto(nombreCompleto(estudiante));
  const invertido = normalizarTexto(`${estudiante.apellidos} ${estudiante.nombres}`);
  return directo.includes(termino) || invertido.includes(termino);
}

export function ordenarPorApellido(estudiantes) {
  return [...estudiantes].sort(
    (a, b) => a.apellidos.localeCompare(b.apellidos, 'es') || a.nombres.localeCompare(b.nombres, 'es'),
  );
}
