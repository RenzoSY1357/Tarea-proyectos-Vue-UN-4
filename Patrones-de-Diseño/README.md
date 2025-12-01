# 🎛️ Gestor de Configuración Global - Patrón Singleton

**Implementación del Patrón de Diseño Singleton en Vue 3 + TypeScript**

Este proyecto demuestra cómo implementar el patrón Singleton para gestionar una configuración global de aplicación que es compartida entre todos los componentes, con persistencia automática en `localStorage`.

## 📋 Descripción

El **patrón Singleton** garantiza que una clase tenga una única instancia en toda la aplicación y proporciona un punto de acceso global a ella. En este proyecto:

- ✅ Solo existe una instancia de `AppConfig` en toda la aplicación
- ✅ La configuración es **reactiva** usando Vue Composition API
- ✅ Los cambios se **persisten automáticamente** en `localStorage`
- ✅ Todos los componentes comparten el mismo estado
- ✅ La configuración se carga al iniciar la aplicación

## 🎯 Características

### Configuración Gestionada

1. **🎨 Tema**: `light` | `dark`
2. **🌍 Idioma**: `es` | `en` | `fr`
3. **📏 Tamaño de Fuente**: `small` | `medium` | `large`
4. **✍️ Familia de Fuente**: `Arial` | `Verdana` | `Georgia`

### Funcionalidades

- **Instancia Única**: `AppConfig.getInstance()` siempre devuelve la misma instancia
- **Estado Reactivo**: Los cambios se propagan automáticamente a todos los componentes
- **Persistencia**: Se guarda en `localStorage` con cada modificación
- **Reset**: Método para volver a la configuración por defecto
- **Readonly**: Los componentes no pueden modificar la configuración directamente

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Build de Producción

```bash
npm run build
```

### Tests

```bash
npm run test
```

### Documentación

```bash
npm run docs:dev   # Servidor de desarrollo
npm run docs:build # Build de producción
```

## 📁 Estructura del Proyecto

```
src/
├── services/
│   └── AppConfig.ts           # Clase Singleton - Configuración global
├── components/
│   ├── PanelDeControl.vue     # Panel de configuración
│   └── ContenidoPrincipal.vue # Contenido que reacciona a la configuración
├── __tests__/
│   └── AppConfig.spec.ts      # Tests del Singleton (11 tests)
├── App.vue                     # Aplicación principal
└── main.ts                     # Punto de entrada
```

## 🔧 Uso del Singleton

### 1. Obtener la Instancia

```typescript
import { AppConfig } from '@/services/AppConfig';

const configService = AppConfig.getInstance();
```

### 2. Leer la Configuración (Reactiva)

```typescript
const settings = configService.getSettings();

// Acceder a valores
console.log(settings.value.theme);     // 'light' o 'dark'
console.log(settings.value.language);  // 'es', 'en', 'fr'
```

### 3. Modificar la Configuración

```typescript
// Cambiar tema
configService.setTheme('dark');

// Cambiar idioma
configService.setLanguage('en');

// Cambiar tamaño de fuente
configService.setFontSize('large');

// Cambiar familia de fuente
configService.setFontFamily('Georgia');
```

### 4. Resetear Configuración

```typescript
configService.reset(); // Vuelve a valores por defecto
```

## 🧩 Componentes

### `PanelDeControl.vue`

Panel lateral con controles para modificar la configuración:

```vue
<template>
  <PanelDeControl />
</template>
```

**Características:**
- Selectores para cada opción de configuración
- Botón de reset
- Muestra el estado actual en JSON

### `ContenidoPrincipal.vue`

Contenido que reacciona a los cambios de configuración:

```vue
<template>
  <ContenidoPrincipal />
</template>
```

**Características:**
- Aplica el tema (claro/oscuro)
- Cambia el tamaño de fuente dinámicamente
- Cambia la familia de fuente
- Muestra textos traducidos según el idioma

## 🧪 Testing

El proyecto incluye **11 tests** que verifican:

1. ✅ Instancia única (Singleton)
2. ✅ Configuración por defecto
3. ✅ Carga desde localStorage
4. ✅ Cambio de tema con persistencia
5. ✅ Cambio de idioma con persistencia
6. ✅ Cambio de tamaño de fuente
7. ✅ Cambio de familia de fuente
8. ✅ Reset a valores por defecto
9. ✅ Readonly para prevenir modificaciones directas
10. ✅ Estado compartido entre accesos
11. ✅ Persistencia en cada cambio

