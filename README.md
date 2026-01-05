# Empleabilidad Frontend

Frontend moderno construido con React + TypeScript (Vite) para consumir la API REST de Empleabilidad desarrollada en NestJS. Incluye flujos completos para CODER y MANAGER con autenticación basada en JWT, filtros de vacantes, postulaciones y dashboards de métricas.

## 🚀 Stack

- React 18 + TypeScript + Vite
- TailwindCSS para estilos responsivos
- React Router v6
- Axios con interceptores para Auth Bearer
- React Hook Form + Zod para formularios

## 📦 Instalación

```bash
npm install
npm run dev
```

La app se sirve en `http://localhost:5173`. Asegúrate de tener la API corriendo en `http://localhost:3000`.

## 🔧 Variables de entorno

Copiar `.env.example` a `.env` y ajustar según tu entorno:

```
VITE_API_URL=http://localhost:3000
```

## 🌐 Rutas principales

- `/login` y `/register`: formularios públicos (CODER por defecto)
- `/vacancies`: lista y filtros para CODER
- `/vacancies/:id`: detalle + botón de postulación
- `/me/applications`: postulaciones del CODER
- `/manager/vacancies`: CRUD completo para MANAGER
- `/manager/vacancies/new` y `/manager/vacancies/:id/edit`: formulario reutilizable
- `/manager/vacancies/:id/applications`: listado de postulantes por vacante
- `/manager/metrics`: métricas globales
- `/forbidden` y `/not-found`: páginas universales

## 🛡️ Protección & estado

- Contexto de Auth con persistencia en `localStorage`
- Interceptor Axios agrega `Authorization: Bearer <token>` y expulsa la sesión en 401
- `ProtectedRoute` y `RoleRoute` limitan la navegación por rol
- UI incluye loaders, skeletons, toasts, estados vacíos y errores claros

## ✨ Componentes reutilizables

- `AppShell`, `Navbar`, `Footer`
- Inputs, selects, textareas, chips, botones y modal
- Loader, Skeleton, EmptyState, ErrorState
- Toast global para mensajes `{ message, data }` del backend

## ✅ Qué queda listo

- CODER: registro/login, exploración/filtrado de vacantes, postulación con validaciones, vista de postulaciones propias.
- MANAGER: administración completa de vacantes (crear, editar, borrar), revisión de postulaciones por vacante y métricas agregadas.
- Feedback visual para loading, errores, sesiones expiradas y accesos denegados.

Listo para conectarse con la API NestJS de Empleabilidad sin ajustes extra. ¡Feliz construcción! 💪
