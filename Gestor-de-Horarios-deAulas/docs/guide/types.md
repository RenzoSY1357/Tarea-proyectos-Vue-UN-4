# Estructura de Datos

## Interfaces y Tipos

### IAsignatura

Representa la información de una asignatura reservada en un bloque horario.

```typescript
export interface IAsignatura {
  nombre: string;    // Nombre de la asignatura (ej. "DAWEC")
  profesor: string;  // Nombre del profesor (ej. "A. Pérez")
  grupo: string;     // Identificador del grupo (ej. "2DAW")
}
```

**Ejemplo de uso:**

```typescript
const asignatura: IAsignatura = {
  nombre: 'Desarrollo Web Entorno Cliente',
  profesor: 'Ana Pérez García',
  grupo: '2DAW'
};
```

### BloqueHorario

Representa un bloque horario individual que puede estar ocupado o libre.

```typescript
export type BloqueHorario = IAsignatura | null;
```

- **null**: Indica que el bloque está libre
- **IAsignatura**: Contiene la información de la reserva

### HorarioAula

Matriz bidimensional que representa el horario completo de un aula.

```typescript
export type HorarioAula = BloqueHorario[][];
```

**Estructura:**
- Primera dimensión: Días de la semana (5 elementos: Lunes-Viernes)
- Segunda dimensión: Bloques horarios (6 elementos: 8:00-14:00)

**Ejemplo:**

```typescript
const horario: HorarioAula = [
  // Lunes
  [
    { nombre: 'DAWEC', profesor: 'A. Pérez', grupo: '2DAW' },  // 8:00-9:00
    null,                                                        // 9:00-10:00 (Libre)
    { nombre: 'DIW', profesor: 'B. García', grupo: '2DAW' },   // 10:00-11:00
    null, null, null
  ],
  // Martes...
  [ /* ... */ ],
  // ...resto de días
];
```

### HorariosData

Objeto que almacena los horarios de todas las aulas.

```typescript
export type HorariosData = Record<string, HorarioAula>;
```

La clave es el nombre del aula y el valor es su horario completo.

**Ejemplo:**

```typescript
const horarios: HorariosData = {
  'Aula 101': [ /* matriz de horarios */ ],
  'Aula 205': [ /* matriz de horarios */ ],
  'Laboratorio 3': [ /* matriz de horarios */ ]
};
```

## Constantes

### DIAS_SEMANA

Array con los nombres de los días laborables.

```typescript
export const DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
```

### BLOQUES_HORARIOS

Array con las franjas horarias disponibles.

```typescript
export const BLOQUES_HORARIOS = [
  '8:00-9:00',
  '9:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-13:00',
  '13:00-14:00'
];
```

## Construcción de Datos

Para crear un horario vacío, se debe generar una matriz 5×6 de valores null:

```typescript
function crearHorarioVacio(): HorarioAula {
  return Array(5).fill(null).map(() => Array(6).fill(null));
}
```

Para inicializar horarios con datos de ejemplo:

```typescript
const ejemploHorarios: HorariosData = {
  'Aula 101': [
    [
      { nombre: 'DAWEC', profesor: 'A. Pérez', grupo: '2DAW' },
      null,
      { nombre: 'DIW', profesor: 'B. García', grupo: '2DAW' },
      null, null, null
    ],
    // ...resto de días
  ],
  'Aula 205': crearHorarioVacio()
};
```
