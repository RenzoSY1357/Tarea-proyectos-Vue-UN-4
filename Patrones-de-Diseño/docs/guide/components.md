# Componentes

Documentación de los componentes Vue que utilizan el Singleton `AppConfig`.

## PanelDeControl.vue

Panel de control para modificar la configuración de la aplicación.

### Descripción

Componente que proporciona una interfaz gráfica con selectores para cambiar:
- Tema (claro/oscuro)
- Idioma (español/inglés/francés)
- Tamaño de fuente
- Familia tipográfica

### Código

```vue
<script setup lang="ts">
import { AppConfig } from '../services/AppConfig';

const configService = AppConfig.getInstance();
const settings = configService.getSettings();

const changeTheme = (event: Event) => {
  const newTheme = (event.target as HTMLSelectElement).value as 'light' | 'dark';
  configService.setTheme(newTheme);
};

const changeLanguage = (event: Event) => {
  const newLang = (event.target as HTMLSelectElement).value as 'es' | 'en' | 'fr';
  configService.setLanguage(newLang);
};

const changeFontSize = (event: Event) => {
  const newSize = (event.target as HTMLSelectElement).value as 'small' | 'medium' | 'large';
  configService.setFontSize(newSize);
};

const changeFontFamily = (event: Event) => {
  const newFamily = (event.target as HTMLSelectElement).value as 'Arial' | 'Verdana' | 'Georgia';
  configService.setFontFamily(newFamily);
};

const resetConfig = () => {
  if (confirm('¿Resetear toda la configuración a los valores por defecto?')) {
    configService.reset();
  }
};
</script>

<template>
  <div class="panel-control">
    <h2>⚙️ Panel de Configuración</h2>
    <p class="descripcion">Personaliza la apariencia de la aplicación.</p>

    <div class="controles">
      <div class="control-group">
        <label for="theme">🎨 Tema:</label>
        <select id="theme" :value="settings.theme" @change="changeTheme">
          <option value="light">Claro</option>
          <option value="dark">Oscuro</option>
        </select>
      </div>

      <div class="control-group">
        <label for="language">🌍 Idioma:</label>
        <select id="language" :value="settings.language" @change="changeLanguage">
          <option value="es">Español</option>
          <option value="en">Inglés</option>
          <option value="fr">Francés</option>
        </select>
      </div>

      <!-- ... más controles -->

      <button @click="resetConfig" class="btn-reset">
        🔄 Resetear Configuración
      </button>
    </div>

    <div class="info">
      <h3>Estado Actual</h3>
      <pre>{{ JSON.stringify(settings, null, 2) }}</pre>
    </div>
  </div>
</template>
```

### Funcionalidades

#### 1. Obtener Instancia del Singleton

```typescript
const configService = AppConfig.getInstance();
const settings = configService.getSettings();
```

#### 2. Handlers de Eventos

Cada selector tiene un handler que actualiza la configuración:

```typescript
const changeTheme = (event: Event) => {
  const newTheme = (event.target as HTMLSelectElement).value as 'light' | 'dark';
  configService.setTheme(newTheme);
};
```

**Características**:
- ✅ Type casting para TypeScript
- ✅ Llama al setter del Singleton
- ✅ Los cambios son reactivos

#### 3. Reset con Confirmación

```typescript
const resetConfig = () => {
  if (confirm('¿Resetear toda la configuración?')) {
    configService.reset();
  }
};
```

### Uso

```vue
<template>
  <PanelDeControl />
</template>

<script setup lang="ts">
import PanelDeControl from '@/components/PanelDeControl.vue';
</script>
```

### Estilos

Los estilos están **scoped** para no afectar otros componentes:

```vue
<style scoped>
.panel-control {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.control-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

select {
  padding: 8px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
}

.btn-reset {
  padding: 12px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
```

---

## ContenidoPrincipal.vue

Componente que muestra contenido reactivo a los cambios de configuración.

### Descripción

Contenido principal que se adapta automáticamente a:
- Tema (claro/oscuro)
- Idioma (traducciones)
- Tamaño de fuente
- Familia tipográfica

### Código

```vue
<script setup lang="ts">
import { AppConfig } from '../services/AppConfig';
import { computed } from 'vue';

const settings = AppConfig.getInstance().getSettings();

// Clases dinámicas basadas en la configuración
const contentClasses = computed(() => {
  return `font-${settings.value.fontSize} family-${settings.value.fontFamily.toLowerCase()} theme-${settings.value.theme}`;
});

// Textos traducidos según el idioma
const texts = computed(() => {
  const dict = {
    es: {
      title: 'Bienvenido a la Aplicación',
      subtitle: 'Gestor de Configuración Global',
      body: 'Este es un ejemplo del patrón Singleton en Vue 3.',
      features: [
        'Configuración centralizada',
        'Persistencia automática',
        'Reactividad en tiempo real',
        'Patrón Singleton'
      ],
    },
    en: {
      title: 'Welcome to the Application',
      subtitle: 'Global Configuration Manager',
      body: 'This is an example of Singleton pattern in Vue 3.',
      features: [
        'Centralized configuration',
        'Automatic persistence',
        'Real-time reactivity',
        'Singleton pattern'
      ],
    },
    fr: {
      title: 'Bienvenue dans l\'Application',
      subtitle: 'Gestionnaire de Configuration Globale',
      body: 'Ceci est un exemple du modèle Singleton dans Vue 3.',
      features: [
        'Configuration centralisée',
        'Persistance automatique',
        'Réactivité en temps réel',
        'Modèle Singleton'
      ],
    },
  };
  return dict[settings.value.language];
});
</script>

<template>
  <article :class="contentClasses" class="contenido-principal">
    <h1>{{ texts.title }}</h1>
    <h2>{{ texts.subtitle }}</h2>
    
    <p class="descripcion">{{ texts.body }}</p>

    <div class="caracteristicas">
      <h3>✨ Características</h3>
      <ul>
        <li v-for="(feature, index) in texts.features" :key="index">
          {{ feature }}
        </li>
      </ul>
    </div>

    <!-- Más contenido -->
  </article>
</template>
```

