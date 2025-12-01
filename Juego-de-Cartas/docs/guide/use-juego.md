# Composable useJuego

El composable `useJuego()` encapsula toda la lógica reactiva y el estado del juego de cartas. Utiliza la Composition API de Vue 3 para proporcionar una interfaz limpia y reactiva.

## Definición

```typescript
export function useJuego() {
  // Estado reactivo
  const mazo: Ref<Pila<Carta>>
  const descarte: Ref<Pila<Carta>>
  const manoJugador: Ref<Carta[]>
  const mensaje: Ref<string>
  const juegoTerminado: Ref<boolean>

  // Métodos
  function iniciarJuego(): void
  function robarCarta(): void
  function jugarCarta(cartaAJugar: Carta): void
  function reconstituirMazo(): void

  // Estado computado
  const cartaSuperiorDescarte: ComputedRef<Carta | undefined>
  const cartasEnMazo: ComputedRef<number>
  const cartasEnDescarte: ComputedRef<number>
  const puedeJugar: ComputedRef<boolean>

  return {
    iniciarJuego,
    robarCarta,
    jugarCarta,
    manoJugador: readonly(manoJugador),
    cartaSuperiorDescarte,
    cartasEnMazo,
    cartasEnDescarte,
    mensaje: readonly(mensaje),
    juegoTerminado: readonly(juegoTerminado),
    puedeJugar
  }
}
```

## Estado Reactivo

### `mazo: Ref<Pila<Carta>>`

Pila que contiene las cartas disponibles para robar.

### `descarte: Ref<Pila<Carta>>`

Pila que contiene las cartas descartadas. La carta en la cima es la que determina qué cartas se pueden jugar.

### `manoJugador: Ref<Carta[]>`

Array con las cartas que actualmente tiene el jugador.

### `mensaje: Ref<string>`

Mensaje informativo para el jugador (ej. "Jugaste: 7♥", "Movimiento no válido").

### `juegoTerminado: Ref<boolean>`

Indica si el juego ha terminado (por victoria o por no tener más jugadas posibles).

## Métodos

### `iniciarJuego(): void`

Inicializa o reinicia el juego.

**Proceso:**
1. Limpia el estado anterior
2. Crea una baraja de 52 cartas
3. Baraja las cartas aleatoriamente
4. Llena la pila del mazo
5. Reparte 7 cartas al jugador
6. Coloca 1 carta en la pila de descarte

**Ejemplo:**
```typescript
const juego = useJuego();
juego.iniciarJuego();
```

**Resultado esperado:**
- Mazo: 44 cartas (52 - 7 - 1)
- Mano del jugador: 7 cartas
- Descarte: 1 carta

### `robarCarta(): void`

El jugador roba una carta del mazo.

**Comportamiento:**
- Si el mazo está vacío, llama a `reconstituirMazo()`
- Saca una carta del mazo (`pop`)
- Añade la carta a la mano del jugador
- Verifica el estado del juego

**Ejemplo:**
```typescript
juego.robarCarta();
console.log(`Ahora tienes ${juego.manoJugador.value.length} cartas`);
```

### `jugarCarta(cartaAJugar: Carta): void`

Intenta jugar una carta de la mano al descarte.

**Parámetros:**
- `cartaAJugar`: La carta que se intenta jugar

**Comportamiento:**
- Verifica si la carta es jugable sobre la carta superior del descarte
- Si es válida:
  - Elimina la carta de la mano
  - La añade al descarte
  - Verifica si el jugador ganó (mano vacía)
- Si no es válida:
  - Muestra un mensaje de error
  - No modifica el estado

**Ejemplo:**
```typescript
const carta = juego.manoJugador.value[0];
juego.jugarCarta(carta);
```

### `reconstituirMazo(): void`

Reconstituye el mazo cuando se queda sin cartas.

**Proceso:**
1. Mantiene la carta superior del descarte
2. Toma todas las demás cartas del descarte
3. Las baraja aleatoriamente
4. Las coloca de nuevo en el mazo
5. Deja solo la carta superior en el descarte

