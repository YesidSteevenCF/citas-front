# Citas Front

Interfaz web en React del módulo de citas médicas. Consume la API REST
de Laravel + MySQL desarrollada en la AA3-EV01 (repositorio `citas_db`).

Evidencia: GA7-220501096-AA4-EV03 · Ficha: [3336048]

## Funcionalidades

Basadas en las historias de usuario del proyecto:

- Listar citas con paciente, fecha, hora, motivo y estado (paginación y orden por fecha).
- Agendar una cita desde un formulario en una ventana emergente.
- Eliminar una cita con confirmación previa.
- Mensajes de éxito y de error: validación (422), cita inexistente (404),
  error del servidor y falta de conexión con la API.

## Tecnologías

| Herramienta | Versión | Uso |
|---|---|---|
| React | 19.3.3 | Construcción de la interfaz |
| Vite | 8.4.1 | Creación y ejecución del proyecto |
| PrimeReact | 10.x | Componentes visuales |
| PrimeIcons | 8.1.0 | Íconos |
| axios | 1.22.0 | Peticiones HTTP a la API |
| oxlint | 1.96.0 | Linter del estándar de codificación |

Componentes de PrimeReact usados: Menubar, DataTable, Column, Dialog,
InputText, Dropdown, Button, Toast y ConfirmDialog.

## Requisitos

- Node.js (versión LTS) y npm
- La API de citas en ejecución (ver el repositorio `citas_db`)

## Instalación

1. Clonar el repositorio:

        git clone https://github.com/YesidSteevenCF/citas-front.git
        cd citas-front

2. Instalar dependencias:

        npm install

3. Crear el archivo `.env` a partir del ejemplo:

        copy .env.example .env

   Contenido (URL de la API):

        VITE_API_URL=http://127.0.0.1:8000/api

4. Con la API y MySQL encendidos, ejecutar el front:

        npm run dev

   La aplicación queda en `http://localhost:5173`.

Después de editar el `.env`, detener `npm run dev` y volver a ejecutarlo.

## API que consume

URL base: `http://127.0.0.1:8000/api`

| Método | Endpoint | Uso en el front |
|---|---|---|
| GET | `/citas` | Listar citas (incluye el paciente) |
| POST | `/citas` | Agendar una cita |
| DELETE | `/citas/{id}` | Eliminar una cita |
| GET | `/pacientes` | Llenar el Dropdown del formulario |

## Estructura

    src/
    ├── api/citasApi.js            # único lugar que habla con la API
    ├── components/
    │   ├── CitasTabla.jsx         # tabla de citas
    │   └── CitaFormulario.jsx     # formulario para agendar
    ├── pages/CitasPage.jsx        # une API, tabla y formulario
    ├── App.jsx                    # menú y página
    └── main.jsx                   # punto de entrada, tema e íconos

## Estándar de codificación

Convenciones de React más las reglas de oxlint de la plantilla de Vite.

| Elemento | Convención | Ejemplo |
|---|---|---|
| Componentes | PascalCase, un archivo `.jsx` | `CitasTabla.jsx` |
| Funciones y variables | camelCase | `listarCitas`, `textoDeError` |
| Hooks | Prefijo `use` | `useState`, `useEffect` |
| Props de eventos | Prefijo `on` | `onGuardar`, `onEliminar` |
| Constantes | MAYÚSCULAS | `MENU`, `VACIA` |
| Carpetas | minúsculas, una por responsabilidad | `api/`, `components/`, `pages/` |

- Los componentes y funciones llevan comentarios JSDoc.
- Los comentarios explican el motivo o la regla de negocio, no repiten el código.
- Commits con prefijos `chore`, `feat`, `style` y `docs`.

Verificación del estándar:

    npm run lint

## Pruebas

Capturas de cada caso en la carpeta `docs/`:

| Caso | Resultado esperado | Captura |
|---|---|---|
| Registrar con datos correctos | Mensaje de éxito y la cita aparece en la tabla | `docs/01-registro-exitoso.png` |
| Registrar con fecha pasada | Mensaje de validación de la API (422) | `docs/02-fecha-pasada.png` |
| Registrar con campo vacío | Mensaje de campo requerido (422) | `docs/03-campo-requerido.png` |
| Registrar con la API apagada | "No hay conexión con la API" | `docs/04-sin-conexion.png` |
| Confirmar antes de eliminar | Ventana de confirmación | `docs/05-confirmar-eliminar.png` |
| Eliminar una cita | La cita sale de la tabla | `docs/06-cita-eliminada.png` |
| Recargar con la API apagada | Mensaje de conexión | `docs/07-recarga-sin-api.png` |

## Uso de inteligencia artificial

Se utilizó Claude (Anthropic) como tutor durante el desarrollo: guía paso
a paso, explicación de conceptos de React y de errores, y apoyo en la
redacción de la documentación. El código fue revisado, probado y
comprendido por el autor.

## Autor

- Yesid Steeven Cocunubo Forero