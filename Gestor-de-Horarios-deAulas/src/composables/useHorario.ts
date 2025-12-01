import { ref, computed } from 'vue';
import type { HorariosData, HorarioAula, IAsignatura } from '../types/schedule';
import { DIAS_SEMANA, BLOQUES_HORARIOS } from '../types/schedule';

const ejemploHorarios: HorariosData = {
  'Aula 101': [
    [ { nombre: 'DAWEC', profesor: 'A. Pérez', grupo: '2DAW' }, null, null, null, null, null ],
    [ null, null, { nombre: 'DIW', profesor: 'B. García', grupo: '2DAW' }, null, null, null ],
    [ null, null, null, null, null, null ],
    [ null, null, null, null, null, null ],
    [ null, null, null, null, null, null ],
  ],
  'Aula 205': [
    [ null, null, null, null, null, null ],
    [ null, null, null, null, null, null ],
    [ null, null, null, null, null, null ],
    [ null, null, null, null, null, null ],
    [ null, null, null, null, null, null ],
  ],
};

function crearHorarioVacio(): HorarioAula {
  return DIAS_SEMANA.map(() => Array(BLOQUES_HORARIOS.length).fill(null));
}

export function useHorario() {
  const horarios = ref<HorariosData>(ejemploHorarios);
  const aulas = computed(() => Object.keys(horarios.value));
  // Inicializa con la primera aula si existe, si no, string vacío
  const aulaSeleccionada = ref<string>(aulas.value[0] ?? '');
  // Devuelve la matriz del aula seleccionada, o una matriz vacía si no existe
  const horarioVisible = computed<HorarioAula>(() => {
    const aula = horarios.value[aulaSeleccionada.value];
    return aula ?? crearHorarioVacio();
  });
  const modalVisible = ref(false);
  const datosModal = ref<{ dia: number; hora: number; asignatura: IAsignatura | null } | null>(null);

  function abrirModal(dia: number, hora: number) {
    const fila = horarioVisible.value[dia] ?? [];
    const asignatura = fila[hora] ?? null;
    datosModal.value = { dia, hora, asignatura };
    modalVisible.value = true;
  }

  function guardarReserva(payload: { dia: number; hora: number; asignatura: IAsignatura }) {
    const aula = horarios.value[aulaSeleccionada.value];
    const fila = aula?.[payload.dia];
    if (fila) {
      fila[payload.hora] = payload.asignatura;
    }
    modalVisible.value = false;
  }

  function eliminarReserva(payload: { dia: number; hora: number }) {
    const aula = horarios.value[aulaSeleccionada.value];
    const fila = aula?.[payload.dia];
    if (fila) {
      fila[payload.hora] = null;
    }
    modalVisible.value = false;
  }

  return {
    horarios,
    aulas,
    aulaSeleccionada,
    horarioVisible,
    modalVisible,
    datosModal,
    abrirModal,
    guardarReserva,
    eliminarReserva,
    DIAS_SEMANA,
    BLOQUES_HORARIOS,
  };
}