```bash
npm run test
```

### Ejemplo de Test

```typescript
it('debe garantizar que getInstance() siempre devuelve la misma instancia', () => {
  const instance1 = AppConfig.getInstance();
  const instance2 = AppConfig.getInstance();
  
  expect(instance1).toBe(instance2); // ✅ Pasa
});
```

## 📖 Explicación del Patrón Singleton

### ¿Qué es el Patrón Singleton?

El Singleton es un patrón de diseño creacional que asegura que una clase tenga **una única instancia** y proporciona un punto de acceso global a ella.

### Implementación en TypeScript

```typescript
export class AppConfig {
  // 1. Instancia estática privada
  private static instance: AppConfig;
  
  // 2. Constructor privado (impide `new AppConfig()`)
  private constructor() {
    // Inicialización...
  }
  
  // 3. Método estático público para acceder
  public static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }
}
```

### Ventajas

✅ **Control de acceso**: Solo una instancia en toda la aplicación  
✅ **Estado compartido**: Todos los componentes ven los mismos datos  
✅ **Punto de acceso global**: `AppConfig.getInstance()` desde cualquier lugar  
✅ **Lazy initialization**: Se crea solo cuando se necesita  

### Casos de Uso

- 🗂️ Configuración global de aplicación
- 🔌 Gestión de conexiones a base de datos
- 📝 Sistema de logging
- 🔐 Gestión de autenticación
- 🎨 Gestión de temas

## 🔍 API de AppConfig

### Métodos Públicos

#### `getInstance(): AppConfig`
Devuelve la instancia única del Singleton.

```typescript
const config = AppConfig.getInstance();
```

#### `getSettings(): DeepReadonly<Ref<IAppSettings>>`
Devuelve una referencia reactiva de solo lectura a la configuración.

```typescript
const settings = config.getSettings();
console.log(settings.value.theme);
```

#### `setTheme(theme: 'light' | 'dark'): void`
Cambia el tema y lo persiste.

```typescript
config.setTheme('dark');
```

#### `setLanguage(lang: 'es' | 'en' | 'fr'): void`
Cambia el idioma y lo persiste.

```typescript
config.setLanguage('en');
```

#### `setFontSize(size: 'small' | 'medium' | 'large'): void`
Cambia el tamaño de fuente y lo persiste.

```typescript
config.setFontSize('large');
```

#### `setFontFamily(family: 'Arial' | 'Verdana' | 'Georgia'): void`
Cambia la familia de fuente y lo persiste.

```typescript
config.setFontFamily('Georgia');
```

#### `reset(): void`
Resetea la configuración a los valores por defecto.

```typescript
config.reset();
```

## 📚 Documentación Adicional

La documentación completa está disponible en VuePress:

```bash
npm run docs:dev
```

Visita: `http://localhost:8080`

## 🛠️ Tecnologías

- **Vue 3.5.13** - Framework progresivo
- **TypeScript 5.7** - Superset tipado de JavaScript
- **Vite 6.0.5** - Build tool
- **Vitest 2.1.8** - Framework de testing
- **VuePress 2.0** - Generador de documentación

## 💡 Conceptos Clave

### Reactividad

Vue detecta cambios en `settings.value` y actualiza automáticamente todos los componentes que lo usan.

```typescript
// El cambio se propaga automáticamente
config.setTheme('dark');
// Todos los componentes ven el nuevo valor inmediatamente
```

### Persistencia

Los cambios se guardan automáticamente en `localStorage`:

```typescript
private saveToLocalStorage(): void {
  localStorage.setItem('app-config', JSON.stringify(this._settings.value));
}
```

### Readonly

Los componentes reciben una versión de solo lectura:

```typescript
public getSettings(): DeepReadonly<Ref<IAppSettings>> {
  return readonly(this._settings);
}
```

Esto previene modificaciones accidentales:

```typescript
settings.value.theme = 'dark'; // ❌ Error: readonly
config.setTheme('dark');       // ✅ Correcto
```

## 📝 Licencia

MIT

## 👨‍💻 Autor

Renzo Sanchez Yanulaque - Tarea UN4 DWEC

---

**🎓 Proyecto educativo demostrando el Patrón Singleton en Vue 3**
