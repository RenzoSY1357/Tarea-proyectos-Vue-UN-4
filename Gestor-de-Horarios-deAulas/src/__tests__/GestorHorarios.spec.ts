import { describe, it, expect, beforeEach } from 'vitest';
import { ref } from 'vue';
import type { HorariosData, HorarioAula, IAsignatura } from '../types/schedule';

// Mock del composable useHorario para probar la lógica
function createTestHorario() {
  const crearHorarioVacio = (): HorarioAula => {
    return Array(5).fill(null).map(() => Array(6).fill(null));
  };

  const ejemploHorarios: HorariosData = {
    'Aula 101': [
      [
        { nombre: 'DAWEC', profesor: 'A. Pérez', grupo: '2DAW' },
        { nombre: 'DIW', profesor: 'B. García', grupo: '2DAW' },
        null,
        { nombre: 'DWES', profesor: 'C. López', grupo: '2DAW' },
        null,
        null,
      ],
      [null, null, { nombre: 'DIW', profesor: 'B. García', grupo: '2DAW' }, null, null, null],
      [null, null, null, null, null, null],
      [{ nombre: 'DAWEC', profesor: 'A. Pérez', grupo: '2DAW' }, null, null, null, null, null],
      [null, null, null, null, null, null],
    ],
    'Aula 205': crearHorarioVacio(),
  };

  const horarios = ref<HorariosData>(ejemploHorarios);
  const aulaSeleccionada = ref<string>('Aula 101');

  const aulas = Object.keys(horarios.value);
  const horarioVisible = () => horarios.value[aulaSeleccionada.value] ?? crearHorarioVacio();

  const guardarReserva = (payload: { dia: number; hora: number; asignatura: IAsignatura }) => {
    const aula = horarios.value[aulaSeleccionada.value];
    const fila = aula?.[payload.dia];
    if (fila) {
      fila[payload.hora] = payload.asignatura;
    }
  };

  const eliminarReserva = (payload: { dia: number; hora: number }) => {
    const aula = horarios.value[aulaSeleccionada.value];
    const fila = aula?.[payload.dia];
    if (fila) {
      fila[payload.hora] = null;
    }
  };

  return {
    horarios,
    aulaSeleccionada,
    aulas,
    horarioVisible,
    guardarReserva,
    eliminarReserva,
  };
}

describe('GestorHorarios - Lógica de Negocio', () => {
  let testHorario: ReturnType<typeof createTestHorario>;

  beforeEach(() => {
    testHorario = createTestHorario();
  });

  it('Test 1: Estado Inicial - Verificar que horarioVisible corresponde a la primera aula', () => {
    // El aula seleccionada debe ser la primera
    expect(testHorario.aulaSeleccionada.value).toBe('Aula 101');
    
    // El horario visible debe ser el de Aula 101
    const horarioActual = testHorario.horarioVisible();
    expect(horarioActual).toBeDefined();
    expect(horarioActual.length).toBe(5); // 5 días
    expect(horarioActual[0]?.length).toBe(6); // 6 bloques horarios
    
    // Verificar que existe la reserva de DAWEC el lunes a las 8:00
    expect(horarioActual[0]?.[0]).toEqual({
      nombre: 'DAWEC',
      profesor: 'A. Pérez',
      grupo: '2DAW',
    });
  });

  it('Test 2: Cambio de Aula - Verificar que horarioVisible se actualiza al cambiar aula', () => {
    // Cambiar a Aula 205
    testHorario.aulaSeleccionada.value = 'Aula 205';
    
    const horarioNuevo = testHorario.horarioVisible();
    
    // El Aula 205 debe estar vacía (todos los bloques null)
    expect(horarioNuevo.length).toBe(5);
    expect(horarioNuevo[0]?.[0]).toBeNull();
    expect(horarioNuevo[0]?.[1]).toBeNull();
    
    // Verificar que todos los bloques están vacíos
    const todosVacios = horarioNuevo.every(dia => dia.every(bloque => bloque === null));
    expect(todosVacios).toBe(true);
  });

  it('Test 3: Añadir Reserva - Insertar una nueva asignatura en un bloque null', () => {
    // Seleccionar Aula 205 (vacía)
    testHorario.aulaSeleccionada.value = 'Aula 205';
    
    const nuevaAsignatura: IAsignatura = {
      nombre: 'Matemáticas',
      profesor: 'D. Martínez',
      grupo: '1ESO',
    };
    
    // Añadir reserva el lunes (día 0) a las 9:00 (hora 1)
    testHorario.guardarReserva({ dia: 0, hora: 1, asignatura: nuevaAsignatura });
    
    // Verificar que se ha insertado correctamente
    const horarioActualizado = testHorario.horarioVisible();
    expect(horarioActualizado[0]?.[1]).toEqual(nuevaAsignatura);
  });

  it('Test 4: Modificar Reserva - Actualizar una asignatura existente', () => {
    // Aula 101 tiene DAWEC el lunes a las 8:00
    testHorario.aulaSeleccionada.value = 'Aula 101';
    
    const asignaturaModificada: IAsignatura = {
      nombre: 'DAWEC Avanzado',
      profesor: 'E. Fernández',
      grupo: '2DAW',
    };
    
    // Modificar la reserva del lunes (día 0) a las 8:00 (hora 0)
    testHorario.guardarReserva({ dia: 0, hora: 0, asignatura: asignaturaModificada });
    
    // Verificar que se ha actualizado correctamente
    const horarioActualizado = testHorario.horarioVisible();
    expect(horarioActualizado[0]?.[0]).toEqual(asignaturaModificada);
    expect(horarioActualizado[0]?.[0]?.nombre).toBe('DAWEC Avanzado');
    expect(horarioActualizado[0]?.[0]?.profesor).toBe('E. Fernández');
  });

  it('Test 5: Eliminar Reserva - Establecer un bloque a null', () => {
    // Aula 101 tiene DAWEC el lunes a las 8:00
    testHorario.aulaSeleccionada.value = 'Aula 101';
    
    // Verificar que existe la reserva antes de eliminar
    const horarioAntes = testHorario.horarioVisible();
    expect(horarioAntes[0]?.[0]).not.toBeNull();
    
    // Eliminar la reserva del lunes (día 0) a las 8:00 (hora 0)
    testHorario.eliminarReserva({ dia: 0, hora: 0 });
    
    // Verificar que el bloque ahora está vacío
    const horarioDespues = testHorario.horarioVisible();
    expect(horarioDespues[0]?.[0]).toBeNull();
  });
});
