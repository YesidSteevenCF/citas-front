// src/api/citasApi.js: único lugar que habla con la API
import axios from 'axios';

/** Cliente HTTP con la URL base definida en el .env */
const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { Accept: 'application/json' },
});

/** GET /api/citas: devuelve las citas con su paciente. */
export const listarCitas = () =>
    http.get('/citas').then((res) => res.data);

/** POST /api/citas: crea una cita (la API valida los datos). */
export const crearCita = (cita) =>
    http.post('/citas', cita).then((res) => res.data);

/** DELETE /api/citas/{id}: elimina una cita (responde 204). */
export const eliminarCita = (id) => http.delete(`/citas/${id}`);

/** GET /api/pacientes: lista para el Dropdown del formulario. */
export const listarPacientes = () =>
    http.get('/pacientes').then((res) => res.data);