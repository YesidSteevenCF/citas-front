import { Menubar } from 'primereact/menubar';
import CitasPage from './pages/CitasPage';

// Opciones del menú principal
const MENU = [
  { label: 'Citas', icon: 'pi pi-calendar' },
  { label: 'Pacientes', icon: 'pi pi-users' },
];

/** Estructura general de la aplicación: menú principal y página de citas. */
export default function App() {
  return (
    <main style={{ maxWidth: 1000, margin: '0 auto' }}>
      <Menubar model={MENU} />
      <h1>Gestión de citas</h1>
      <CitasPage />
    </main>
  );
}