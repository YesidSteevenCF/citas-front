import { useEffect, useState } from 'react';
import CitasTabla from '../components/CitasTabla';
import * as api from '../api/citasApi';

/** Página del módulo: une la API y la tabla. */
export default function CitasPage() {
const [citas, setCitas] = useState([]);

  // Al abrir la página se consultan las citas
useEffect(() => {
    api.listarCitas().then(setCitas);
}, []);

  // Provisional: la eliminación real se implementa el viernes
    return <CitasTabla citas={citas} onEliminar={() => {}} />;
}