# Gestor de Horarios de Aulas

Sistema de gestión de horarios para múltiples aulas implementado con Vue 3, TypeScript y Composition API.

## 🎯 Descripción

Aplicación de una sola página (SPA) que permite a un administrador gestionar los horarios de múltiples aulas. La interfaz muestra una vista de cuadrícula con días de la semana y bloques horarios, permitiendo operaciones CRUD completas sobre las reservas de asignaturas.

## ✨ Características

- 📅 Vista de cuadrícula: 5 días × 6 bloques horarios
- 🏫 Selector de aulas con cambio dinámico
- ➕ Crear nuevas reservas de asignaturas
- ✏️ Editar reservas existentes
- 🗑️ Eliminar reservas
- 📊 Visualización clara de horarios ocupados y libres
- 💾 Gestión reactiva con Vue 3
- ✅ Tests completos con Vitest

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

# Documentación
npm run docs:dev
```

## 📁 Estructura del Proyecto

```
src/
├── types/
│   └── schedule.ts           # Interfaces y tipos
├── composables/
│   └── useHorario.ts         # Lógica de negocio reactiva
├── components/
│   ├── GestorHorarios.vue    # Componente principal
│   └── HorarioModal.vue      # Modal CRUD
├── __tests__/
│   └── GestorHorarios.spec.ts # Tests
└── App.vue
```

## 📚 Tipos de Datos

### IAsignatura

```typescript
interface IAsignatura {
  nombre: string;    // Nombre de la asignatura
  profesor: string;  // Nombre del profesor
  grupo: string;     // Grupo/curso
}
```

### Tipos Derivados

```typescript
type BloqueHorario = IAsignatura | null;  // Puede estar vacío
type HorarioAula = BloqueHorario[][];     // Matriz 5×6
type HorariosData = Record<string, HorarioAula>; // Horarios por aula
```

### Constantes

```typescript
DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']
BLOQUES_HORARIOS = [
  '8:00-9:00', '9:00-10:00', '10:00-11:00',
  '11:00-12:00', '12:00-13:00', '13:00-14:00'
]
```

## 🎮 Uso

### Componente Principal

```vue
<template>
  <GestorHorarios />
</template>

<script setup>
import GestorHorarios from './components/GestorHorarios.vue';
</script>
```

### Composable useHorario

```typescript
const {
  horarioVisible,      // Horario del aula seleccionada
  aulaSeleccionada,    // Aula actual
  aulas,              // Lista de aulas
  abrirModal,         // Abrir modal CRUD
  guardarReserva,     // Crear/Modificar
  eliminarReserva,    // Eliminar
  DIAS_SEMANA,        // Constantes
  BLOQUES_HORARIOS
} = useHorario();
```

## 🔧 Operaciones CRUD

### Crear Reserva

```typescript
guardarReserva({
  dia: 0,  // Lunes
  hora: 2, // 10:00-11:00
  asignatura: {
    nombre: 'Matemáticas',
    profesor: 'Prof. García',
    grupo: '1º ESO'
  }
});
```

### Modificar Reserva

```typescript
// Mismo método que crear, sobrescribe el bloque
guardarReserva({
  dia: 0,
  hora: 2,
  asignatura: {
    nombre: 'Física',
    profesor: 'Prof. López',
    grupo: '1º ESO'
  }
});
```

### Eliminar Reserva

```typescript
eliminarReserva({
  dia: 0,
  hora: 2
});
// El bloque queda como null (libre)
```

## 🧪 Testing

### Ejecutar Tests

```bash
npm run test
```

### Tests Implementados

1. **Test 1: Estado Inicial**
   - Verifica que `horarioVisible` corresponde a la primera aula
   - Comprueba estructura de 5 días × 6 bloques

2. **Test 2: Cambio de Aula**
   - Comprueba que `horarioVisible` se actualiza al cambiar `aulaSeleccionada`
   - Verifica que los horarios son diferentes

3. **Test 3: Añadir Reserva**
   - Inserta una nueva asignatura en un bloque `null`
   - Verifica que los datos se guardan correctamente

4. **Test 4: Modificar Reserva**
   - Actualiza una asignatura existente
   - Comprueba que los datos antiguos se reemplazan

5. **Test 5: Eliminar Reserva**
   - Establece un bloque a `null`
   - Verifica que el bloque queda libre

## 🎨 Interfaz de Usuario

### Selector de Aulas

```html
<select v-model="aulaSeleccionada">
  <option v-for="aula in aulas" :value="aula">
    {{ aula }}
  </option>
