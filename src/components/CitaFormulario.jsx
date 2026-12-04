import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

// Valores iniciales del formulario
const VACIA = {
paciente_id: null, fecha: '', hora: '', motivo: '',
};

/**
 * Diálogo con el formulario controlado para agendar una cita.
 * @param {object} props
 * @param {boolean} props.visible - Indica si el diálogo está abierto.
 * @param {Array<object>} props.pacientes - Opciones del Dropdown.
 * @param {(cita: object) => Promise<boolean>} props.onGuardar - Devuelve true si la API aceptó los datos.
 * @param {() => void} props.onCerrar - Cierra el diálogo.
 */
export default function CitaFormulario(
    { visible, pacientes, onGuardar, onCerrar }) {
const [cita, setCita] = useState(VACIA);

  // Cambia un campo sin perder los demás
const cambiar = (campo, valor) =>
    setCita({ ...cita, [campo]: valor });

  // Guarda y, solo si salió bien, deja el formulario limpio
const guardar = async () => {
    const exito = await onGuardar(cita);
    if (exito) setCita(VACIA);
};

return (
    <Dialog header="Nueva cita" visible={visible}
    onHide={onCerrar} style={{ width: '28rem' }}>
    <div style={{ display: 'grid', gap: '0.75rem' }}>
        <Dropdown value={cita.paciente_id}
        options={pacientes} optionLabel="nombres"
        optionValue="id" placeholder="Paciente"
        onChange={(e) => cambiar('paciente_id', e.value)} />
        <InputText type="date" value={cita.fecha}
        onChange={(e) => cambiar('fecha', e.target.value)} />
        <InputText type="time" value={cita.hora}
        onChange={(e) => cambiar('hora', e.target.value)} />
        <InputText placeholder="Motivo" value={cita.motivo}
        onChange={(e) => cambiar('motivo', e.target.value)} />
        <Button label="Guardar" icon="pi pi-check"
        onClick={guardar} />
    </div>
    </Dialog>
);
}