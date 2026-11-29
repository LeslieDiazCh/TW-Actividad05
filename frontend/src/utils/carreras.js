export const CARRERAS = [
  { valor: 'INGENIERIA_DE_SOFTWARE', nombre: 'Ingeniería de Software' },
  { valor: 'INGENIERIA_DE_SISTEMAS', nombre: 'Ingeniería de Sistemas' },
  { valor: 'CIENCIAS_DE_LA_COMPUTACION', nombre: 'Ciencias de la Computación' },
];

export const CICLOS = Array.from({ length: 10 }, (_, indice) => indice + 1);

export function nombreCarrera(valor) {
  return CARRERAS.find((carrera) => carrera.valor === valor)?.nombre ?? valor;
}
