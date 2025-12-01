<script setup lang="ts">
import { useJuego } from '../composables/useJuego';
import { onMounted, computed } from 'vue';
import type { Carta } from '../core/Carta';
import { SIMBOLOS_PALO } from '../types/cards';

const {
  iniciarJuego,
  robarCarta,
  jugarCarta,
  manoJugador,
  cartaSuperiorDescarte,
  cartasEnMazo,
  cartasEnDescarte,
  mensaje,
  juegoTerminado,
  puedeJugar
} = useJuego();

onMounted(() => {
  iniciarJuego();
});

function handleJugarCarta(carta: Carta) {
  jugarCarta(carta);
}

function handleRobarCarta() {
  robarCarta();
}

function handleReiniciar() {
  iniciarJuego();
}

function getColorPalo(palo: string): string {
  return palo === 'Corazones' || palo === 'Diamantes' ? 'rojo' : 'negro';
}

const puedoJugarAlgunaCarta = computed(() => {
  const cartaSuperior = cartaSuperiorDescarte.value;
  if (!cartaSuperior) return false;
  return manoJugador.value.some(carta => carta.esJugableSobre(cartaSuperior));
});
</script>

<template>
  <div class="tablero">
    <h1>Juego de Cartas - El Último Descarte</h1>
    
    <div class="mensaje" :class="{ victoria: juegoTerminado && manoJugador.length === 0 }">
      {{ mensaje }}
    </div>

    <div class="pilas">
      <div class="mazo-container">
        <h3>Mazo</h3>
        <div class="mazo carta-reverso" @click="handleRobarCarta" :class="{ disabled: !puedeJugar }">
          <div class="carta-contenido">
            <div v-if="cartasEnMazo > 0" class="reverso">🂠</div>
            <div v-else class="vacio">Vacío</div>
          </div>
          <div class="contador">{{ cartasEnMazo }} cartas</div>
        </div>
      </div>

      <div class="descarte-container">
        <h3>Descarte</h3>
        <div class="descarte">
          <div v-if="cartaSuperiorDescarte" class="carta" :class="getColorPalo(cartaSuperiorDescarte.palo)">
            <div class="carta-valor">{{ cartaSuperiorDescarte.valor }}</div>
            <div class="carta-palo">{{ SIMBOLOS_PALO[cartaSuperiorDescarte.palo] }}</div>
          </div>
          <div v-else class="carta vacio">?</div>
          <div class="contador">{{ cartasEnDescarte }} cartas</div>
        </div>
      </div>
    </div>

    <div class="mano">
      <h3>Tu Mano ({{ manoJugador.length }} cartas)</h3>
      <div class="cartas-container">
        <div
          v-for="(carta, index) in manoJugador"
          :key="`${carta.palo}-${carta.valor}-${index}`"
          class="carta"
          :class="[
            getColorPalo(carta.palo),
            { 
              jugable: cartaSuperiorDescarte && carta.esJugableSobre(cartaSuperiorDescarte) && puedeJugar,
              disabled: !puedeJugar
            }
          ]"
          @click="handleJugarCarta(carta)"
          :title="carta.nombre"
        >
          <div class="carta-valor">{{ carta.valor }}</div>
          <div class="carta-palo">{{ SIMBOLOS_PALO[carta.palo] }}</div>
        </div>
      </div>
    </div>

    <div class="controles">
      <button @click="handleReiniciar" class="btn-reiniciar">
        🔄 Nuevo Juego
      </button>
      <div class="ayuda" v-if="!puedoJugarAlgunaCarta && puedeJugar && cartasEnMazo > 0">
        💡 No tienes cartas jugables. Roba del mazo.
      </div>
    </div>
  </div>
</template>

<style scoped>
.tablero {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 20px;
}

.mensaje {
  text-align: center;
  padding: 15px;
  background: #e3f2fd;
  border-radius: 8px;
  margin-bottom: 20px;
  font-weight: bold;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mensaje.victoria {
  background: #c8e6c9;
  color: #2e7d32;
  font-size: 1.2em;
}

.pilas {
  display: flex;
  justify-content: center;
  gap: 60px;
  margin: 40px 0;
}

.mazo-container, .descarte-container {
  text-align: center;
}

.mazo-container h3, .descarte-container h3 {
  margin-bottom: 15px;
  color: #555;
}

.mazo, .descarte {
  position: relative;
}

.carta, .carta-reverso {
  width: 120px;
  height: 170px;
  border: 3px solid #333;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 1.5em;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  background: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.carta-reverso {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  cursor: pointer;
}

.carta-reverso:hover:not(.disabled) {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
}

.carta-reverso.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.reverso {
  font-size: 4em;
  color: white;
}

.vacio {
  color: #999;
  font-size: 1.2em;
}

.carta.rojo {
  color: #e74c3c;
}

.carta.negro {
  color: #2c3e50;
}

.carta-valor {
  font-size: 2em;
  margin-bottom: 10px;
}

.carta-palo {
  font-size: 2.5em;
}

.contador {
  margin-top: 10px;
  font-size: 0.9em;
  color: #666;
}

.mano {
  margin: 40px 0;
}

.mano h3 {
  text-align: center;
  color: #555;
  margin-bottom: 20px;
}

.cartas-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
  min-height: 200px;
}

.mano .carta {
  width: 100px;
  height: 140px;
  font-size: 1.2em;
}

.mano .carta:hover:not(.disabled) {
  transform: translateY(-10px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
}

.mano .carta.jugable {
  border-color: #27ae60;
  box-shadow: 0 0 15px rgba(39, 174, 96, 0.5);
}

.mano .carta.jugable:hover {
  border-color: #229954;
  transform: translateY(-15px) scale(1.05);
}

.mano .carta.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.controles {
  text-align: center;
  margin-top: 30px;
}

.btn-reiniciar {
  padding: 12px 30px;
  font-size: 1.1em;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s;
}

.btn-reiniciar:hover {
  background: #2980b9;
}

.ayuda {
  margin-top: 15px;
  padding: 10px;
  background: #fff3cd;
  border-radius: 5px;
  color: #856404;
  font-size: 0.95em;
}
</style>
