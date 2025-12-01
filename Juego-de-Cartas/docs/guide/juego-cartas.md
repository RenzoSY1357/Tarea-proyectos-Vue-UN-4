# Componente JuegoCartas.vue

El componente `JuegoCartas.vue` es el componente principal de la interfaz de usuario. Proporciona una experiencia visual e interactiva para el juego de cartas.

## Estructura

```vue
<script setup lang="ts">
import { useJuego } from '../composables/useJuego';
import { onMounted, computed } from 'vue';
// ... lógica del componente
</script>

<template>
  <!-- Interfaz del juego -->
</template>

<style scoped>
/* Estilos del juego */
</style>
```

## Integración con useJuego

El componente utiliza el composable `useJuego()` para acceder a toda la lógica del juego:

```typescript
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
```

## Elementos de la Interfaz

### 1. Título y Mensaje

```vue
<h1>Juego de Cartas - El Último Descarte</h1>

<div class="mensaje" :class="{ victoria: juegoTerminado && manoJugador.length === 0 }">
  {{ mensaje }}
</div>
```

El mensaje se actualiza dinámicamente mostrando:
- Estado del turno
- Cartas robadas
- Movimientos válidos/inválidos
- Victoria o fin del juego

### 2. Pilas (Mazo y Descarte)

#### Mazo de Robo

```vue
<div class="mazo" @click="handleRobarCarta" :class="{ disabled: !puedeJugar }">
  <div v-if="cartasEnMazo > 0" class="reverso">🂠</div>
  <div v-else class="vacio">Vacío</div>
  <div class="contador">{{ cartasEnMazo }} cartas</div>
</div>
```

**Características:**
- Muestra el reverso de una carta si hay cartas disponibles
- Indica "Vacío" si no quedan cartas
- Muestra el número de cartas restantes
- Clickeable para robar una carta
- Se deshabilita cuando el juego termina

#### Pila de Descarte

```vue
<div class="descarte">
  <div v-if="cartaSuperiorDescarte" class="carta" :class="getColorPalo(cartaSuperiorDescarte.palo)">
    <div class="carta-valor">{{ cartaSuperiorDescarte.valor }}</div>
    <div class="carta-palo">{{ SIMBOLOS_PALO[cartaSuperiorDescarte.palo] }}</div>
  </div>
  <div class="contador">{{ cartasEnDescarte }} cartas</div>
</div>
```

**Características:**
- Muestra la carta superior del descarte
- Colorea la carta según el palo (rojo para ♥♦, negro para ♠♣)
- Muestra el símbolo del palo
- Indica cuántas cartas hay en el descarte

### 3. Mano del Jugador

```vue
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
    >
      <div class="carta-valor">{{ carta.valor }}</div>
      <div class="carta-palo">{{ SIMBOLOS_PALO[carta.palo] }}</div>
    </div>
  </div>
</div>
```

**Características:**
- Muestra todas las cartas del jugador
- Las cartas jugables se resaltan con borde verde
- Hover effect en cartas jugables
- Click para jugar una carta
- Muestra el total de cartas en la mano

### 4. Controles

```vue
<div class="controles">
  <button @click="handleReiniciar" class="btn-reiniciar">
    🔄 Nuevo Juego
  </button>
  <div class="ayuda" v-if="!puedoJugarAlgunaCarta && puedeJugar && cartasEnMazo > 0">
    💡 No tienes cartas jugables. Roba del mazo.
  </div>
</div>
```

**Características:**
- Botón para reiniciar el juego
- Mensaje de ayuda cuando no hay cartas jugables

## Funciones del Componente

### `handleJugarCarta(carta: Carta)`

Maneja el click en una carta de la mano.

```typescript
function handleJugarCarta(carta: Carta) {
  jugarCarta(carta);
}
```

### `handleRobarCarta()`

Maneja el click en el mazo para robar una carta.

```typescript
function handleRobarCarta() {
  robarCarta();
}
```

### `handleReiniciar()`

Reinicia el juego completamente.

```typescript
function handleReiniciar() {
  iniciarJuego();
}
```

### `getColorPalo(palo: string): string`

Determina el color de una carta según su palo.

```typescript
function getColorPalo(palo: string): string {
  return palo === 'Corazones' || palo === 'Diamantes' ? 'rojo' : 'negro';
}
```

## Propiedades Computadas del Componente

### `puedoJugarAlgunaCarta`

Verifica si el jugador tiene alguna carta jugable.

```typescript
const puedoJugarAlgunaCarta = computed(() => {
  const cartaSuperior = cartaSuperiorDescarte.value;
  if (!cartaSuperior) return false;
  return manoJugador.value.some(carta => carta.esJugableSobre(cartaSuperior));
});
```

Se usa para mostrar el mensaje de ayuda.

## Estilos Visuales

### Diseño Responsivo

El tablero usa `flexbox` para adaptarse a diferentes tamaños:

```css
.tablero {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.pilas {
  display: flex;
  justify-content: center;
  gap: 60px;
}

.cartas-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  justify-content: center;
}
```

### Animaciones y Efectos

#### Hover en Cartas

```css
.carta:hover:not(.disabled) {
  transform: translateY(-10px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
}
```

#### Cartas Jugables

```css
.carta.jugable {
  border-color: #27ae60;
  box-shadow: 0 0 15px rgba(39, 174, 96, 0.5);
}

.carta.jugable:hover {
  border-color: #229954;
  transform: translateY(-15px) scale(1.05);
}
```

#### Mensaje de Victoria

```css
.mensaje.victoria {
  background: #c8e6c9;
  color: #2e7d32;
  font-size: 1.2em;
}
```

### Colores de Palos

```css
.carta.rojo {
  color: #e74c3c;
}

.carta.negro {
  color: #2c3e50;
}
```

## Estados Visuales

### Carta Disponible
- Borde normal
- Hover activo
- Cursor pointer

### Carta Jugable
- Borde verde brillante
- Sombra verde
- Hover más pronunciado

### Carta No Jugable
- Opacity reducida
- Sin hover effect
- Cursor normal

### Juego Terminado
- Todas las cartas deshabilitadas
- Mensaje de victoria/derrota destacado
- Solo botón de reinicio activo

## Uso

Para usar el componente en tu aplicación:

```vue
<script setup lang="ts">
import JuegoCartas from './components/JuegoCartas.vue';
</script>

<template>
  <div id="app">
    <JuegoCartas />
  </div>
</template>
```

## Accesibilidad

El componente incluye características de accesibilidad:

- **Title attributes**: Cada carta tiene un `title` con su nombre completo
- **Estados visuales claros**: Colores y efectos distinguibles
- **Feedback visual**: Animaciones y cambios de color
- **Mensajes informativos**: Texto claro sobre el estado del juego

## Mejoras Posibles

Ideas para extender el componente:

1. **Sonidos**: Añadir efectos de sonido al jugar/robar cartas
2. **Animaciones**: Transiciones suaves al mover cartas
3. **Estadísticas**: Mostrar número de turnos, tiempo transcurrido
4. **Dificultades**: Modos fácil/difícil con diferentes reglas
5. **Multijugador**: Adaptar para varios jugadores
6. **Guardado**: Persistir el estado del juego en localStorage
