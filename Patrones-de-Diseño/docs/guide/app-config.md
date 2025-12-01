# API de AppConfig

Documentación completa de la clase `AppConfig` (Singleton).

## Interfaz IAppSettings

Define la estructura de la configuración:

```typescript
export interface IAppSettings {
  theme: 'light' | 'dark';
  language: 'es' | 'en' | 'fr';
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: 'Arial' | 'Verdana' | 'Georgia';
}
```

### Propiedades

| Propiedad | Tipo | Valores Posibles | Descripción |
|-----------|------|------------------|-------------|
| `theme` | `string` | `'light'` \| `'dark'` | Tema de la aplicación |
| `language` | `string` | `'es'` \| `'en'` \| `'fr'` | Idioma de la interfaz |
| `fontSize` | `string` | `'small'` \| `'medium'` \| `'large'` | Tamaño de fuente |
| `fontFamily` | `string` | `'Arial'` \| `'Verdana'` \| `'Georgia'` | Familia tipográfica |

## Clase AppConfig

### getInstance()

**Tipo**: Método estático

**Retorna**: `AppConfig`

**Descripción**: Obtiene la instancia única del Singleton. Si no existe, la crea.

**Ejemplo**:
```typescript
const config = AppConfig.getInstance();
```

**Comportamiento**:
- Primera llamada: Crea la instancia
- Llamadas posteriores: Devuelve la instancia existente

```typescript
const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();
console.log(config1 === config2); // true ✅
```

---

### getSettings()

**Tipo**: Método público

**Retorna**: `DeepReadonly<Ref<IAppSettings>>`

**Descripción**: Devuelve una referencia reactiva de solo lectura a la configuración actual.

**Ejemplo**:
```typescript
const settings = config.getSettings();

// Lectura (reactiva)
console.log(settings.value.theme); // 'light'
console.log(settings.value.language); // 'es'

// Uso en componentes
const theme = computed(() => settings.value.theme);
```

**Características**:
- ✅ **Reactiva**: Los cambios se detectan automáticamente
- ✅ **Readonly**: No se puede modificar directamente
- ✅ **TypeScript**: Completamente tipada

**Nota**: Para modificar, usar los setters (`setTheme`, `setLanguage`, etc.)

---

### setTheme()

**Tipo**: Método público

**Parámetros**:
- `theme`: `'light' | 'dark'`

**Retorna**: `void`

**Descripción**: Cambia el tema de la aplicación y lo persiste en `localStorage`.

**Ejemplo**:
```typescript
config.setTheme('dark');

// Verificar el cambio
const settings = config.getSettings();
console.log(settings.value.theme); // 'dark'
```

**Efectos**:
1. Actualiza `settings.value.theme`
2. Guarda en `localStorage`
3. Dispara la reactividad de Vue

---

### setLanguage()

**Tipo**: Método público

**Parámetros**:
- `lang`: `'es' | 'en' | 'fr'`

**Retorna**: `void`

**Descripción**: Cambia el idioma de la aplicación y lo persiste.

**Ejemplo**:
```typescript
config.setLanguage('en');

// Verificar
console.log(config.getSettings().value.language); // 'en'
```

**Idiomas Soportados**:
- `'es'`: Español
- `'en'`: Inglés (English)
- `'fr'`: Francés (Français)

---

### setFontSize()

**Tipo**: Método público

**Parámetros**:
- `size`: `'small' | 'medium' | 'large'`

**Retorna**: `void`

**Descripción**: Cambia el tamaño de fuente de la aplicación.

**Ejemplo**:
```typescript
config.setFontSize('large');
```

**Tamaños**:
- `'small'`: 14px
- `'medium'`: 16px (por defecto)
- `'large'`: 18px

---

### setFontFamily()

**Tipo**: Método público

**Parámetros**:
- `family`: `'Arial' | 'Verdana' | 'Georgia'`

**Retorna**: `void`

**Descripción**: Cambia la familia tipográfica de la aplicación.

**Ejemplo**:
```typescript
config.setFontFamily('Georgia');
```

**Familias Disponibles**:
- `'Arial'`: Sans-serif moderna
- `'Verdana'`: Sans-serif legible (por defecto)
- `'Georgia'`: Serif elegante

---

### reset()

**Tipo**: Método público

**Parámetros**: Ninguno

**Retorna**: `void`

**Descripción**: Resetea toda la configuración a los valores por defecto.

**Ejemplo**:
```typescript
config.reset();
```

**Valores por defecto**:
```typescript
{
  theme: 'light',
  language: 'es',
  fontSize: 'medium',
  fontFamily: 'Verdana',
}
```

**Efectos**:
1. Restaura todos los valores
2. Actualiza `localStorage`
3. Dispara reactividad

---

## Métodos Privados

### constructor()

**Tipo**: Constructor privado

