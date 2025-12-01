# Clase Pila

La clase `Pila` es una estructura de datos genérica que implementa el patrón **LIFO (Last In, First Out)** - el último elemento en entrar es el primero en salir.

## Definición

```typescript
export class Pila<T> {
  private elementos: T[] = [];

  push(elemento: T): void
  pop(): T | undefined
  peek(): T | undefined
  size(): number
  isEmpty(): boolean
  getElementos(): T[]
  clear(): void
}
```

## Métodos

### `push(elemento: T): void`

Añade un elemento a la cima de la pila.

**Parámetros:**
- `elemento`: El elemento a añadir

**Ejemplo:**
```typescript
const pila = new Pila<number>();
pila.push(1);
pila.push(2);
pila.push(3);
// Pila: [1, 2, 3] (3 está en la cima)
```

### `pop(): T | undefined`

Elimina y devuelve el elemento de la cima de la pila.

**Retorna:** El elemento eliminado o `undefined` si la pila está vacía.

**Ejemplo:**
```typescript
const elemento = pila.pop(); // Retorna 3
// Pila: [1, 2]
```

### `peek(): T | undefined`

Devuelve el elemento de la cima sin eliminarlo.

**Retorna:** El elemento de la cima o `undefined` si la pila está vacía.

**Ejemplo:**
```typescript
const cima = pila.peek(); // Retorna 2
// Pila: [1, 2] (no cambia)
```

### `size(): number`

Devuelve el número de elementos en la pila.

**Ejemplo:**
```typescript
const tamaño = pila.size(); // Retorna 2
```

### `isEmpty(): boolean`

Verifica si la pila está vacía.

**Retorna:** `true` si la pila no tiene elementos, `false` en caso contrario.

**Ejemplo:**
```typescript
const vacia = pila.isEmpty(); // Retorna false
```

### `getElementos(): T[]`

Devuelve una copia del array interno de elementos.

**Retorna:** Array con todos los elementos de la pila.

**Ejemplo:**
```typescript
const elementos = pila.getElementos(); // [1, 2]
```

::: warning Nota
Este método retorna una **copia** del array, por lo que modificarla no afecta a la pila original.
:::

### `clear(): void`

Vacía completamente la pila.

**Ejemplo:**
```typescript
pila.clear();
console.log(pila.isEmpty()); // true
```

## Uso en el Juego

En el juego de cartas, se utilizan dos pilas:

1. **Mazo (Deck)**: Pila para las cartas de robo
2. **Descarte**: Pila para las cartas descartadas

```typescript
const mazo = new Pila<Carta>();
const descarte = new Pila<Carta>();

// Añadir cartas al mazo
baraja.forEach(carta => mazo.push(carta));

// Robar una carta
const cartaRobada = mazo.pop();

// Ver la carta superior del descarte sin eliminarla
const cartaSuperior = descarte.peek();
```

## Características LIFO

La característica fundamental de una pila es que sigue el principio LIFO:

```typescript
const pila = new Pila<string>();

pila.push('primero');
pila.push('segundo');
pila.push('tercero');

console.log(pila.pop()); // 'tercero' (último en entrar)
console.log(pila.pop()); // 'segundo'
console.log(pila.pop()); // 'primero' (primero en entrar)
```

## Testing

La clase `Pila` cuenta con una suite completa de tests en `Pila.spec.ts`:

- ✅ Verificación del orden LIFO
- ✅ Funcionamiento de `peek` sin modificar la pila
- ✅ Detección correcta de pila vacía
- ✅ Cálculo correcto del tamaño
- ✅ Inmutabilidad de `getElementos()`
- ✅ Funcionamiento de `clear()`
