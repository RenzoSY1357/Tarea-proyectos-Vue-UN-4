<script setup lang="ts">
import { useHorario } from '../composables/useHorario';
import HorarioModal from './HorarioModal.vue';

const {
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
} = useHorario();

const obtenerBloque = (dia: number, hora: number) => {
  const fila = horarioVisible.value[dia];
  return fila ? fila[hora] ?? null : null;
};
</script>
<template>
<div class="gestor-horarios">
  <h2>Gestor de Horarios de Aulas</h2>
  <label for="aula-select">Aula:</label>
  <select id="aula-select" v-model="aulaSeleccionada">
    <option v-for="aula in aulas" :key="aula" :value="aula">{{ aula }}</option>
  </select>
  <table class="horario-grid">
    <thead>
      <tr>
        <th></th>
        <th v-for="(bloque, i) in BLOQUES_HORARIOS" :key="i">{{ bloque }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(dia, iDia) in DIAS_SEMANA" :key="iDia">
        <td><strong>{{ dia }}</strong></td>
        <td
          v-for="(_, iBloque) in BLOQUES_HORARIOS"
          :key="iBloque"
          @click="abrirModal(iDia, iBloque)"
          :class="{ libre: !obtenerBloque(iDia, iBloque) }"
        >
          <div v-if="obtenerBloque(iDia, iBloque)">
            <strong>{{ obtenerBloque(iDia, iBloque)?.nombre }}</strong><br>
            <span>{{ obtenerBloque(iDia, iBloque)?.profesor }}</span><br>
            <span>{{ obtenerBloque(iDia, iBloque)?.grupo }}</span>
          </div>
          <div v-else class="libre">Libre</div>
        </td>
      </tr>
    </tbody>
  </table>
  <HorarioModal
    v-if="modalVisible"
    :datos="datosModal"
    @close="modalVisible = false"
    @save="guardarReserva"
    @delete="eliminarReserva"
  />
</div>
</template>
<style scoped>
.gestor-horarios {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.gestor-horarios h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
}

.gestor-horarios label {
  font-weight: 600;
  color: #34495e;
  margin-right: 0.5rem;
}

.gestor-horarios select {
  padding: 0.5rem 1rem;
  border: 2px solid #3498db;
  border-radius: 6px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: border-color 0.3s;
  margin-bottom: 1.5rem;
}

.gestor-horarios select:hover {
  border-color: #2980b9;
}

.gestor-horarios select:focus {
  outline: none;
  border-color: #2980b9;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.horario-grid {
  width: 100%;
  border-collapse: collapse;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
}

.horario-grid thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.horario-grid th {
  padding: 1rem 0.5rem;
  text-align: center;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  white-space: nowrap;
}

.horario-grid tbody tr:nth-child(even) {
  background: #f8f9fa;
}

.horario-grid tbody tr:hover {
  background: #e8f4f8;
}

.horario-grid td {
  border: 1px solid #dee2e6;
  padding: 0.75rem 0.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 70px;
  vertical-align: middle;
}

.horario-grid td:first-child {
  font-weight: 700;
  background: #f1f3f5;
  color: #495057;
  cursor: default;
  border-right: 2px solid #dee2e6;
}

.horario-grid td:first-child:hover {
  background: #f1f3f5;
}

.horario-grid td:not(:first-child):hover {
  background: #d4edff;
  transform: scale(1.02);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.horario-grid td div {
  font-size: 0.85rem;
  line-height: 1.4;
}

.horario-grid td div strong {
  display: block;
  color: #2c3e50;
  font-size: 0.95rem;
  margin-bottom: 0.25rem;
}

.horario-grid td div span {
  display: block;
  color: #7f8c8d;
  font-size: 0.8rem;
}

.libre {
  background: #d4f4dd !important;
  color: #27ae60 !important;
  font-style: italic;
  font-weight: 500;
}

.libre:hover {
  background: #b8ecc4 !important;
}
</style>
