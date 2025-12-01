# Clase Carta

La clase `Carta` representa una carta de la baraja española/francesa y encapsula la lógica para determinar si puede jugarse sobre otra carta.

## Definición

```typescript
export class Carta {
  constructor(public palo: Palo, public valor: Valor) {}

  get nombre(): string
  get simbolo(): string
  esJugableSobre(otraCarta: Carta): boolean
}
```

## Tipos

```typescript
export type Palo = 'Picas' | 'Corazones' | 'Tréboles' | 'Diamantes';
export type Valor = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';
```

## Propiedades

### `palo: Palo`

El palo de la carta. Puede ser:
- `'Picas'` ♠
- `'Corazones'` ♥
- `'Tréboles'` ♣
- `'Diamantes'` ♦

### `valor: Valor`

El valor de la carta. Puede ser:
- Números del `'2'` al `'10'`
- Figuras: `'J'` (Jota), `'Q'` (Reina), `'K'` (Rey)
- `'A'` (As)

## Getters

### `nombre: string`

Devuelve el nombre completo de la carta.

**Ejemplo:**
```typescript
const carta = new Carta('Corazones', '7');
console.log(carta.nombre); // "7 de Corazones"
```

### `simbolo: string`

Devuelve una representación compacta de la carta con el símbolo del palo.

**Ejemplo:**
```typescript
const carta = new Carta('Picas', 'K');
console.log(carta.simbolo); // "K♠"
```

## Métodos

### `esJugableSobre(otraCarta: Carta): boolean`

Determina si esta carta puede jugarse sobre otra carta según las reglas del juego.

**Regla:** Una carta es jugable si comparte el **palo** o el **valor** con la carta objetivo.

**Parámetros:**
- `otraCarta`: La carta sobre la que se quiere jugar

**Retorna:** `true` si la carta es jugable, `false` en caso contrario.

**Ejemplos:**

```typescript
const carta1 = new Carta('Picas', '7');
const carta2 = new Carta('Corazones', '7');
const carta3 = new Carta('Picas', 'K');
const carta4 = new Carta('Tréboles', '5');

// Mismo valor (7)
console.log(carta2.esJugableSobre(carta1)); // true

// Mismo palo (Picas)
console.log(carta3.esJugableSobre(carta1)); // true

// Ni palo ni valor coinciden
console.log(carta4.esJugableSobre(carta1)); // false
```

## Constantes

### SIMBOLOS_PALO

Mapeo de los palos a sus símbolos Unicode:

```typescript
export const SIMBOLOS_PALO: Record<Palo, string> = {
  'Picas': '♠',
  'Corazones': '♥',
  'Tréboles': '♣',
  'Diamantes': '♦'
};
```

### PALOS y VALORES

Arrays con todos los palos y valores posibles:

```typescript
export const PALOS: Palo[] = ['Picas', 'Corazones', 'Tréboles', 'Diamantes'];
export const VALORES: Valor[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
```

## Creación de Baraja

Para crear una baraja completa de 52 cartas:

```typescript
function crearBaraja(): Carta[] {
  const baraja: Carta[] = [];
  for (const palo of PALOS) {
    for (const valor of VALORES) {
      baraja.push(new Carta(palo, valor));
    }
  }
  return baraja;
}
```

## Ejemplos de Uso

### Verificar si una carta es jugable

```typescript
const cartaEnMesa = new Carta('Diamantes', '10');
const miCarta = new Carta('Corazones', '10');

if (miCarta.esJugableSobre(cartaEnMesa)) {
  console.log('¡Puedes jugar esta carta!');
  console.log(`Jugando ${miCarta.simbolo} sobre ${cartaEnMesa.simbolo}`);
}
```

### Filtrar cartas jugables

```typescript
const manoJugador: Carta[] = [
  new Carta('Picas', 'K'),
  new Carta('Corazones', '7'),
  new Carta('Diamantes', '5')
];

const cartaSuperior = new Carta('Corazones', '10');

const cartasJugables = manoJugador.filter(carta => 
  carta.esJugableSobre(cartaSuperior)
);

console.log(`Tienes ${cartasJugables.length} carta(s) jugable(s)`);
```

## Lógica Encapsulada

Una de las ventajas de la clase `Carta` es que **encapsula la lógica del juego**. La regla de qué carta puede jugarse sobre otra está dentro de la propia clase, lo que hace el código más mantenible y fácil de entender.

```typescript
// ✅ Buena práctica: La carta sabe si es jugable
if (carta.esJugableSobre(cartaSuperior)) {
  // jugar carta
}

// ❌ Evitar: Lógica duplicada fuera de la clase
if (carta.palo === cartaSuperior.palo || carta.valor === cartaSuperior.valor) {
  // jugar carta
}
```
