<script setup lang="ts">
import { ref, computed } from 'vue';
import type { IButaca } from '../types/cinema';
import { EstadoButaca } from '../types/cinema';

const props = withDefaults(defineProps<{
  filas: number;
  columnas: number;
  precioPorButaca?: number;
}>(), {
  precioPorButaca: 8
});

// Función para inicializar la sala
function inicializarSala(): IButaca[][] {
  const sala: IButaca[][] = [];
  
  for (let fila = 0; fila < props.filas; fila++) {
    const filaButacas: IButaca[] = [];
    for (let col = 0; col < props.columnas; col++) {
      filaButacas.push({
        id: `F${fila + 1}-C${col + 1}`,
        fila,
        columna: col,
        estado: EstadoButaca.DISPONIBLE
      });
    }
    sala.push(filaButacas);
  }
  
  // Simular algunas butacas ocupadas y dañadas
  if (sala.length > 2 && sala[2].length > 3) {
    sala[2][3].estado = EstadoButaca.OCUPADO;
  }
  if (sala.length > 4 && sala[4].length > 5) {
    sala[4][5].estado = EstadoButaca.DAÑADO;
  }
  if (sala.length > 1 && sala[1].length > 2) {
    sala[1][2].estado = EstadoButaca.OCUPADO;
  }
  
  return sala;
}

const sala = ref<IButaca[][]>(inicializarSala());

// Computed para butacas seleccionadas
const butacasSeleccionadas = computed(() => {
  const seleccionadas: IButaca[] = [];
  for (const fila of sala.value) {
    for (const butaca of fila) {
      if (butaca.estado === EstadoButaca.SELECCIONADO) {
        seleccionadas.push(butaca);
      }
    }
  }
  return seleccionadas;
});

// Computed para total a pagar
const totalAPagar = computed(() => {
  return butacasSeleccionadas.value.length * props.precioPorButaca;
});

// Computed para resumen de selección
const resumenSeleccion = computed(() => {
  if (butacasSeleccionadas.value.length === 0) {
    return 'No hay butacas seleccionadas';
  }
  const ids = butacasSeleccionadas.value.map(b => b.id).join(', ');
  return `Butacas seleccionadas: ${ids}`;
});

// Función para seleccionar/deseleccionar una butaca
function seleccionarButaca(butaca: IButaca): void {
  if (butaca.estado === EstadoButaca.OCUPADO || butaca.estado === EstadoButaca.DAÑADO) {
    return; // No se puede seleccionar
  }
  
  if (butaca.estado === EstadoButaca.DISPONIBLE) {
    butaca.estado = EstadoButaca.SELECCIONADO;
  } else if (butaca.estado === EstadoButaca.SELECCIONADO) {
    butaca.estado = EstadoButaca.DISPONIBLE;
  }
}

// Función para confirmar reserva
function confirmarReserva(): void {
  if (butacasSeleccionadas.value.length === 0) {
    alert('No hay butacas seleccionadas');
    return;
  }
  
  const confirmacion = confirm(
    `¿Confirmar reserva de ${butacasSeleccionadas.value.length} butaca(s) por €${totalAPagar.value}?`
  );
  
  if (confirmacion) {
    for (const fila of sala.value) {
      for (const butaca of fila) {
        if (butaca.estado === EstadoButaca.SELECCIONADO) {
          butaca.estado = EstadoButaca.OCUPADO;
        }
      }
    }
    alert('¡Reserva confirmada con éxito!');
  }
}

// Función para obtener clase CSS según estado
function getClaseEstado(estado: EstadoButaca): string {
  return estado;
}

// Función para obtener emoji según estado
function getEmojiEstado(estado: EstadoButaca): string {
  switch (estado) {
    case EstadoButaca.DISPONIBLE:
      return '💺';
    case EstadoButaca.SELECCIONADO:
      return '✅';
    case EstadoButaca.OCUPADO:
      return '❌';
    case EstadoButaca.DAÑADO:
      return '🚫';
    default:
      return '💺';
  }
}
</script>