**Descripción**: Inicializa la configuración. Solo puede ser llamado internamente por `getInstance()`.

**Comportamiento**:
1. Intenta cargar desde `localStorage`
2. Si no existe, usa valores por defecto
3. Crea `ref` reactiva con la configuración

```typescript
private constructor() {
  const savedSettings = localStorage.getItem('app-config');
  const defaultSettings = { /* ... */ };
  this._settings = ref(savedSettings ? JSON.parse(savedSettings) : defaultSettings);
}
```

---

### saveToLocalStorage()

**Tipo**: Método privado

**Descripción**: Guarda la configuración actual en `localStorage`.

**Llamado por**: Todos los setters (`setTheme`, `setLanguage`, etc.)

```typescript
private saveToLocalStorage(): void {
  localStorage.setItem('app-config', JSON.stringify(this._settings.value));
}
```

**Key**: `'app-config'`

**Formato**: JSON string

---

## Ejemplos de Uso Completos

### Configuración Inicial

```typescript
import { AppConfig } from '@/services/AppConfig';

// Obtener instancia
const config = AppConfig.getInstance();

// Leer configuración actual
const settings = config.getSettings();
console.log(settings.value);
// {
//   theme: 'light',
//   language: 'es',
//   fontSize: 'medium',
//   fontFamily: 'Verdana'
// }
```

### Modificar Múltiples Valores

```typescript
const config = AppConfig.getInstance();

config.setTheme('dark');
config.setLanguage('en');
config.setFontSize('large');
config.setFontFamily('Georgia');

// Todos los cambios se persisten automáticamente
```

### Uso en Componente Vue

```vue
<script setup lang="ts">
import { AppConfig } from '@/services/AppConfig';
import { computed } from 'vue';

const config = AppConfig.getInstance();
const settings = config.getSettings();

// Computed property reactiva
const isDarkMode = computed(() => settings.value.theme === 'dark');

const toggleTheme = () => {
  const newTheme = settings.value.theme === 'light' ? 'dark' : 'light';
  config.setTheme(newTheme);
};
</script>

<template>
  <button @click="toggleTheme">
    {{ isDarkMode ? '🌙' : '☀️' }} Cambiar Tema
  </button>
  <p>Tema actual: {{ settings.theme }}</p>
</template>
```

### Uso con Composable

```typescript
// composables/useTheme.ts
import { AppConfig } from '@/services/AppConfig';
import { computed } from 'vue';

export function useTheme() {
  const config = AppConfig.getInstance();
  const settings = config.getSettings();

  const theme = computed(() => settings.value.theme);
  const isDark = computed(() => theme.value === 'dark');

  const setTheme = (newTheme: 'light' | 'dark') => {
    config.setTheme(newTheme);
  };

  const toggleTheme = () => {
    setTheme(isDark.value ? 'light' : 'dark');
  };

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
  };
}
```

```vue
<script setup lang="ts">
import { useTheme } from '@/composables/useTheme';

const { theme, isDark, toggleTheme } = useTheme();
</script>

<template>
  <button @click="toggleTheme">
    Toggle ({{ theme }})
  </button>
</template>
```

### Escuchar Cambios

```typescript
import { watch } from 'vue';
import { AppConfig } from '@/services/AppConfig';

const settings = AppConfig.getInstance().getSettings();

// Watch específico
watch(() => settings.value.theme, (newTheme, oldTheme) => {
  console.log(`Tema cambiado: ${oldTheme} → ${newTheme}`);
});

// Watch completo
watch(settings, (newSettings) => {
  console.log('Configuración actualizada:', newSettings);
}, { deep: true });
```

## TypeScript

### Tipos Exportados

```typescript
// Importar tipos
import type { IAppSettings } from '@/services/AppConfig';

// Usar en funciones
function processSettings(settings: IAppSettings) {
  console.log(settings.theme);
}
```

### Type Guards

```typescript
function isValidTheme(theme: string): theme is 'light' | 'dark' {
  return theme === 'light' || theme === 'dark';
}

const userTheme = 'dark';
if (isValidTheme(userTheme)) {
  config.setTheme(userTheme); // ✅ TypeScript OK
}
```

## Persistencia

### LocalStorage Key

**Key**: `'app-config'`

**Formato**: JSON string

**Ejemplo**:
```json
{
  "theme": "dark",
  "language": "en",
  "fontSize": "large",
  "fontFamily": "Georgia"
}
```

### Acceso Manual

```typescript
// Leer directamente de localStorage
const saved = localStorage.getItem('app-config');
if (saved) {
  const settings = JSON.parse(saved);
  console.log(settings);
}

// Limpiar (cuidado: se perderá la configuración)
localStorage.removeItem('app-config');
```

## Siguiente

- [Componentes](./components.md)
- [Testing](./testing.md)
