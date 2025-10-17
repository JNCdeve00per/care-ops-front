import * as yup from 'yup'

// Auth validators
export const loginSchema = yup.object({
  email: yup
    .string()
    .email('Email inválido')
    .required('El email es requerido'),
  password: yup
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es requerida'),
})

export const registerSchema = yup.object({
  nombre: yup.string().required('El nombre es requerido'),
  email: yup
    .string()
    .email('Email inválido')
    .required('El email es requerido'),
  password: yup
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es requerida'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Las contraseñas no coinciden')
    .required('Confirma tu contraseña'),
  rol: yup.string().required('El rol es requerido'),
})

// Residente validators
export const residenteSchema = yup.object({
  nombre: yup.string().required('El nombre es requerido'),
  apellido: yup.string().required('El apellido es requerido'),
  fechaNacimiento: yup
    .date()
    .required('La fecha de nacimiento es requerida')
    .max(new Date(), 'La fecha no puede ser futura'),
  documento: yup.string().required('El documento es requerido'),
  genero: yup.string().required('El género es requerido'),
  fechaIngreso: yup.date().required('La fecha de ingreso es requerida'),
  habitacion: yup.string(),
  contactoEmergencia: yup.object({
    nombre: yup.string().required('El nombre del contacto es requerido'),
    telefono: yup.string().required('El teléfono del contacto es requerido'),
    relacion: yup.string().required('La relación es requerida'),
  }),
  observaciones: yup.string(),
})

// Medicamento validators
export const medicamentoSchema = yup.object({
  nombreMedicamento: yup
    .string()
    .required('El nombre del medicamento es requerido'),
  dosis: yup.string().required('La dosis es requerida'),
  via: yup.string().required('La vía de administración es requerida'),
  frecuencia: yup.string().required('La frecuencia es requerida'),
  horarios: yup
    .array()
    .of(yup.string())
    .min(1, 'Debe especificar al menos un horario'),
  fechaInicio: yup.date().required('La fecha de inicio es requerida'),
  fechaFin: yup.date().nullable(),
  prescriptor: yup.string(),
  observaciones: yup.string(),
})

// Vacuna validators
export const vacunaSchema = yup.object({
  nombreVacuna: yup.string().required('El nombre de la vacuna es requerido'),
  fechaAplicacion: yup
    .date()
    .required('La fecha de aplicación es requerida'),
  proximaDosis: yup.date().nullable(),
  lote: yup.string(),
  aplicadoPor: yup.string(),
  observaciones: yup.string(),
})

// Horario comida validators
export const horarioComidaSchema = yup.object({
  tipoComida: yup.string().required('El tipo de comida es requerido'),
  horario: yup.string().required('El horario es requerido'),
  dietaEspecial: yup.string(),
  observaciones: yup.string(),
})

// Actividad validators
export const actividadSchema = yup.object({
  nombre: yup.string().required('El nombre de la actividad es requerido'),
  descripcion: yup.string(),
  tipo: yup.string().required('El tipo de actividad es requerido'),
  fechaHora: yup.date().required('La fecha y hora son requeridas'),
  duracion: yup
    .number()
    .required('La duración es requerida')
    .min(1, 'La duración debe ser al menos 1 minuto'),
  residentes: yup
    .array()
    .of(yup.string())
    .min(1, 'Debe seleccionar al menos un residente'),
  observaciones: yup.string(),
})

// Control médico validators
export const controlMedicoSchema = yup.object({
  tipoControl: yup.string().required('El tipo de control es requerido'),
  fechaHora: yup.date().required('La fecha y hora son requeridas'),
  medico: yup.string().required('El médico es requerido'),
  diagnostico: yup.string(),
  tratamiento: yup.string(),
  proximoControl: yup.date().nullable(),
  observaciones: yup.string(),
})

// Costo validators
export const costoSchema = yup.object({
  mes: yup
    .number()
    .required('El mes es requerido')
    .min(1, 'Mes inválido')
    .max(12, 'Mes inválido'),
  año: yup
    .number()
    .required('El año es requerido')
    .min(2000, 'Año inválido'),
  costoHospedaje: yup
    .number()
    .required('El costo de hospedaje es requerido')
    .min(0, 'El costo no puede ser negativo'),
  costoMedicamentos: yup
    .number()
    .required('El costo de medicamentos es requerido')
    .min(0, 'El costo no puede ser negativo'),
  costoAtencion: yup
    .number()
    .required('El costo de atención es requerido')
    .min(0, 'El costo no puede ser negativo'),
  otrosCostos: yup
    .number()
    .min(0, 'El costo no puede ser negativo'),
  observaciones: yup.string(),
})
