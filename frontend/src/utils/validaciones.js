import { CARRERAS } from './carreras.js';
import { limpiarEspacios } from './texto.js';

const SOLO_LETRAS = /^\p{L}{2,}(?:[ '-]+\p{L}+)*$/u;
const CORREO_INSTITUCIONAL = /^[\w.+-]+@unmsm\.edu\.pe$/i;

export const ESTUDIANTE_VACIO = {
  codigo: '',
  nombres: '',
  apellidos: '',
  correo: '',
  carrera: '',
  ciclo: '',
};

function validarNombre(valor, etiqueta) {
  const texto = limpiarEspacios(valor);
  if (!texto) return `${etiqueta} son obligatorios`;
  if (texto.length > 60) return `${etiqueta} no pueden superar los 60 caracteres`;
  if (!SOLO_LETRAS.test(texto)) return `${etiqueta} solo pueden contener letras`;
  return '';
}

const REGLAS = {
  codigo: (valor) => {
    const texto = valor.trim();
    if (!texto) return 'El código es obligatorio';
    if (!/^\d{8}$/.test(texto)) return 'El código debe tener 8 dígitos';
    return '';
  },
  nombres: (valor) => validarNombre(valor, 'Los nombres'),
  apellidos: (valor) => validarNombre(valor, 'Los apellidos'),
  correo: (valor) => {
    const texto = valor.trim();
    if (!texto) return 'El correo es obligatorio';
    if (texto.length > 100) return 'El correo no puede superar los 100 caracteres';
    if (!CORREO_INSTITUCIONAL.test(texto)) return 'El correo debe ser institucional (@unmsm.edu.pe)';
    return '';
  },
  carrera: (valor) => {
    if (!valor) return 'La carrera es obligatoria';
    if (!CARRERAS.some((carrera) => carrera.valor === valor)) return 'La carrera seleccionada no es válida';
    return '';
  },
  ciclo: (valor) => {
    if (valor === '') return 'El ciclo es obligatorio';
    const numero = Number(valor);
    if (!Number.isInteger(numero) || numero < 1 || numero > 10) return 'El ciclo debe estar entre 1 y 10';
    return '';
  },
};

export function validarCampo(campo, valor) {
  return REGLAS[campo](valor);
}

export function validarEstudiante(valores) {
  return Object.fromEntries(
    Object.keys(REGLAS)
      .map((campo) => [campo, validarCampo(campo, valores[campo])])
      .filter(([, mensaje]) => mensaje),
  );
}

export function prepararEstudiante(valores) {
  return {
    codigo: valores.codigo.trim(),
    nombres: limpiarEspacios(valores.nombres),
    apellidos: limpiarEspacios(valores.apellidos),
    correo: valores.correo.trim().toLowerCase(),
    carrera: valores.carrera,
    ciclo: Number(valores.ciclo),
  };
}

export function valoresDesdeEstudiante(estudiante) {
  if (!estudiante) return ESTUDIANTE_VACIO;
  return {
    codigo: estudiante.codigo,
    nombres: estudiante.nombres,
    apellidos: estudiante.apellidos,
    correo: estudiante.correo,
    carrera: estudiante.carrera,
    ciclo: String(estudiante.ciclo),
  };
}
