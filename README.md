# Postales Digitales

Esta es una aplicación web para crear y compartir postales digitales con amigos y familiares que estoy desarrollando como proyecto educativo.

## Tecnologías utilizadas

- Next.js
- React
- JavaScript
- CSS
- Supabase (autenticación y PostgreSQL)

## Funcionalidades implementadas

- Página de inicio para usuarios registrados y visitantes.
- Registro e inicio de sesión de usuarios.
- Cierre de sesión.
- Interfaz para crear postales.
- Selección de diseños para las postales.
- Subida de imágenes con vista previa.
- Campos para introducir los datos del remitente y del destinatario.
- Estructura básica de las páginas.

## Funcionalidades pendientes

- Guardar las postales en la base de datos.
- Almacenar imágenes mediante Supabase Storage.
- Compartir postales mediante un enlace.
- Verificación del correo electrónico del destinatario.
- Colecciones personales de postales enviadas y recibidas.
- Ocultar y restaurar postales de las colecciones personales.
- Diseño visual definitivo y mejoras de adaptación a diferentes dispositivos.

## Instalación y ejecución

### Requisitos

- Node.js
- npm

### Instalación

Clonar el repositorio y acceder a la carpeta del proyecto.

Instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env.local` en la carpeta raíz del proyecto y añadir las credenciales del proyecto de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=URL_DE_TU_PROYECTO
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=TU_CLAVE_PUBLICABLE
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Estado del proyecto:

El proyecto se encuentra actualmente en desarrollo y se ha implementado el sistema de autenticación y la interfaz inicial de creación de postales. Pero todavía queda por desarrollar otras funcionalidades principales como el guardar las postales, enviarlas y verificar los destinatarios.

