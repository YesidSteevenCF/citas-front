import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';

/** Lista las citas. Recibe los datos y la acción por props. */
export default function CitasTabla({ citas, onEliminar }) {
  // Botón de la columna Acciones para cada fila
const acciones = (cita) => (
    <Button icon="pi pi-trash" severity="danger" text
    aria-label="Eliminar" onClick={() => onEliminar(cita.id)} />
);

return (
    <DataTable value={citas} paginator rows={5}
    emptyMessage="No hay citas registradas">
    <Column field="fecha" header="Fecha" sortable />
    <Column field="hora" header="Hora" />
    <Column field="paciente.nombres" header="Paciente" />
    <Column field="motivo" header="Motivo" />
    <Column field="estado" header="Estado" />
    <Column header="Acciones" body={acciones} />
    </DataTable>
    );
}