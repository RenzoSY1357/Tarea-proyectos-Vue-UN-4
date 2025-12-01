# Reglas del Juego

## Objetivo

**Quedarse sin cartas en la mano** antes de que se agoten todas las posibilidades de jugada.

## Configuración Inicial

Al iniciar el juego:

1. Se crea una baraja estándar de **52 cartas** (4 palos × 13 valores)
2. La baraja se **baraja aleatoriamente**
3. Se reparten **7 cartas** al jugador
4. Se coloca **1 carta** en la pila de descarte
5. Las **44 cartas restantes** forman el mazo de robo

## Regla Principal de Jugada

### ¿Cuándo puedo jugar una carta?

Puedes jugar una carta de tu mano **solo si** cumple al menos una de estas condiciones:

1. **Coincide en PALO** con la carta superior del descarte
2. **Coincide en VALOR** con la carta superior del descarte

### Ejemplos

#### Ejemplo 1: Coincidencia de Valor

**Carta en el descarte:** 7 de Corazones (7♥)

**Tu mano:**
- K de Picas (K♠) ❌ No jugable
- 7 de Tréboles (7♣) ✅ **Jugable** (mismo valor: 7)
- 5 de Diamantes (5♦) ❌ No jugable

**Decisión:** Jugar el 7♣

**Resultado:**
- Nueva carta en descarte: 7♣
- Tu mano: K♠, 5♦

#### Ejemplo 2: Coincidencia de Palo

**Carta en el descarte:** J de Picas (J♠)

**Tu mano:**
- 4 de Picas (4♠) ✅ **Jugable** (mismo palo: Picas)
- 9 de Tréboles (9♣) ❌ No jugable
- 2 de Corazones (2♥) ❌ No jugable

**Decisión:** Jugar el 4♠

**Resultado:**
- Nueva carta en descarte: 4♠
- Tu mano: 9♣, 2♥

#### Ejemplo 3: Múltiples Opciones

**Carta en el descarte:** 10 de Diamantes (10♦)

**Tu mano:**
- Q de Diamantes (Q♦) ✅ Jugable (mismo palo)
- 10 de Corazones (10♥) ✅ Jugable (mismo valor)
- 3 de Picas (3♠) ❌ No jugable

**Decisión:** El jugador puede elegir cualquiera de las dos cartas jugables.

**Estrategia:** 
- Si juegas Q♦ → mantienes el palo Diamantes
- Si juegas 10♥ → cambias a palo Corazones

#### Ejemplo 4: Sin Jugada Válida

**Carta en el descarte:** 8 de Tréboles (8♣)

**Tu mano:**
- K de Picas (K♠) ❌ No jugable
- 2 de Corazones (2♥) ❌ No jugable
- 5 de Diamantes (5♦) ❌ No jugable

**Acción obligatoria:** Debes **robar una carta** del mazo.

**Resultado después de robar 8♦:**
- Tu mano: K♠, 2♥, 5♦, 8♦
- Ahora podrías jugar el 8♦ en tu próximo turno

## Flujo del Turno

### En tu turno puedes:

1. **Opción A: Jugar una carta** (si tienes alguna jugable)
   - Click en una carta de tu mano que sea jugable
   - La carta se mueve al descarte
   - Continúa tu turno (puedes jugar otra si tienes)

2. **Opción B: Robar una carta** (si no tienes jugadas o decides no jugar)
   - Click en el mazo
   - Recibes 1 carta en tu mano
   - Puedes intentar jugarla de inmediato si es jugable

## Reconstitución del Mazo

### ¿Qué pasa cuando el mazo se vacía?

Si intentas robar una carta y el mazo está vacío:

1. La **carta superior del descarte se mantiene** en su lugar
2. Todas las **demás cartas del descarte** se retiran
3. Estas cartas se **barajan aleatoriamente**
4. Se colocan de nuevo en el **mazo de robo**
5. El descarte queda con **solo 1 carta** (la que estaba en la cima)

### Ejemplo de Reconstitución

**Antes:**
```
Mazo: []  (vacío)
Descarte: [2♠, 5♥, K♣, 7♦]  (7♦ en la cima)
```

**Jugador intenta robar carta...**

