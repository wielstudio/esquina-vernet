# Esquina Vernet

Proyecto base configurado para trabajar con **HTML, CSS, JavaScript, React y Node.js**.

## Estructura

- `index.html`: Punto de entrada HTML.
- `src/`: Código frontend (React, JavaScript y CSS).
- `server/index.js`: Servidor backend con Node.js y Express.
- `vite.config.js`: Configuración de Vite y proxy hacia el backend (`/api`).

## Comandos disponibles

- `npm install`: Instala todas las dependencias.
- `npm run dev`: Inicia en paralelo el frontend (Vite) y el backend (Node.js con `--watch`).
- `npm run build`: Genera la versión de producción del frontend en `dist/`.
- `npm start`: Inicia el servidor Node.js (sirve la API y los archivos estáticos de `dist/` si existen).
