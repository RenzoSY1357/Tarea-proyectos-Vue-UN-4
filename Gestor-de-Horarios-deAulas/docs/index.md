# Gestor de Horarios de Aulas

Sistema de gestión de horarios para múltiples aulas desarrollado con Vue 3, TypeScript y Composition API.

## Características

- 📅 Visualización de horarios semanales en formato de cuadrícula
- 🏫 Gestión de múltiples aulas
- ✏️ Operaciones CRUD completas (Crear, Leer, Actualizar, Eliminar)
- 🎨 Interfaz intuitiva y responsive
- 🔒 Type-safe con TypeScript

## Inicio Rápido

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar tests
npm run test

# Generar documentación
npm run docs:dev
```

## Vista Previa

El gestor muestra una tabla con:
- **Filas**: Días de la semana (Lunes a Viernes)
- **Columnas**: Bloques horarios (6 franjas de 8:00 a 14:00)
- **Celdas**: Información de asignaturas o estado "Libre"

Cada celda ocupada muestra:
- Nombre de la asignatura
- Profesor
- Grupo/Curso
