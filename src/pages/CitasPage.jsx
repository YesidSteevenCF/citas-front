import { useEffect, useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import CitasTabla from '../components/CitasTabla';
import CitaFormulario from '../components/CitaFormulario';
import * as api from '../api/citasApi';

/** Página del módulo: une la API, la tabla y el formulario. */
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
    api.listarCitas().then(setCitas);
    api.listarPacientes().then(setPacientes);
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
      if (!error.response) {
        // Sin respuesta: API apagada, MySQL caído o CORS
        mostrar('error', 'No hay conexión con la API');
      } else {
        // 422: Laravel envía los errores de validación por campo
        const errores = error.response.data?.errors;
        mostrar('error', errores
          ? Object.values(errores)[0][0]
          : 'Error inesperado del servidor');
      }
      return false;
    }
  };

  return (
    <section>
      <Toast ref={toast} />
      <Button label="Nueva cita" icon="pi pi-plus"
        onClick={() => setVisible(true)} />
      {/* Provisional: la eliminación real se implementa el viernes */}
      <CitasTabla citas={citas} onEliminar={() => {}} />
      <CitaFormulario visible={visible}
        pacientes={pacientes} onGuardar={guardar}
        onCerrar={() => setVisible(false)} />
    </section>
  );
}