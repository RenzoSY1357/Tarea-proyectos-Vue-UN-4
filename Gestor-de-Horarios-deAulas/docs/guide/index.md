# Introducción

El **Gestor de Horarios de Aulas** es una aplicación de página única (SPA) desarrollada con Vue 3 y TypeScript que permite administrar los horarios de múltiples aulas de forma visual e intuitiva.

## Propósito

Esta aplicación permite a un administrador:

1. **Seleccionar un aula** de un listado disponible
2. **Visualizar el horario semanal** en formato de cuadrícula (días × bloques horarios)
3. **Crear nuevas reservas** haciendo clic en celdas libres
4. **Modificar reservas existentes** haciendo clic en celdas ocupadas
5. **Eliminar reservas** desde el formulario de edición

## Arquitectura

La aplicación sigue los principios de arquitectura limpia y separación de responsabilidades:

### Capa de Presentación
- **GestorHorarios.vue**: Componente principal que muestra la cuadrícula
- **HorarioModal.vue**: Componente modal para formularios CRUD

### Capa de Lógica de Negocio
- **useHorario.ts**: Composable que encapsula toda la lógica reactiva

### Capa de Datos
- **schedule.ts**: Definición de tipos e interfaces TypeScript

## Tecnologías

- **Vue 3.5+**: Framework progresivo con Composition API
- **TypeScript 5.9+**: Tipado estático y seguridad de tipos
- **Vite 7.2+**: Herramienta de construcción rápida
- **Vitest 2.1+**: Framework de testing unitario
- **VuePress 2.0+**: Generador de documentación
