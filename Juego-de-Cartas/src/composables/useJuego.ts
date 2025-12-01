import { ref, computed, readonly } from 'vue';
import { Pila } from '../core/Pila';
import { Carta } from '../core/Carta';
import { PALOS, VALORES } from '../types/cards';
import type { Palo, Valor } from '../types/cards';

export function useJuego() {
  const mazo = ref(new Pila<Carta>());
  const descarte = ref(new Pila<Carta>());
  const manoJugador = ref<Carta[]>([]);
  const mensaje = ref<string>('');
  const juegoTerminado = ref(false);

  function crearBaraja(): Carta[] {
    const baraja: Carta[] = [];
    for (const palo of PALOS) {
      for (const valor of VALORES) {
        baraja.push(new Carta(palo, valor));
      }
    }
    return baraja;
  }

  function barajar(cartas: Carta[]): Carta[] {
    const barajadas = [...cartas];
    for (let i = barajadas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [barajadas[i], barajadas[j]] = [barajadas[j], barajadas[i]];
    }
    return barajadas;
  }

  function iniciarJuego(): void {
    // Limpiar estado
    mazo.value.clear();
    descarte.value.clear();
    manoJugador.value = [];
    mensaje.value = '';
    juegoTerminado.value = false;

    // Crear y barajar las 52 cartas
    const baraja = barajar(crearBaraja());

    // Llenar el mazo
    baraja.forEach(carta => mazo.value.push(carta));

    // Repartir 7 cartas al jugador
    for (let i = 0; i < 7; i++) {
      const carta = mazo.value.pop();
      if (carta) manoJugador.value.push(carta);
    }

    // Colocar una carta en el descarte
    const cartaInicial = mazo.value.pop();
    if (cartaInicial) descarte.value.push(cartaInicial);

    mensaje.value = '¡Juego iniciado! Selecciona una carta para jugar.';
  }

  function reconstituirMazo(): void {
    if (descarte.value.size() <= 1) {
      mensaje.value = 'No hay suficientes cartas para reconstituir el mazo.';
      return;
    }

    // Mantener la carta superior
    const cartaSuperior = descarte.value.pop();
    
    // Obtener todas las demás cartas del descarte
    const cartasParaMazo = descarte.value.getElementos();
    
    // Limpiar descarte
    descarte.value.clear();
    
    // Devolver la carta superior al descarte
    if (cartaSuperior) descarte.value.push(cartaSuperior);
    
    // Barajar y llenar el mazo
    const cartasBarajadas = barajar(cartasParaMazo);
    cartasBarajadas.forEach(carta => mazo.value.push(carta));
    
    mensaje.value = 'Mazo reconstituido desde el descarte.';
  }

  function robarCarta(): void {
    if (juegoTerminado.value) {
      mensaje.value = 'El juego ha terminado.';
      return;
    }

    if (mazo.value.isEmpty()) {
      reconstituirMazo();
      if (mazo.value.isEmpty()) {
        mensaje.value = 'No hay más cartas disponibles.';
        return;
      }
    }

    const carta = mazo.value.pop();
    if (carta) {
      manoJugador.value.push(carta);
      mensaje.value = `Robaste: ${carta.simbolo}`;
      
      // Verificar si el jugador puede jugar alguna carta
      verificarEstadoJuego();
    }
  }

  function jugarCarta(cartaAJugar: Carta): void {
    if (juegoTerminado.value) {
      mensaje.value = 'El juego ha terminado.';
      return;
    }

    const cartaSuperior = descarte.value.peek();
    
    if (!cartaSuperior) {
      mensaje.value = 'Error: No hay carta en el descarte.';
      return;
    }

    if (cartaAJugar.esJugableSobre(cartaSuperior)) {
      // Quitar de la mano
      manoJugador.value = manoJugador.value.filter(c => c !== cartaAJugar);
      
      // Añadir al descarte
      descarte.value.push(cartaAJugar);
      
      mensaje.value = `Jugaste: ${cartaAJugar.simbolo}`;
      
      // Verificar victoria
      if (manoJugador.value.length === 0) {
        juegoTerminado.value = true;
        mensaje.value = '¡Felicidades! ¡Has ganado el juego!';
      }
    } else {
      mensaje.value = `Movimiento no válido. ${cartaAJugar.simbolo} no se puede jugar sobre ${cartaSuperior.simbolo}`;
    }
  }

  function verificarEstadoJuego(): void {
    const cartaSuperior = descarte.value.peek();
    if (!cartaSuperior) return;

    const tieneCartasJugables = manoJugador.value.some(carta => 
      carta.esJugableSobre(cartaSuperior)
    );

    if (!tieneCartasJugables && mazo.value.isEmpty() && descarte.value.size() <= 1) {
      juegoTerminado.value = true;
      mensaje.value = 'Juego terminado. No hay más jugadas posibles.';
    }
  }

  const cartaSuperiorDescarte = computed(() => descarte.value.peek());
  const cartasEnMazo = computed(() => mazo.value.size());
  const cartasEnDescarte = computed(() => descarte.value.size());
  const puedeJugar = computed(() => !juegoTerminado.value);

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
  };
}
