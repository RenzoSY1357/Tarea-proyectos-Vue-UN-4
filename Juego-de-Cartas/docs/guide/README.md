# Introducción

## Sobre el Proyecto

Este proyecto implementa un juego de cartas para un solo jugador utilizando Vue 3 y TypeScript. El núcleo del sistema se basa en la estructura de datos **Pila (Stack)**, que gestiona tanto el mazo de robo como la pila de descarte.

## Objetivo del Juego

El objetivo es simple pero desafiante: **quedarse sin cartas en la mano**.

Para lograrlo, el jugador debe:

1. Robar cartas del mazo cuando sea necesario
2. Descartar cartas de su mano siguiendo las reglas del juego
3. Gestionar estratégicamente qué cartas jugar y cuándo

## Regla Principal

**Solo se puede descartar una carta si su palo o su valor coincide con la carta superior de la pila de descarte.**

Por ejemplo:
- Si la carta superior es **7♥**, puedes jugar:
  - Cualquier **7** (7♠, 7♣, 7♦)
  - Cualquier **Corazones** (2♥, 10♥, K♥, etc.)

## Arquitectura

El proyecto sigue las mejores prácticas de Vue 3:

- **Separación de responsabilidades**: La lógica del juego está separada de la presentación
- **Composables**: Uso de `useJuego()` para encapsular la lógica reactiva
- **Tipado fuerte**: TypeScript garantiza la seguridad de tipos
- **Testing**: Suite completa de tests con Vitest

## Próximos Pasos

Explora las siguientes secciones para entender en profundidad cada componente:

- [Clase Pila](./pila.md) - La estructura de datos fundamental
- [Clase Carta](./carta.md) - Representación de las cartas
- [Composable useJuego](./use-juego.md) - Lógica reactiva del juego
- [Componente JuegoCartas](./juego-cartas.md) - Interfaz de usuario
- [Reglas del Juego](./reglas.md) - Reglas detalladas y ejemplos
