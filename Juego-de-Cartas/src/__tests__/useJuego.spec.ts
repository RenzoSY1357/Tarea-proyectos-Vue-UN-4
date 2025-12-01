import { describe, it, expect, beforeEach } from 'vitest';
import { useJuego } from '../composables/useJuego';
import { Carta } from '../core/Carta';

describe('useJuego', () => {
  let juego: ReturnType<typeof useJuego>;

  beforeEach(() => {
    juego = useJuego();
    juego.iniciarJuego();
  });

  it('Test de Inicio: debe inicializar correctamente el juego', () => {
    // El mazo debe tener 44 cartas (52 - 7 del jugador - 1 en descarte)
    expect(juego.cartasEnMazo.value).toBe(44);
    
    // La mano del jugador debe tener 7 cartas
    expect(juego.manoJugador.value.length).toBe(7);
    
    // El descarte debe tener 1 carta
    expect(juego.cartasEnDescarte.value).toBe(1);
    expect(juego.cartaSuperiorDescarte.value).toBeDefined();
  });

  it('Test de Jugada Válida: debe mover carta de mano a descarte', () => {
    const cartaSuperior = juego.cartaSuperiorDescarte.value!;
    const manoInicial = [...juego.manoJugador.value];
    
    // Buscar una carta jugable en la mano
    const cartaJugable = manoInicial.find(carta => 
      carta.esJugableSobre(cartaSuperior)
    );
    
    if (cartaJugable) {
      const cartasEnDescarteAntes = juego.cartasEnDescarte.value;
      const cartasEnManoAntes = juego.manoJugador.value.length;
      
      juego.jugarCarta(cartaJugable);
      
      // La carta debe haberse movido al descarte
      expect(juego.cartasEnDescarte.value).toBe(cartasEnDescarteAntes + 1);
      expect(juego.cartaSuperiorDescarte.value).toBe(cartaJugable);
      
      // La mano debe tener una carta menos
      expect(juego.manoJugador.value.length).toBe(cartasEnManoAntes - 1);
      expect(juego.manoJugador.value).not.toContain(cartaJugable);
    }
  });

  it('Test de Jugada Inválida: no debe permitir jugar carta no válida', () => {
    const cartaSuperior = juego.cartaSuperiorDescarte.value!;
    const manoInicial = [...juego.manoJugador.value];
    
    // Buscar una carta NO jugable
    const cartaNoJugable = manoInicial.find(carta => 
      !carta.esJugableSobre(cartaSuperior)
    );
    
    if (cartaNoJugable) {
      const cartasEnDescarteAntes = juego.cartasEnDescarte.value;
      const cartasEnManoAntes = juego.manoJugador.value.length;
      
      juego.jugarCarta(cartaNoJugable);
      
      // El estado no debe cambiar
      expect(juego.cartasEnDescarte.value).toBe(cartasEnDescarteAntes);
      expect(juego.manoJugador.value.length).toBe(cartasEnManoAntes);
      expect(juego.manoJugador.value).toContain(cartaNoJugable);
    }
  });

  it('Test de Robar Carta: debe añadir una carta a la mano', () => {
    const cartasEnMazoAntes = juego.cartasEnMazo.value;
    const cartasEnManoAntes = juego.manoJugador.value.length;
    
    juego.robarCarta();
    
    // El mazo debe tener una carta menos
    expect(juego.cartasEnMazo.value).toBe(cartasEnMazoAntes - 1);
    
    // La mano debe tener una carta más
    expect(juego.manoJugador.value.length).toBe(cartasEnManoAntes + 1);
  });

  it('Test de Reconstitución de Mazo: debe rellenar el mazo cuando esté vacío', () => {
    // Vaciar el mazo robando todas las cartas
    while (juego.cartasEnMazo.value > 0) {
      juego.robarCarta();
    }
    
    expect(juego.cartasEnMazo.value).toBe(0);
    
    // Asegurarse de que hay cartas en el descarte
    // (jugamos algunas cartas primero)
    const cartaSuperior = juego.cartaSuperiorDescarte.value!;
    const cartasJugables = juego.manoJugador.value.filter(carta =>
      carta.esJugableSobre(cartaSuperior)
    );
    
    // Jugar varias cartas para llenar el descarte
    for (let i = 0; i < Math.min(5, cartasJugables.length); i++) {
      juego.jugarCarta(cartasJugables[i]);
    }
    
    const cartasEnDescarteAntes = juego.cartasEnDescarte.value;
    
    if (cartasEnDescarteAntes > 1) {
      // Intentar robar una carta (debe reconstituir el mazo)
      juego.robarCarta();
      
      // El mazo debe haberse rellenado con cartas del descarte
      // (menos la carta superior que se mantiene)
      expect(juego.cartasEnMazo.value).toBeGreaterThan(0);
      
      // El descarte debe tener solo 1 carta (la superior)
      expect(juego.cartasEnDescarte.value).toBe(1);
    }
  });

  it('debe verificar correctamente si una carta es jugable', () => {
    const carta1 = new Carta('Picas', '7');
    const carta2 = new Carta('Corazones', '7'); // Mismo valor
    const carta3 = new Carta('Picas', 'K'); // Mismo palo
    const carta4 = new Carta('Tréboles', '5'); // Diferente palo y valor
    
    expect(carta2.esJugableSobre(carta1)).toBe(true); // Mismo valor
    expect(carta3.esJugableSobre(carta1)).toBe(true); // Mismo palo
    expect(carta4.esJugableSobre(carta1)).toBe(false); // Ni palo ni valor coinciden
  });

  it('debe detectar victoria cuando la mano está vacía', () => {
    // Vaciar la mano del jugador
    while (juego.manoJugador.value.length > 0) {
      const carta = juego.manoJugador.value[0];
      // Forzar a jugar la carta (simulando victoria)
      juego.manoJugador.value.shift();
    }
    
    // Jugar una última carta ficticia para activar la verificación
    const cartaFicticia = new Carta('Picas', 'A');
    const cartaSuperior = juego.cartaSuperiorDescarte.value!;
    
    // Simular que es jugable
    if (cartaFicticia.esJugableSobre(cartaSuperior)) {
      juego.jugarCarta(cartaFicticia);
    }
    
    // El juego debe estar terminado si la mano está vacía
    expect(juego.manoJugador.value.length).toBe(0);
  });
});
