<script setup lang="ts">
import { AppConfig } from '../services/AppConfig';
import { computed } from 'vue';

const settings = AppConfig.getInstance().getSettings();

// Propiedad computada para aplicar clases de CSS dinámicamente
const contentClasses = computed(() => {
  return `font-${settings.value.fontSize} family-${settings.value.fontFamily.toLowerCase()} theme-${settings.value.theme}`;
});

// Textos que dependen del idioma
const texts = computed(() => {
  const dict = {
    es: {
      title: 'Bienvenido a la Aplicación',
      subtitle: 'Gestor de Configuración Global',
      body: 'Este es un ejemplo de implementación del patrón Singleton en Vue 3. La configuración se comparte entre todos los componentes y persiste en localStorage.',
      features: [
        'Configuración centralizada',
        'Persistencia automática',
        'Reactividad en tiempo real',
        'Patrón Singleton'
      ],
      footer: 'Los cambios se aplican inmediatamente en toda la aplicación.'
    },
    en: {
      title: 'Welcome to the Application',
      subtitle: 'Global Configuration Manager',
      body: 'This is an example of Singleton pattern implementation in Vue 3. Configuration is shared between all components and persists in localStorage.',
      features: [
        'Centralized configuration',
        'Automatic persistence',
        'Real-time reactivity',
        'Singleton pattern'
      ],
      footer: 'Changes are applied immediately across the application.'
    },
    fr: {
      title: 'Bienvenue dans l\'Application',
      subtitle: 'Gestionnaire de Configuration Globale',
      body: 'Ceci est un exemple d\'implémentation du modèle Singleton dans Vue 3. La configuration est partagée entre tous les composants et persiste dans localStorage.',
      features: [
        'Configuration centralisée',
        'Persistance automatique',
        'Réactivité en temps réel',
        'Modèle Singleton'
      ],
      footer: 'Les modifications sont appliquées immédiatement dans toute l\'application.'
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

    <div class="ejemplo-codigo">
      <h3>💻 Ejemplo de Uso</h3>
      <pre><code>import { AppConfig } from '@/services/AppConfig';

const config = AppConfig.getInstance();
const settings = config.getSettings();

// Cambiar tema
config.setTheme('dark');

// Cambiar idioma
config.setLanguage('en');</code></pre>
    </div>

    <div class="footer">
      <p>{{ texts.footer }}</p>
    </div>
  </article>
</template>

<style scoped>
.contenido-principal {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  margin: 0 auto;
  transition: all 0.3s ease;
}

/* Temas */
.theme-dark {
  background: #2c3e50;
  color: #ecf0f1;
}

.theme-dark .ejemplo-codigo pre {
  background: #34495e;
  border-color: #4a5f7f;
}

.theme-dark .caracteristicas {
  background: #34495e;
}

/* Tamaños de fuente */
.font-small {
  font-size: 14px;
}

.font-medium {
  font-size: 16px;
}

.font-large {
  font-size: 18px;
}

/* Familias de fuente */
.family-arial {
  font-family: Arial, sans-serif;
}

.family-verdana {
  font-family: Verdana, sans-serif;
}

.family-georgia {
  font-family: Georgia, serif;
}

/* Estilos generales */
h1 {
  margin-bottom: 10px;
  color: inherit;
  font-size: 2.5em;
}

h2 {
  margin-bottom: 25px;
  color: #7f8c8d;
  font-size: 1.5em;
  font-weight: normal;
}

.descripcion {
  line-height: 1.6;
  margin-bottom: 30px;
  color: inherit;
}

.caracteristicas {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
}

.caracteristicas h3 {
  margin-bottom: 15px;
  color: inherit;
}

.caracteristicas ul {
  list-style: none;
  padding-left: 0;
}

.caracteristicas li {
  padding: 8px 0;
  padding-left: 25px;
  position: relative;
}

.caracteristicas li::before {
  content: "▸";
  position: absolute;
  left: 0;
  color: #3498db;
  font-weight: bold;
}

.ejemplo-codigo {
  margin-bottom: 30px;
}

.ejemplo-codigo h3 {
  margin-bottom: 15px;
  color: inherit;
}

.ejemplo-codigo pre {
  background: #f4f4f4;
  border: 1px solid #ddd;
  border-left: 4px solid #3498db;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.9em;
}

.footer {
  text-align: center;
  padding-top: 20px;
  border-top: 2px solid #e0e0e0;
  color: #7f8c8d;
  font-style: italic;
}
</style>
