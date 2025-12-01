# HorarioModal Component

Componente modal para crear, editar y eliminar reservas de horarios.

## Props

### datos

```typescript
type DatosModal = {
  dia: number;
  hora: number;
  asignatura: IAsignatura | null;
} | null;
```

**Descripción:** Contiene la información del bloque horario que se está editando:
- `dia`: Índice del día (0-4)
- `hora`: Índice del bloque horario (0-5)
- `asignatura`: Datos de la asignatura existente o `null` para crear una nueva

## Eventos

### @close

Emitido cuando el usuario cierra el modal sin guardar cambios.

```typescript
emit('close'): void
```

### @save

Emitido cuando el usuario guarda una reserva (crear o modificar).

```typescript
emit('save', payload: {
  dia: number;
  hora: number;
  asignatura: IAsignatura;
}): void
```

### @delete

Emitido cuando el usuario elimina una reserva existente.

```typescript
emit('delete', payload: {
  dia: number;
  hora: number;
}): void
```

## Estructura del Componente

### Script Setup

```typescript
<script setup lang="ts">
import { ref, watch } from 'vue';
import type { IAsignatura } from '../types/schedule';

type DatosModal = {
  dia: number;
  hora: number;
  asignatura: IAsignatura | null;
} | null;

const props = defineProps<{ datos: DatosModal }>();

const emit = defineEmits<{
  (event: 'close'): void;
  (event: 'save', payload: { dia: number; hora: number; asignatura: IAsignatura }): void;
  (event: 'delete', payload: { dia: number; hora: number }): void;
}>();

// Estado del formulario
const nombre = ref('');
const profesor = ref('');
const grupo = ref('');

// Poblar campos cuando se abre para editar
watch(() => props.datos, (nuevosDatos) => {
  if (nuevosDatos?.asignatura) {
    nombre.value = nuevosDatos.asignatura.nombre;
    profesor.value = nuevosDatos.asignatura.profesor;
    grupo.value = nuevosDatos.asignatura.grupo;
  } else {
    nombre.value = '';
    profesor.value = '';
    grupo.value = '';
  }
}, { immediate: true });
</script>
```

### Funciones

#### guardar()

Valida y guarda la reserva:

```typescript
const guardar = () => {
  // Validación
  if (!nombre.value.trim() || !profesor.value.trim() || !grupo.value.trim()) {
    alert('Todos los campos son obligatorios');
    return;
  }

  // Emitir evento
  if (props.datos) {
    emit('save', {
      dia: props.datos.dia,
      hora: props.datos.hora,
      asignatura: {
        nombre: nombre.value.trim(),
        profesor: profesor.value.trim(),
        grupo: grupo.value.trim(),
      },
    });
  }
};
```

#### eliminar()

Solicita confirmación y elimina la reserva:

```typescript
const eliminar = () => {
  if (confirm('¿Está seguro de que desea eliminar esta reserva?')) {
    if (props.datos) {
      emit('delete', {
        dia: props.datos.dia,
        hora: props.datos.hora,
      });
    }
  }
};
```

## Template

### Overlay y Contenedor

```vue
<div class="modal-overlay" @click.self="emit('close')">
  <div class="modal-content">
    <!-- Contenido del modal -->
  </div>
</div>
```

El overlay cubre toda la pantalla y cierra el modal al hacer click fuera del contenido.

### Título Dinámico

```vue
<h3>{{ props.datos?.asignatura ? 'Editar Reserva' : 'Nueva Reserva' }}</h3>
```

Muestra "Editar Reserva" si hay datos existentes, "Nueva Reserva" si está vacío.

### Formulario

```vue
<div class="form-group">
  <label>Asignatura:</label>
  <input v-model="nombre" type="text" placeholder="Nombre de la asignatura" />
</div>

<div class="form-group">
  <label>Profesor:</label>
  <input v-model="profesor" type="text" placeholder="Nombre del profesor" />
</div>

<div class="form-group">
  <label>Grupo:</label>
  <input v-model="grupo" type="text" placeholder="Grupo o curso" />
</div>
```

### Botones de Acción

```vue
<div class="modal-actions">
  <button @click="guardar" class="btn-save">Guardar</button>
  <button @click="emit('close')" class="btn-cancel">Cancelar</button>
  <button 
    v-if="props.datos?.asignatura" 
    @click="eliminar" 
    class="btn-delete">
    Eliminar
  </button>
</div>
```

El botón "Eliminar" solo aparece si se está editando una reserva existente.

## Validación

El modal valida que todos los campos estén completos antes de guardar:

```typescript
if (!nombre.value.trim() || !profesor.value.trim() || !grupo.value.trim()) {
  alert('Todos los campos son obligatorios');
  return;
}
```

## Confirmación de Eliminación

Antes de eliminar, se solicita confirmación al usuario:

```typescript
if (confirm('¿Está seguro de que desea eliminar esta reserva?')) {
  // Proceder con la eliminación
}
```

## Estilos

### Overlay

```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
```

### Contenido del Modal

```css
.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  min-width: 400px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

### Botones

```css
.btn-save {
  background: #4caf50;
  color: white;
}

.btn-cancel {
  background: #757575;
  color: white;
}

.btn-delete {
  background: #f44336;
  color: white;
}
```

## Uso Ejemplo

```vue
<HorarioModal
  v-if="modalVisible"
  :datos="datosModal"
  @close="modalVisible = false"
  @save="guardarReserva"
  @delete="eliminarReserva"
/>
```
