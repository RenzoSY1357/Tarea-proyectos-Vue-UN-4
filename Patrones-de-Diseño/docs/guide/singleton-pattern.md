# Patrón Singleton

## ¿Qué es el Patrón Singleton?

El **Singleton** es un patrón de diseño **creacional** que garantiza que una clase tenga **una única instancia** y proporciona un punto de acceso global a ella.

### Propósito

- ✅ Asegurar que solo existe una instancia de la clase
- ✅ Proporcionar un punto de acceso global a esa instancia
- ✅ Controlar el acceso a recursos compartidos
- ✅ Lazy initialization (se crea cuando se necesita)

## Estructura del Patrón

```typescript
class Singleton {
  // 1. Instancia estática privada
  private static instance: Singleton;

  // 2. Constructor privado
  private constructor() {
    // Inicialización
  }

  // 3. Método público estático para acceso
  public static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}
```

### Elementos Clave

1. **Instancia Estática Privada**: Almacena la única instancia
2. **Constructor Privado**: Impide crear instancias con `new`
3. **Método `getInstance()`**: Proporciona acceso controlado

## Implementación en AppConfig

### Código Completo

```typescript
import { ref, readonly, type Ref } from 'vue';

export interface IAppSettings {
  theme: 'light' | 'dark';
  language: 'es' | 'en' | 'fr';
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: 'Arial' | 'Verdana' | 'Georgia';
}

export class AppConfig {
  private static instance: AppConfig;
  private readonly _settings: Ref<IAppSettings>;

  private constructor() {
    const savedSettings = localStorage.getItem('app-config');
    const defaultSettings: IAppSettings = {
      theme: 'light',
      language: 'es',
      fontSize: 'medium',
      fontFamily: 'Verdana',
    };
    this._settings = ref(savedSettings ? JSON.parse(savedSettings) : defaultSettings);
  }

  public static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }

  public getSettings() {
    return readonly(this._settings);
  }

  public setTheme(theme: IAppSettings['theme']): void {
    this._settings.value.theme = theme;
    this.saveToLocalStorage();
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('app-config', JSON.stringify(this._settings.value));
  }
}
```

### Análisis de la Implementación

#### 1. Constructor Privado

```typescript
private constructor() {
  // Solo puede ser llamado internamente
}
```

Esto impide:
```typescript
const config = new AppConfig(); // ❌ Error: Constructor is private
```

#### 2. getInstance() - Lazy Initialization

```typescript
public static getInstance(): AppConfig {
  if (!AppConfig.instance) {
    AppConfig.instance = new AppConfig();
  }
  return AppConfig.instance;
}
```

La instancia se crea **solo cuando se solicita por primera vez**:

```typescript
// Primera llamada: crea la instancia
const config1 = AppConfig.getInstance();

// Segunda llamada: devuelve la misma instancia
const config2 = AppConfig.getInstance();

console.log(config1 === config2); // ✅ true
```

#### 3. Estado Reactivo con Vue

```typescript
private readonly _settings: Ref<IAppSettings>;
```

Usamos `ref()` de Vue para hacer el estado **reactivo**:

```typescript
this._settings = ref({ theme: 'light', ... });
```

#### 4. Readonly para Protección

```typescript
public getSettings() {
  return readonly(this._settings);
}
```

Los componentes no pueden modificar el estado directamente:

```typescript
const settings = config.getSettings();
settings.value.theme = 'dark'; // ❌ Error: readonly
config.setTheme('dark');       // ✅ Correcto
```

## Ventajas del Singleton

### ✅ Control de Acceso

Solo existe una instancia, evitando múltiples versiones conflictivas del estado.

### ✅ Estado Compartido

Todos los componentes ven exactamente los mismos datos:

```typescript
// Componente A
const configA = AppConfig.getInstance();
configA.setTheme('dark');

// Componente B (en otro lugar)
const configB = AppConfig.getInstance();
const settings = configB.getSettings();
console.log(settings.value.theme); // 'dark' ✅
```

### ✅ Punto de Acceso Global

Accesible desde cualquier lugar sin prop drilling:

```typescript
// En cualquier componente
const config = AppConfig.getInstance();
```

### ✅ Lazy Initialization

La instancia se crea solo cuando se necesita, no al cargar la aplicación.

## Desventajas y Consideraciones

### ⚠️ Estado Global

Puede dificultar el testing y crear dependencias ocultas.

**Solución**: Proporcionar método para resetear en tests:

```typescript
// En tests
beforeEach(() => {
  // @ts-ignore
  AppConfig.instance = undefined;
  localStorage.clear();
});
```

### ⚠️ Acoplamiento

Los componentes se acoplan directamente al Singleton.

**Solución**: Usar composables como capa de abstracción:

```typescript
export function useAppConfig() {
  return AppConfig.getInstance();
}
```

## Casos de Uso Comunes

### 1. Configuración de Aplicación
```typescript
const config = AppConfig.getInstance();
```

### 2. Sistema de Logging
```typescript
class Logger {
  private static instance: Logger;
  private constructor() {}
  
  public static getInstance() {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }
  
  log(message: string) {
    console.log(`[${new Date().toISOString()}] ${message}`);
  }
}
```

### 3. Gestor de Conexiones
```typescript
class DatabaseConnection {
  private static instance: DatabaseConnection;
  
  private constructor() {
    // Establecer conexión
  }
  
  public static getInstance() {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }
}
```

### 4. Cache Manager
```typescript
class CacheManager {
  private static instance: CacheManager;
  private cache: Map<string, any>;
  
  private constructor() {
    this.cache = new Map();
  }
  
  public static getInstance() {
    if (!CacheManager.instance) {
      CacheManager.instance = new CacheManager();
    }
    return CacheManager.instance;
  }
  
  get(key: string) { return this.cache.get(key); }
  set(key: string, value: any) { this.cache.set(key, value); }
}
```

## Alternativas al Singleton

### Dependency Injection

```typescript
// Crear instancia en main.ts
const config = new AppConfig();
app.provide('config', config);

// Usar en componentes
const config = inject<AppConfig>('config');
```

### Pinia Store

```typescript
export const useConfigStore = defineStore('config', () => {
  const theme = ref('light');
  const setTheme = (newTheme) => { theme.value = newTheme; };
  return { theme, setTheme };
});
```

## Conclusión

El patrón Singleton es útil cuando necesitas:
- Una única instancia compartida
- Punto de acceso global
- Control sobre la creación de instancias

En este proyecto, lo usamos para gestionar la configuración global de la aplicación con persistencia y reactividad.

## Siguiente

- [API de AppConfig](./app-config.md)
- [Componentes](./components.md)
- [Testing](./testing.md)
