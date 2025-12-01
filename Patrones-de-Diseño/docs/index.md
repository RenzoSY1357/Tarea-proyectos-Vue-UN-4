---
home: true
title: Inicio
heroImage: null
heroText: Patrón Singleton en Vue 3
tagline: Gestor de Configuración Global con persistencia y reactividad
actions:
  - text: Ver Guía
    link: /guide/
    type: primary
  - text: API de AppConfig
    link: /guide/app-config
    type: secondary
features:
  - title: 🎯 Instancia Única
    details: El patrón Singleton garantiza que solo existe una instancia de AppConfig en toda la aplicación, proporcionando un punto de acceso global.
  - title: ⚡ Reactividad
    details: Utiliza Vue Composition API (ref, readonly) para que los cambios se propaguen automáticamente a todos los componentes.
  - title: 💾 Persistencia
    details: La configuración se guarda automáticamente en localStorage con cada modificación, manteniéndose entre sesiones.
  - title: 🔐 Seguridad
    details: Los componentes reciben una referencia readonly, previniendo modificaciones accidentales del estado.
  - title: 🧪 Tested
    details: 11 tests unitarios verifican el comportamiento del Singleton, persistencia, y estado compartido.
  - title: 📖 Documentado
    details: Documentación completa con ejemplos de uso, API reference y explicación del patrón.
footer: MIT Licensed | Renzo Sanchez Yanulaque
---

## ⚡ Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Tests

```bash
npm run test
```

## 🔧 Uso Básico

```typescript
import { AppConfig } from '@/services/AppConfig';

// Obtener la instancia única
const config = AppConfig.getInstance();

// Leer la configuración (reactiva)
const settings = config.getSettings();
console.log(settings.value.theme); // 'light'

// Modificar la configuración
config.setTheme('dark');
config.setLanguage('en');
config.setFontSize('large');

// Resetear
config.reset();
```

## 📦 ¿Qué es el Patrón Singleton?

El **Singleton** es un patrón de diseño creacional que:

✅ Asegura que una clase tenga **una única instancia**  
✅ Proporciona un **punto de acceso global** a esa instancia  
✅ Controla el acceso a recursos compartidos  
✅ Lazy initialization: se crea solo cuando se necesita

### Diagrama de Implementación

```
┌─────────────────────────────────────┐
│         AppConfig (Singleton)       │
├─────────────────────────────────────┤
│ - static instance: AppConfig        │
│ - _settings: Ref<IAppSettings>      │
├─────────────────────────────────────┤
│ - constructor() [PRIVADO]           │
│ + getInstance(): AppConfig          │
│ + getSettings(): Readonly<Ref<...>> │
│ + setTheme(theme: string): void     │
│ + setLanguage(lang: string): void   │
│ + setFontSize(size: string): void   │
│ + setFontFamily(family: string)     │
│ + reset(): void                     │
│ - saveToLocalStorage(): void        │
└─────────────────────────────────────┘
           ↑
           │ getInstance()
           │
    ┌──────┴──────┐
    │             │
┌───┴────┐   ┌───┴────┐
│ Panel  │   │Content │
│   De   │   │Principal│
│Control │   │        │
└────────┘   └────────┘
```

## 🎯 Casos de Uso del Singleton

- **Configuración Global**: Como en este proyecto
- **Gestión de Conexiones**: Pool de conexiones a BD
- **Sistema de Logging**: Logger único
- **Cache Manager**: Cache compartido
- **Gestor de Autenticación**: Estado de login
- **Gestor de Temas**: Dark/Light mode

## 📚 Continuar Aprendiendo

- [Guía Completa](/guide/)
- [Patrón Singleton Explicado](/guide/singleton-pattern)
- [API de AppConfig](/guide/app-config)
- [Testing del Singleton](/guide/testing)