<template>
  <div class="sala-cine">
    <h1>🎬 Gestor de Sala de Cine</h1>
    
    <!-- Pantalla -->
    <div class="pantalla">
      <div class="pantalla-texto">PANTALLA</div>
    </div>

    <!-- Mapa de Butacas -->
    <div class="mapa-butacas">
      <div v-for="(fila, indexFila) in sala" :key="indexFila" class="fila">
        <span class="numero-fila">{{ indexFila + 1 }}</span>
        <div
          v-for="butaca in fila"
          :key="butaca.id"
          class="butaca"
          :class="[getClaseEstado(butaca.estado), {
            'clickable': butaca.estado === EstadoButaca.DISPONIBLE || butaca.estado === EstadoButaca.SELECCIONADO
          }]"
          :title="`${butaca.id} - ${butaca.estado}`"
          @click="seleccionarButaca(butaca)"
        >
          <span class="emoji">{{ getEmojiEstado(butaca.estado) }}</span>
          <span class="butaca-id">{{ butaca.id }}</span>
        </div>
        <span class="numero-fila">{{ indexFila + 1 }}</span>
      </div>
    </div>

    <!-- Leyenda -->
    <div class="leyenda">
      <div class="leyenda-item">
        <span class="emoji">💺</span>
        <span>Disponible</span>
      </div>
      <div class="leyenda-item">
        <span class="emoji">✅</span>
        <span>Seleccionado</span>
      </div>
      <div class="leyenda-item">
        <span class="emoji">❌</span>
        <span>Ocupado</span>
      </div>
      <div class="leyenda-item">
        <span class="emoji">🚫</span>
        <span>Dañado/No disponible</span>
      </div>
    </div>

    <!-- Resumen y Confirmación -->
    <div class="resumen">
      <div class="resumen-info">
        <p class="resumen-texto">{{ resumenSeleccion }}</p>
        <p class="resumen-total">
          <strong>Total a pagar:</strong> €{{ totalAPagar.toFixed(2) }}
          <span class="precio-detalle">({{ butacasSeleccionadas.length }} × €{{ precioPorButaca }})</span>
        </p>
      </div>
      <button 
        class="btn-confirmar"
        :disabled="butacasSeleccionadas.length === 0"
        @click="confirmarReserva"
      >
        Confirmar Reserva
      </button>
    </div>
  </div>
</template>

<style scoped>
.sala-cine {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.pantalla {
  background: linear-gradient(to bottom, #34495e, #2c3e50);
  border-radius: 50% 50% 0 0;
  padding: 15px;
  margin: 0 auto 40px;
  max-width: 600px;
  text-align: center;
  box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.3);
}

.pantalla-texto {
  color: white;
  font-size: 1.5em;
  font-weight: bold;
  letter-spacing: 5px;
}

.mapa-butacas {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 30px;
}

.fila {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.numero-fila {
  width: 30px;
  text-align: center;
  font-weight: bold;
  color: #7f8c8d;
}

.butaca {
  width: 60px;
  height: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 0.7em;
  transition: all 0.3s;
  background: white;
}

.butaca.clickable {
  cursor: pointer;
}

.butaca.clickable:hover {
  transform: scale(1.1);
}

.butaca.disponible {
  background: #ecf0f1;
  border-color: #bdc3c7;
}

.butaca.disponible:hover {
  background: #d5dbdb;
  border-color: #95a5a6;
}

.butaca.seleccionado {
  background: #2ecc71;
  border-color: #27ae60;
  color: white;
  font-weight: bold;
  transform: scale(1.05);
  box-shadow: 0 0 15px rgba(46, 204, 113, 0.5);
}

.butaca.seleccionado:hover {
  background: #27ae60;
}

.butaca.ocupado {
  background: #e74c3c;
  border-color: #c0392b;
  color: white;
  cursor: not-allowed;
  opacity: 0.7;
}

.butaca.dañado {
  background: #95a5a6;
  border-color: #7f8c8d;
  color: white;
  cursor: not-allowed;
  opacity: 0.5;
}

.emoji {
  font-size: 1.8em;
}

.butaca-id {
  font-size: 0.75em;
  margin-top: 2px;
}

.leyenda {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.leyenda-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.leyenda-item .emoji {
  font-size: 1.5em;
}

.resumen {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 10px;
  border: 2px solid #dee2e6;
}

.resumen-info {
  text-align: center;
}

.resumen-texto {
  font-size: 1.1em;
  color: #495057;
  margin-bottom: 10px;
}

.resumen-total {
  font-size: 1.3em;
  color: #2c3e50;
}

.precio-detalle {
  font-size: 0.8em;
  color: #6c757d;
  margin-left: 10px;
}

.btn-confirmar {
  padding: 15px 40px;
  font-size: 1.2em;
  font-weight: bold;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-confirmar:hover:not(:disabled) {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}

.btn-confirmar:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
