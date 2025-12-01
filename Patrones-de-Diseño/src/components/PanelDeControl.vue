<script setup lang="ts">
import { AppConfig } from '../services/AppConfig';

// Obtenemos la instancia única del gestor de configuración
const configService = AppConfig.getInstance();

// Obtenemos una referencia reactiva a la configuración actual
const settings = configService.getSettings();

// Las funciones simplemente llaman a los métodos del Singleton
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
    <p class="descripcion">Personaliza la apariencia de la aplicación. Los cambios se guardan automáticamente.</p>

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

      <div class="control-group">
        <label for="fontSize">📏 Tamaño de fuente:</label>
        <select id="fontSize" :value="settings.fontSize" @change="changeFontSize">
          <option value="small">Pequeño</option>
          <option value="medium">Mediano</option>
          <option value="large">Grande</option>
        </select>
      </div>

      <div class="control-group">
        <label for="fontFamily">✍️ Tipo de fuente:</label>
        <select id="fontFamily" :value="settings.fontFamily" @change="changeFontFamily">
          <option value="Arial">Arial</option>
          <option value="Verdana">Verdana</option>
          <option value="Georgia">Georgia</option>
        </select>
      </div>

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

<style scoped>
.panel-control {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  margin: 0 auto;
}

h2 {
  margin-bottom: 10px;
  color: #2c3e50;
}

.descripcion {
  color: #7f8c8d;
  margin-bottom: 25px;
  font-size: 0.95em;
}

.controles {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.control-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

label {
  font-weight: 600;
  color: #34495e;
  font-size: 1.05em;
}

select {
  padding: 8px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1em;
  background: white;
  cursor: pointer;
  transition: border-color 0.3s;
}

select:hover {
  border-color: #3498db;
}

select:focus {
  outline: none;
  border-color: #2980b9;
}

.btn-reset {
  padding: 12px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1em;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  margin-top: 10px;
}

.btn-reset:hover {
  background: #c0392b;
}

.info {
  margin-top: 30px;
  padding: 15px;
  background: #ecf0f1;
  border-radius: 8px;
}

.info h3 {
  margin-bottom: 10px;
  color: #2c3e50;
  font-size: 1.1em;
}

pre {
  background: #34495e;
  color: #ecf0f1;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.9em;
}
</style>
