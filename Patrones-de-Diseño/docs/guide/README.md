# Introducción

Esta guía te ayudará a entender y utilizar el **Gestor de Configuración Global** implementado con el **Patrón Singleton** en Vue 3 + TypeScript.

## ¿Qué es este proyecto?

Este proyecto es una aplicación Vue que demuestra la implementación del patrón de diseño **Singleton** para gestionar una configuración global de aplicación. La configuración es:

- ✅ **Única**: Solo existe una instancia en toda la aplicación
- ✅ **Reactiva**: Los cambios se propagan automáticamente
- ✅ **Persistente**: Se guarda en `localStorage`
- ✅ **Compartida**: Todos los componentes ven el mismo estado

## Características Principales

### Gestión de Configuración

La aplicación permite configurar:

1. **Tema**: `light` o `dark`
2. **Idioma**: `es`, `en`, o `fr`
3. **Tamaño de Fuente**: `small`, `medium`, o `large`
4. **Familia de Fuente**: `Arial`, `Verdana`, o `Georgia`

### Funcionalidades

- **Panel de Control**: Componente para modificar la configuración
- **Contenido Reactivo**: Se actualiza automáticamente con los cambios
- **Persistencia**: Los cambios se guardan y persisten entre sesiones
- **Reset**: Volver a la configuración por defecto

## Arquitectura

```
┌─────────────────────────────────────┐
│           Aplicación Vue            │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │   AppConfig (Singleton)     │   │
│  │  - Instancia única          │   │
│  │  - Estado reactivo          │   │
│  │  - Persistencia localStorage│   │
│  └──────────┬──────────────────┘   │
│             │                       │
│    ┌────────┴────────┐              │
│    ↓                 ↓              │
│  ┌──────────┐   ┌──────────┐       │
│  │  Panel   │   │ Contenido│       │
│  │    De    │   │ Principal│       │
│  │ Control  │   │          │       │
│  └──────────┘   └──────────┘       │
│                                     │
└─────────────────────────────────────┘
```

## Stack Tecnológico

- **Vue 3.5.13**: Framework progresivo con Composition API
- **TypeScript 5.7**: Tipado estático
- **Vite 6.0.5**: Build tool rápido
- **Vitest 2.1.8**: Testing unitario
- **VuePress 2.0**: Generador de documentación

## Inicio Rápido

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Tests
npm run test

# Build de producción
npm run build

# Documentación
npm run docs:dev
```

## Estructura de Archivos

```
src/
├── services/
│   └── AppConfig.ts           # ⭐ Clase Singleton
├── components/
│   ├── PanelDeControl.vue     # Panel de configuración
│   └── ContenidoPrincipal.vue # Contenido reactivo
├── __tests__/
│   └── AppConfig.spec.ts      # Tests (11 casos)
├── App.vue                     # Aplicación principal
└── main.ts                     # Entry point
```

## Siguiente Paso

Continúa con:
- [Patrón Singleton Explicado](./singleton-pattern.md)
- [API de AppConfig](./app-config.md)
- [Componentes](./components.md)
- [Testing](./testing.md)