**Después:**
```
Mazo: [K♣, 2♠, 5♥]  (barajadas aleatoriamente)
Descarte: [7♦]  (solo la carta superior)
```

## Condiciones de Victoria y Derrota

### 🎉 Victoria

Ganas el juego cuando **tu mano queda vacía** (has jugado todas tus cartas).

**Mensaje:** "¡Felicidades! ¡Has ganado el juego!"

### 😞 Fin del Juego

El juego termina sin victoria si:

1. No tienes cartas jugables en tu mano
2. **Y** el mazo está completamente vacío
3. **Y** el descarte solo tiene 1 carta (no se puede reconstituir)

**Mensaje:** "Juego terminado. No hay más jugadas posibles."

## Estrategias

### Consejos para Ganar

1. **Observa los palos**: Intenta mantener variedad de palos en tu mano
2. **Gestiona los valores**: Las figuras (J, Q, K, A) son más difíciles de combinar
3. **Piensa antes de robar**: A veces es mejor jugar múltiples cartas antes de robar
4. **Cambia de palo estratégicamente**: Si tienes muchas cartas de un palo, considera cambiarlo

### Jugadas Inteligentes

#### Situación 1: Tienes múltiples cartas jugables

```
Descarte: 8♦
Tu mano: 8♠, 3♦, Q♥

Opción A: Jugar 8♠ (cambiar a Picas)
Opción B: Jugar 3♦ (mantener Diamantes)
```

**Análisis:** 
- Si juegas 3♦, tu Q♥ sigue sin ser jugable
- Si juegas 8♠, cambias a un palo del que no tienes más cartas
- **Mejor jugada:** 3♦ (puede que robes más Diamantes)

#### Situación 2: Fin de juego cerca

```
Descarte: J♣
Tu mano: 2♣ (última carta)

¡Puedes jugar y ganar!
```

## Reglas Adicionales

### 1. No hay turnos especiales
- Todas las cartas tienen el mismo comportamiento
- No hay cartas "comodín" o con efectos especiales

### 2. No hay límite de cartas en mano
- Puedes acumular tantas cartas como robes

### 3. Puedes jugar múltiples cartas
- Si después de jugar una carta, tienes otra jugable, puedes jugarla
- No hay límite de cartas por turno

### 4. El orden del descarte importa
- Solo la carta **superior** del descarte determina qué puedes jugar
- Las cartas enterradas en el descarte no afectan

## Interfaz Visual

### Indicadores en Pantalla

1. **Cartas en el mazo**: Número visible bajo el mazo
2. **Cartas en el descarte**: Contador bajo la pila
3. **Tu mano**: Muestra el total de cartas
4. **Cartas jugables**: Se destacan con borde verde brillante
5. **Mensaje informativo**: Feedback constante de tus acciones

### Interacciones

- **Click en carta de tu mano**: Intenta jugarla
- **Click en el mazo**: Roba una carta
- **Hover sobre carta**: Efecto visual para cartas jugables
- **Botón Nuevo Juego**: Reinicia completamente

## Preguntas Frecuentes

**P: ¿Puedo jugar una carta que coincide en palo Y valor?**  
R: Sí, aunque solo necesita coincidir en uno de los dos.

**P: ¿Qué pasa si el mazo se vacía dos veces?**  
R: Se sigue reconstituyendo mientras haya cartas en el descarte (más de 1).

**P: ¿Puedo elegir no jugar una carta aunque sea jugable?**  
R: Sí, puedes robar del mazo en su lugar.

**P: ¿Las cartas se barajan igual al inicio y al reconstituir?**  
R: Sí, ambos usan el mismo algoritmo de barajado aleatorio (Fisher-Yates).

**P: ¿Hay límite de tiempo?**  
R: No, puedes tomarte el tiempo que necesites.

## Variantes Posibles

Aunque no están implementadas, estas son variantes populares:

1. **Modo Difícil**: Empiezas con 10 cartas en lugar de 7
2. **Límite de Turnos**: Máximo de X turnos para ganar
3. **Cartas Especiales**: Algunas cartas tienen efectos (saltar turno, invertir, etc.)
4. **Multijugador**: Varios jugadores compiten para vaciar su mano primero
