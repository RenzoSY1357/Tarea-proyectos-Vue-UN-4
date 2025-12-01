# Composable useHorario

El composable `useHorario` encapsula toda la lógica de negocio y el estado reactivo del gestor de horarios.

## Importación

```typescript
import { useHorario } from '@/composables/useHorario';
```

## Estado Reactivo

### horarios
```typescript
const horarios: Ref<HorariosData>
```
Objeto reactivo que contiene todos los horarios de todas las aulas.

### aulaSeleccionada
```typescript
const aulaSeleccionada: Ref<string>
```
Nombre del aula actualmente seleccionada.

### modalVisible
```typescript
const modalVisible: Ref<boolean>
```
Controla la visibilidad del modal de edición/creación.

### datosModal
```typescript
const datosModal: Ref<{ dia: number; hora: number; asignatura: IAsignatura | null } | null>
```
Contiene los datos del bloque horario que se está editando o creando.

## Propiedades Computadas

### aulas
```typescript
const aulas: ComputedRef<string[]>
```
Array con los nombres de todas las aulas disponibles.

**Ejemplo:**
```typescript
const { aulas } = useHorario();
console.log(aulas.value); // ['Aula 101', 'Aula 205', 'Laboratorio 3']
```

### horarioVisible
```typescript
const horarioVisible: ComputedRef<HorarioAula>
```
Matriz del horario del aula actualmente seleccionada. Si el aula no tiene horario, devuelve una matriz vacía.

## Métodos

### abrirModal(dia: number, hora: number)

Abre el modal para crear o editar una reserva.

**Parámetros:**
- `dia` (number): Índice del día (0=Lunes, 1=Martes, ..., 4=Viernes)
- `hora` (number): Índice del bloque horario (0=8:00-9:00, ..., 5=13:00-14:00)

**Ejemplo:**
```typescript
const { abrirModal } = useHorario();

// Abrir modal para el miércoles a las 10:00
abrirModal(2, 2);
```

### guardarReserva(payload)

Guarda o actualiza una reserva en el horario.

**Parámetros:**
```typescript
{
  dia: number;
  hora: number;
  asignatura: IAsignatura;
}
```

**Ejemplo:**
```typescript
const { guardarReserva } = useHorario();

guardarReserva({
  dia: 0,
  hora: 1,
  asignatura: {
    nombre: 'Matemáticas',
    profesor: 'Carlos López',
    grupo: '1ESO'
  }
});
```

### eliminarReserva(payload)

Elimina una reserva estableciendo el bloque a `null`.

**Parámetros:**
```typescript
{
  dia: number;
  hora: number;
}
```

**Ejemplo:**
```typescript
const { eliminarReserva } = useHorario();

// Eliminar la reserva del martes a las 9:00
eliminarReserva({ dia: 1, hora: 1 });
```

## Uso Completo

```typescript
<script setup lang="ts">
import { useHorario } from '@/composables/useHorario';

const {
  // Estado
  aulaSeleccionada,
  modalVisible,
  datosModal,
  
  // Propiedades computadas
  aulas,
  horarioVisible,
  
  // Métodos
  abrirModal,
  guardarReserva,
  eliminarReserva,
  
  // Constantes
  DIAS_SEMANA,
  BLOQUES_HORARIOS
} = useHorario();

// Cambiar de aula
aulaSeleccionada.value = 'Aula 205';

// Abrir modal para crear reserva
abrirModal(0, 0); // Lunes 8:00

// Guardar reserva
guardarReserva({
  dia: 0,
  hora: 0,
  asignatura: {
    nombre: 'DAWEC',
    profesor: 'Ana Pérez',
    grupo: '2DAW'
  }
});
</script>
```

## Implementación Interna

### crearHorarioVacio()

Función auxiliar que genera una matriz 5×6 vacía:

```typescript
function crearHorarioVacio(): HorarioAula {
  return Array(5).fill(null).map(() => Array(6).fill(null));
}
```

### Acceso Seguro

El composable utiliza patrones de acceso seguro para evitar errores:

```typescript
// Usando optional chaining
const bloque = horarioVisible.value[dia]?.[hora] ?? null;

// Con verificación de existencia
const fila = aula?.[payload.dia];
if (fila) {
  fila[payload.hora] = payload.asignatura;
}
```