</select>
```

### Cuadrícula de Horario

- **Celdas ocupadas**: Muestran nombre, profesor y grupo
- **Celdas libres**: Muestran "Libre"
- **Click en celda**: Abre modal para crear/editar/eliminar

### Modal CRUD

- **Formulario**: Campos para nombre, profesor, grupo
- **Botón Guardar**: Crear o modificar
- **Botón Eliminar**: Solo visible al editar
- **Validación**: Todos los campos obligatorios

## 💡 Características Técnicas

### Reactividad con Refs

```typescript
const horarios = ref<HorariosData>({ /* datos */ });
const aulaSeleccionada = ref<string>('Aula 101');
```

### Propiedades Computadas

```typescript
const horarioVisible = computed<HorarioAula>(() => {
  const aula = horarios.value[aulaSeleccionada.value];
  return aula ?? crearHorarioVacio();
});
```

### Acceso Seguro a Arrays

```typescript
function abrirModal(dia: number, hora: number) {
  const fila = horarioVisible.value[dia];
  const asignatura = fila ? fila[hora] ?? null : null;
  // ...
}
```

## 📖 Documentación Completa

La documentación detallada está disponible en:

```bash
npm run docs:dev
```

Incluye:
- Guía de instalación
- Documentación de tipos
- API del composable
- Ejemplos de uso
- Guía de componentes

## 🔧 Tecnologías

- **Vue 3.5** - Composition API, `<script setup>`
- **TypeScript 5.9** - Tipado estático
- **Vite 7.2** - Build tool ultrarrápido
- **Vitest 2.1** - Testing framework
- **VuePress 2.0** - Generador de documentación

## 📝 Requisitos Cumplidos

- [x] Selector de aula con cambio dinámico
- [x] Vista de cuadrícula 5 días × 6 bloques
- [x] Estados visuales: ocupado/libre
- [x] Click en celda abre modal
- [x] Modal con formulario CRUD
- [x] Crear nuevas reservas (campos: nombre, profesor, grupo)
- [x] Editar reservas existentes (pre-carga datos)
- [x] Eliminar reservas con confirmación
- [x] Tipos e interfaces TypeScript
- [x] Composable con lógica reactiva
- [x] 5 tests unitarios con Vitest
- [x] Documentación VuePress

## 🎯 Ejemplos de Uso

### Ejemplo 1: Añadir Reserva

```
1. Seleccionar "Aula 101"
2. Click en celda "Miércoles 10:00-11:00" (vacía)
3. Completar formulario:
   - Nombre: "Programación"
   - Profesor: "Ana García"
   - Grupo: "2º DAW"
4. Click "Guardar"
5. La celda muestra la nueva reserva
```

### Ejemplo 2: Modificar Reserva

```
1. Click en celda ocupada "Lunes 8:00-9:00"
2. Modal se abre con datos existentes
3. Cambiar profesor de "Juan López" a "María Sánchez"
4. Click "Guardar"
5. La celda muestra el nuevo profesor
```

### Ejemplo 3: Eliminar Reserva

```
1. Click en celda ocupada
2. En el modal, click "Eliminar Reserva"
3. Confirmar la eliminación
4. La celda queda "Libre"
```

## 📄 Licencia

MIT

## 👤 Autor

Desarrollado como parte de la práctica UD4 - Estructuras definidas por el usuario en JS