**Ejemplo de escenario:**
```typescript
// Estado antes:
// Mazo: [] (vacío)
// Descarte: [2♠, 5♥, K♣, 7♦] (7♦ en la cima)

reconstituirMazo();

// Estado después:
// Mazo: [2♠, 5♥, K♣] (barajadas)
// Descarte: [7♦]
```

## Propiedades Computadas

### `cartaSuperiorDescarte: ComputedRef<Carta | undefined>`

Devuelve la carta en la cima del descarte (la carta "activa").

**Uso:**
```typescript
const cartaActiva = juego.cartaSuperiorDescarte.value;
if (cartaActiva) {
  console.log(`Carta activa: ${cartaActiva.simbolo}`);
}
```

### `cartasEnMazo: ComputedRef<number>`

Número de cartas restantes en el mazo.

**Uso:**
```typescript
console.log(`Cartas en el mazo: ${juego.cartasEnMazo.value}`);
```

### `cartasEnDescarte: ComputedRef<number>`

Número de cartas en la pila de descarte.

**Uso:**
```typescript
console.log(`Cartas descartadas: ${juego.cartasEnDescarte.value}`);
```

### `puedeJugar: ComputedRef<boolean>`

Indica si el juego está activo (no ha terminado).

**Uso:**
```typescript
if (juego.puedeJugar.value) {
  // Permitir jugadas
}
```

## Funciones Auxiliares Internas

### `crearBaraja(): Carta[]`

Crea una baraja estándar de 52 cartas.

```typescript
function crearBaraja(): Carta[] {
  const baraja: Carta[] = [];
  for (const palo of PALOS) {
    for (const valor of VALORES) {
      baraja.push(new Carta(palo, valor));
    }
  }
  return baraja; // 4 palos × 13 valores = 52 cartas
}
```

### `barajar(cartas: Carta[]): Carta[]`

Baraja un array de cartas usando el algoritmo Fisher-Yates.

```typescript
function barajar(cartas: Carta[]): Carta[] {
  const barajadas = [...cartas];
  for (let i = barajadas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [barajadas[i], barajadas[j]] = [barajadas[j], barajadas[i]];
  }
  return barajadas;
}
```

### `verificarEstadoJuego(): void`

Verifica si el jugador puede continuar o el juego debe terminar.

**Criterios de fin de juego:**
- No hay cartas jugables en la mano
- El mazo está vacío
- El descarte solo tiene 1 carta (no se puede reconstituir)

## Uso en Componentes

```vue
<script setup lang="ts">
import { useJuego } from '@/composables/useJuego';
import { onMounted } from 'vue';

const {
  iniciarJuego,
  robarCarta,
  jugarCarta,
  manoJugador,
  cartaSuperiorDescarte,
  mensaje
} = useJuego();

onMounted(() => {
  iniciarJuego();
});

function handleJugarCarta(carta: Carta) {
  jugarCarta(carta);
}
</script>

<template>
  <div>
    <p>{{ mensaje }}</p>
    <button @click="robarCarta">Robar Carta</button>
    
    <div v-for="carta in manoJugador" :key="carta.nombre">
      <button @click="handleJugarCarta(carta)">
        {{ carta.simbolo }}
      </button>
    </div>
  </div>
</template>
```

## Ventajas del Patrón Composable

1. **Reutilizable**: Se puede usar en múltiples componentes
2. **Testeable**: La lógica está separada de la UI
3. **Reactivo**: Todos los cambios se propagan automáticamente
4. **Encapsulado**: El estado interno está protegido (`readonly`)
5. **Modular**: Fácil de mantener y extender

## Testing

El composable cuenta con tests exhaustivos en `useJuego.spec.ts`:

- ✅ Inicialización correcta del juego
- ✅ Jugadas válidas
- ✅ Jugadas inválidas
- ✅ Robo de cartas
- ✅ Reconstitución del mazo
- ✅ Detección de victoria
