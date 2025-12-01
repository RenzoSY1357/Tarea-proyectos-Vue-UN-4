# Gestor de Sala de Cine

Sistema interactivo de reserva de butacas de cine implementado con Vue 3 y TypeScript.

## 🎯 Descripción

Aplicación que permite a los usuarios visualizar la disposición de una sala de cine y realizar reservas de butacas de manera interactiva. Los usuarios pueden seleccionar asientos, ver el precio total y confirmar su reserva.

## ✨ Características

- 🎭 Mapa visual de la sala de cine
- 💺 Estados de butacas: Disponible, Seleccionado, Ocupado, Dañado
- 🖱️ Interacción intuitiva: click para seleccionar/deseleccionar
- 💰 Cálculo automático del precio total
- ✅ Confirmación de reserva
- 📊 Resumen de selección en tiempo real
- 🎨 Interfaz responsive y atractiva

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar tests
npm run test

# Build para producción
npm run build
```

## 📁 Estructura

```
src/
├── types/
│   └── cinema.ts         # Tipos e interfaces
├── components/
│   └── SalaCine.vue      # Componente principal
├── __tests__/
│   └── SalaCine.spec.ts  # Tests del componente
├── App.vue
└── main.ts
```

## 🎮 Uso

### En tu aplicación

```vue
<template>
  <SalaCine 
    :filas="8" 
    :columnas="10" 
    :precioPorButaca="8" 
  />
</template>

<script setup>
import SalaCine from './components/SalaCine.vue';
</script>
```

### Props del Componente

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `filas` | `number` | Sí | - | Número de filas de la sala |
| `columnas` | `number` | Sí | - | Número de columnas por fila |
| `precioPorButaca` | `number` | No | 8 | Precio por butaca en euros |

## 📚 Estados de Butacas

### EstadoButaca Enum

```typescript
enum EstadoButaca {
  DISPONIBLE = 'disponible',    // 💺 Puede ser seleccionado
  SELECCIONADO = 'seleccionado', // ✅ Elegido por el usuario
  OCUPADO = 'ocupado',           // ❌ Ya reservado
  DAÑADO = 'dañado',             // 🚫 No disponible
}
```

### Transiciones de Estado

```
DISPONIBLE ↔ SELECCIONADO (click del usuario)
SELECCIONADO → OCUPADO (confirmar reserva)
OCUPADO: no cambia
DAÑADO: no cambia
```

## 🧪 Testing

### Ejecutar Tests

```bash
npm run test
```

### Cobertura de Tests

- ✅ Inicialización correcta de la sala
- ✅ Selección de butacas disponibles
- ✅ Deselección de butacas seleccionadas
- ✅ Bloqueo de butacas ocupadas/dañadas
- ✅ Confirmación de reserva
- ✅ Cálculo correcto del precio total

## 🎨 Características Visuales

### Indicadores de Estado

- **💺 Disponible**: Fondo gris claro, clickeable
- **✅ Seleccionado**: Fondo verde, borde brillante, elevado
- **❌ Ocupado**: Fondo rojo, no clickeable, opacidad reducida
- **🚫 Dañado**: Fondo gris, no clickeable, opacidad reducida

### Efectos Interactivos

- Hover scale en butacas disponibles
- Sombra brillante en butacas seleccionadas
- Animaciones suaves en transiciones
- Pantalla de cine decorativa en la parte superior

## 🔧 Tecnologías

- **Vue 3.5** - Composition API
- **TypeScript 5.7** - Tipado estático
- **Vite 6.0** - Build tool
- **Vitest 2.1** - Testing
- **VuePress 2.0** - Documentación

## 📖 Documentación Completa

Para más detalles, consulta la documentación completa:

```bash
npm run docs:dev
```

## 🤝 Funcionalidades

### Selección de Butacas

```typescript
function seleccionarButaca(butaca: IButaca): void {
  if (butaca.estado === EstadoButaca.OCUPADO || 
      butaca.estado === EstadoButaca.DAÑADO) {
    return; // No se puede seleccionar
  }
  
  // Toggle entre DISPONIBLE y SELECCIONADO
  butaca.estado = butaca.estado === EstadoButaca.DISPONIBLE 
    ? EstadoButaca.SELECCIONADO 
    : EstadoButaca.DISPONIBLE;
}
```

### Confirmación de Reserva

```typescript
function confirmarReserva(): void {
  // Cambiar todas las SELECCIONADAS a OCUPADAS
  for (const fila of sala.value) {
    for (const butaca of fila) {
      if (butaca.estado === EstadoButaca.SELECCIONADO) {
        butaca.estado = EstadoButaca.OCUPADO;
      }
    }
  }
}
```

### Cálculo del Total

```typescript
const totalAPagar = computed(() => {
  return butacasSeleccionadas.value.length * props.precioPorButaca;
});
```

## 📝 Requisitos Cumplidos

- [x] Representación visual de sala en cuadrícula
- [x] Dimensiones configurables (filas y columnas)
- [x] 4 estados de butacas (Disponible, Seleccionado, Ocupado, Dañado)
- [x] Estilos visuales diferenciados por estado
- [x] Click para seleccionar/deseleccionar
- [x] Bloqueo de butacas ocupadas/dañadas
- [x] Resumen de selección con IDs de butacas
- [x] Cálculo de total a pagar
- [x] Botón de confirmación de reserva
- [x] Transición de SELECCIONADO a OCUPADO
- [x] Tests completos con Vitest
- [x] Documentación con VuePress

## 📄 Licencia

MIT

## 👤 Autor

Desarrollado como parte de la práctica UD4 - Estructuras definidas por el usuario en JS
