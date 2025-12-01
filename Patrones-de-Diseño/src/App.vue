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
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  padding: 20px;
  min-height: 100vh;
  transition: background 0.3s ease;
}

#app.theme-dark {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.app-header {
  text-align: center;
  color: white;
  margin-bottom: 40px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.app-header h1 {
  font-size: 2.5em;
  margin-bottom: 10px;
}

.app-header p {
  font-size: 1.2em;
  opacity: 0.9;
}

.layout {
  display: grid;
  grid-template-columns: 600px 1fr;
  gap: 30px;
  align-items: start;
}

@media (max-width: 1200px) {
  .layout {
    grid-template-columns: 1fr;
  }
}

.sidebar {
  position: sticky;
  top: 20px;
}

.main-content {
  min-height: 400px;
}
</style>
