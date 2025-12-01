<script setup lang="ts">
import { ref, watch } from 'vue';
import type { IAsignatura } from '../types/schedule';

type DatosModal = { dia: number; hora: number; asignatura: IAsignatura | null } | null;

const props = defineProps<{ datos: DatosModal }>();
const emit = defineEmits<{
  (event: 'close'): void;
  (event: 'save', payload: { dia: number; hora: number; asignatura: IAsignatura }): void;
  (event: 'delete', payload: { dia: number; hora: number }): void;
}>();

const nombre = ref('');
const profesor = ref('');
const grupo = ref('');

watch(() => props.datos, (val) => {
  if (val?.asignatura) {
    nombre.value = val.asignatura.nombre;
    profesor.value = val.asignatura.profesor;
    grupo.value = val.asignatura.grupo;
  } else {
    nombre.value = '';
    profesor.value = '';
    grupo.value = '';
  }
}, { immediate: true });

function guardar() {
  if (!props.datos) {
    return;
  }
  if (!nombre.value.trim() || !profesor.value.trim() || !grupo.value.trim()) {
    alert('Todos los campos son obligatorios');
    return;
  }
  emit('save', {
    dia: props.datos.dia,
    hora: props.datos.hora,
    asignatura: {
      nombre: nombre.value,
      profesor: profesor.value,
      grupo: grupo.value,
    },
  });
}

function eliminar() {
  if (!props.datos) {
    return;
  }
  if (confirm('¿Eliminar la reserva?')) {
    emit('delete', {
      dia: props.datos.dia,
      hora: props.datos.hora,
    });
  }
}
</script>
<template>
<div class="modal-overlay">
  <div class="modal">
    <h3>{{ props.datos?.asignatura ? 'Editar Reserva' : 'Nueva Reserva' }}</h3>
    <form @submit.prevent="guardar">
      <label>Asignatura:</label>
      <input v-model="nombre" required />
      <label>Profesor:</label>
      <input v-model="profesor" required />
      <label>Grupo:</label>
      <input v-model="grupo" required />
      <div class="modal-actions">
        <button type="submit">Guardar</button>
        <button type="button" @click="emit('close')">Cancelar</button>
        <button v-if="props.datos?.asignatura" type="button" @click="eliminar">Eliminar reserva</button>
      </div>
    </form>
  </div>
</div>
</template>
<style scoped>
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal {
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  min-width: 320px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.15);
}
.modal-actions {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
}
</style>
