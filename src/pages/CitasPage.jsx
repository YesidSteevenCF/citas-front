import { useEffect, useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import CitasTabla from '../components/CitasTabla';
import CitaFormulario from '../components/CitaFormulario';
import * as api from '../api/citasApi';

/**
 * Traduce un error de axios a un mensaje para el usuario.
 * @param {Error} error - Error lanzado por una petición a la API.
 * @returns {string} Mensaje listo para mostrar en el Toast.
 */
const textoDeError = (error) => {
  // Sin respuesta: API apagada, MySQL caído o CORS
  if (!error.response) return 'No hay conexión con la API';
  // Criterio de aceptación: fecha pasada → la API responde 422
  const errores = error.response.data?.errors;
  if (errores) return Object.values(errores)[0][0];
  if (error.response.status === 404) return 'La cita ya no existe';
  return 'Error inesperado del servidor';
};

/**
 * Página del módulo de citas: une la API, la tabla y el formulario.
 * Cubre las historias de usuario listar, agendar y eliminar citas.
 */
export default function CitasPage() {
  const [citas, setCitas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [visible, setVisible] = useState(false);
  const toast = useRef(null);

  // Muestra un mensaje emergente (Toast)
  const mostrar = (severity, summary) =>
    toast.current.show({ severity, summary, life: 4000 });

  // Al abrir la página se consultan citas y pacientes
  useEffect(() => {
    const cargar = async () => {
      try {
        const [listaCitas, listaPacientes] = await Promise.all([
          api.listarCitas(),
          api.listarPacientes(),
        ]);
        setCitas(listaCitas);
        setPacientes(listaPacientes);
      } catch (error) {
        toast.current.show({
          severity: 'error',
          summary: textoDeError(error),
          life: 4000,
        });
      }
    };
    cargar();
  }, []);

  /** HU agendar cita: envía los datos a POST /api/citas */
  const guardar = async (datos) => {
    try {
      await api.crearCita(datos);
      mostrar('success', 'Cita registrada');
      setVisible(false);
      setCitas(await api.listarCitas());
      return true;
    } catch (error) {
      mostrar('error', textoDeError(error));
      return false;
    }
  };

  /** HU eliminar cita: pide confirmación y usa DELETE /api/citas/{id} */
  const eliminar = (id) => confirmDialog({
    message: '¿Eliminar esta cita?',
    header: 'Confirmar',
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Sí, eliminar',
    rejectLabel: 'Cancelar',
    acceptClassName: 'p-button-danger',
    accept: async () => {
      try {
        await api.eliminarCita(id);
        // Quita la fila sin volver a pedir toda la lista
        setCitas((lista) => lista.filter((c) => c.id !== id));
        mostrar('info', 'Cita eliminada');
      } catch (error) {
        mostrar('error', textoDeError(error));
      }
    },
  });

  return (
    <section>
      <Toast ref={toast} />
      <ConfirmDialog />
      <Button label="Nueva cita" icon="pi pi-plus"
        onClick={() => setVisible(true)} />
      <CitasTabla citas={citas} onEliminar={eliminar} />
      <CitaFormulario visible={visible}
        pacientes={pacientes} onGuardar={guardar}
        onCerrar={() => setVisible(false)} />
    </section>
  );
}