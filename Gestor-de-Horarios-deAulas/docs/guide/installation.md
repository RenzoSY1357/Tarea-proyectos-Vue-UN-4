# Instalación

## Requisitos Previos

- Node.js 18+ 
- npm o yarn

## Pasos de Instalación

### 1. Clonar o Descargar el Proyecto

```bash
cd Gestor-de-Horarios-deAulas
```

### 2. Instalar Dependencias

```bash
npm install
```

Esto instalará todas las dependencias necesarias:
- Vue 3.5+
- TypeScript 5.9+
- Vite 7.2+
- Vitest 2.1+
- Vue Router 4.4+
- VuePress 2.0+

### 3. Ejecutar en Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### 4. Ejecutar Tests

```bash
npm run test
```

Para ejecutar tests en modo watch:

```bash
npm run test -- --watch
```

### 5. Generar Documentación

Para ejecutar la documentación en modo desarrollo:

```bash
npm run docs:dev
```

La documentación estará disponible en `http://localhost:8080`

Para construir la documentación:

```bash
npm run docs:build
```

### 6. Build para Producción

```bash
npm run build
```

Los archivos compilados estarán en el directorio `dist/`

## Scripts Disponibles

```json
{
  "dev": "vite",
  "build": "vue-tsc -b && vite build",
  "preview": "vite preview",
  "test": "vitest",
  "docs:dev": "vuepress dev docs",
  "docs:build": "vuepress build docs"
}
```

## Estructura del Proyecto

```
Gestor-de-Horarios-deAulas/
├── src/
│   ├── components/
│   │   ├── GestorHorarios.vue
│   │   └── HorarioModal.vue
│   ├── composables/
│   │   └── useHorario.ts
│   ├── types/
│   │   └── schedule.ts
│   ├── __tests__/
│   │   └── GestorHorarios.spec.ts
│   ├── App.vue
│   └── main.ts
├── docs/
│   ├── .vitepress/
│   │   └── config.ts
│   ├── guide/
│   │   ├── index.md
│   │   ├── gestor-horarios.md
│   │   ├── horario-modal.md
│   │   ├── types.md
│   │   └── use-horario.md
│   └── index.md
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## Solución de Problemas

### Error: Cannot find module 'vitepress'

Si encuentras este error durante la compilación, asegúrate de haber ejecutado:

```bash
npm install
```

### Puerto ya en uso

Si el puerto 5173 ya está en uso, Vite usará automáticamente el siguiente disponible.

Para especificar un puerto manualmente:

```bash
npm run dev -- --port 3000
```

### Tests fallan

Asegúrate de que todas las dependencias estén instaladas:

```bash
npm install
npm run test
```
