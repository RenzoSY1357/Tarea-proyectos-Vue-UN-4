# GestorHorarios Component

Componente principal que muestra la cuadrícula de horarios y coordina la interacción del usuario.

## Uso

```vue
<template>
  <GestorHorarios />
</template>

<script setup lang="ts">
import GestorHorarios from '@/components/GestorHorarios.vue';
</script>
```

## Descripción

El componente `GestorHorarios.vue` es el punto de entrada principal de la aplicación. Renderiza:

1. Un selector dropdown para elegir el aula
2. Una tabla con la cuadrícula de horarios
3. El modal de edición/creación cuando es necesario

## Estructura

### Selector de Aulas

```vue
<select v-model="aulaSeleccionada">
  <option v-for="aula in aulas" :key="aula" :value="aula">
    {{ aula }}
  </option>
</select>
```

Permite cambiar entre las diferentes aulas disponibles. Al cambiar la selección, la tabla se actualiza automáticamente gracias a la reactividad de Vue.

### Tabla de Horarios

```vue
<table class="horario-grid">
  <thead>
    <tr>
      <th></th>
      <th v-for="(bloque, i) in BLOQUES_HORARIOS" :key="i">
        {{ bloque }}
      </th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="(dia, iDia) in DIAS_SEMANA" :key="iDia">
      <td><strong>{{ dia }}</strong></td>
      <td v-for="(_, iBloque) in BLOQUES_HORARIOS" :key="iBloque"
          @click="abrirModal(iDia, iBloque)"
          :class="{ libre: !obtenerBloque(iDia, iBloque) }">
        <!-- Contenido de la celda -->
      </td>
    </tr>
  </tbody>
</table>
```

**Características:**
- **Cabeceras horizontales**: Bloques horarios (8:00-9:00, etc.)
- **Cabeceras verticales**: Días de la semana (Lunes-Viernes)
- **Celdas interactivas**: Click para abrir modal de edición/creación
- **Estilos condicionales**: Clase `libre` para celdas vacías

### Contenido de Celdas

Cada celda muestra diferente contenido según su estado:

**Celda ocupada:**
```vue
<div v-if="obtenerBloque(iDia, iBloque)">
  <strong>{{ obtenerBloque(iDia, iBloque)?.nombre }}</strong><br>
  <span>{{ obtenerBloque(iDia, iBloque)?.profesor }}</span><br>
  <span>{{ obtenerBloque(iDia, iBloque)?.grupo }}</span>
</div>
```

**Celda libre:**
```vue
<div v-else class="libre">Libre</div>
```

## Función Auxiliar

### obtenerBloque(dia, hora)

Función helper que obtiene de forma segura un bloque horario específico:

```typescript
const obtenerBloque = (dia: number, hora: number) => {
  const fila = horarioVisible.value[dia];
  return fila ? fila[hora] ?? null : null;
};
```

Retorna:
- `IAsignatura` si el bloque está ocupado
- `null` si el bloque está libre o no existe

## Estilos

### Contenedor Principal

```css
.gestor-horarios {
  max-width: 900px;
  margin: 2rem auto;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 8px;
}
```

### Tabla de Horarios

```css
.horario-grid {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.horario-grid th,
.horario-grid td {
  border: 1px solid #ccc;
  padding: 0.5rem;
  text-align: center;
}
```

### Celdas Libres

```css
.libre {
  background: #e0f7fa;
  color: #00796b;
  font-style: italic;
  cursor: pointer;
}
```

Las celdas libres tienen un color distintivo (azul claro) y el cursor cambia para indicar que son interactivas.

## Interactividad

### Click en Celda

Cada celda tiene un manejador de eventos:

```typescript
@click="abrirModal(iDia, iBloque)"
```

Esto abre el modal con:
- Los índices del día y hora seleccionados
- Los datos de la asignatura (si existe)
- Un formulario vacío (si la celda está libre)

## Integración con Modal

```vue
<HorarioModal
  v-if="modalVisible"
  :datos="datosModal"
  @close="modalVisible = false"
  @save="guardarReserva"
  @delete="eliminarReserva"
/>
```

El modal se renderiza condicionalmente cuando `modalVisible` es `true` y comunica con el componente padre mediante eventos.