### Funcionalidades

#### 1. Clases Dinámicas

```typescript
const contentClasses = computed(() => {
  return `font-${settings.value.fontSize} family-${settings.value.fontFamily.toLowerCase()} theme-${settings.value.theme}`;
});
```

**Resultado** (con `theme: 'dark'`, `fontSize: 'large'`, `fontFamily: 'Georgia'`):
```
"font-large family-georgia theme-dark"
```

**Aplicación**:
```vue
<article :class="contentClasses">
  <!-- Contenido -->
</article>
```

#### 2. Internacionalización (i18n)

```typescript
const texts = computed(() => {
  const dict = {
    es: { title: 'Bienvenido', ... },
    en: { title: 'Welcome', ... },
    fr: { title: 'Bienvenue', ... },
  };
  return dict[settings.value.language];
});
```

**Uso en template**:
```vue
<h1>{{ texts.title }}</h1>
```

**Cambio automático**: Cuando `settings.value.language` cambia, `texts` se recalcula automáticamente.

### Estilos Reactivos

```vue
<style scoped>
/* Temas */
.theme-dark {
  background: #2c3e50;
  color: #ecf0f1;
}

/* Tamaños de fuente */
.font-small { font-size: 14px; }
.font-medium { font-size: 16px; }
.font-large { font-size: 18px; }

/* Familias de fuente */
.family-arial { font-family: Arial, sans-serif; }
.family-verdana { font-family: Verdana, sans-serif; }
.family-georgia { font-family: Georgia, serif; }
</style>
```

### Uso

```vue
<template>
  <ContenidoPrincipal />
</template>

<script setup lang="ts">
import ContenidoPrincipal from '@/components/ContenidoPrincipal.vue';
</script>
```

---

## App.vue

Componente raíz que combina los demás componentes.

### Código

```vue
<script setup lang="ts">
import PanelDeControl from './components/PanelDeControl.vue';
import ContenidoPrincipal from './components/ContenidoPrincipal.vue';
import { AppConfig } from './services/AppConfig';

const settings = AppConfig.getInstance().getSettings();
</script>

<template>
  <div id="app" :class="`theme-${settings.theme}`">
    <div class="container">
      <header class="app-header">
        <h1>🎛️ Patrón Singleton - Gestor de Configuración</h1>
        <p>Una única instancia para toda la aplicación</p>
      </header>

      <div class="layout">
        <aside class="sidebar">
          <PanelDeControl />
        </aside>

        <main class="main-content">
          <ContenidoPrincipal />
        </main>
      </div>
    </div>
  </div>
</template>

<style>
/* Estilos globales */
body {
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

#app.theme-dark {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
}

.layout {
  display: grid;
  grid-template-columns: 600px 1fr;
  gap: 30px;
}
</style>
```

### Layout

```
┌─────────────────────────────────────┐
│          Header                     │
├──────────────┬──────────────────────┤
│              │                      │
│  Panel de    │   Contenido          │
│  Control     │   Principal          │
│  (sidebar)   │   (main)             │
│              │                      │
└──────────────┴──────────────────────┘
```

### Características

- **Responsive**: Grid con columnas ajustables
- **Tema global**: Aplica clase al contenedor principal
- **Sticky sidebar**: El panel queda fijo al hacer scroll

---

## Comunicación entre Componentes

### Sin Props o Eventos

Los componentes **no necesitan** comunicarse entre sí directamente. Ambos acceden al mismo Singleton:

```
┌──────────────────────────────────────┐
│           AppConfig (Singleton)      │
│     ┌──────────────────────┐         │
│     │ settings: Ref<...>   │         │
│     └──────────────────────┘         │
└──────────┬──────────────┬────────────┘
           │              │
    ┌──────▼──────┐   ┌──▼──────────┐
    │   Panel     │   │  Contenido  │
    │     De      │   │  Principal  │
    │  Control    │   │             │
    └─────────────┘   └─────────────┘
```

### Flujo de Datos

1. **PanelDeControl** cambia la configuración:
   ```typescript
   configService.setTheme('dark');
   ```

2. **AppConfig** actualiza el estado reactivo:
   ```typescript
   this._settings.value.theme = 'dark';
   ```

3. **ContenidoPrincipal** detecta el cambio automáticamente:
   ```typescript
   const contentClasses = computed(() => {
     return `theme-${settings.value.theme}`; // 'theme-dark'
   });
   ```

### Ventajas

- ✅ No hay prop drilling
- ✅ No hay eventos personalizados
- ✅ Estado centralizado
- ✅ Reactividad automática

---

## Ejemplo de Nuevo Componente

Para crear un componente que use la configuración:

```vue
<script setup lang="ts">
import { AppConfig } from '@/services/AppConfig';
import { computed } from 'vue';

const settings = AppConfig.getInstance().getSettings();

const buttonClass = computed(() => {
  return settings.value.theme === 'dark' ? 'btn-light' : 'btn-dark';
});
</script>

<template>
  <button :class="buttonClass">
    {{ settings.language === 'es' ? 'Hola' : 'Hello' }}
  </button>
</template>

<style scoped>
.btn-dark {
  background: #2c3e50;
  color: white;
}

.btn-light {
  background: #ecf0f1;
  color: #2c3e50;
}
</style>
```

## Siguiente

- [Testing](./testing.md)
