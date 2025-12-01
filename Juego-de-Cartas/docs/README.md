# Juego de Cartas - El Último Descarte

Bienvenido a la documentación del Juego de Cartas, una simulación de un juego para un solo jugador implementado con Vue 3, TypeScript y el patrón Composition API.

## Descripción

El objetivo del juego es quedarse sin cartas en la mano. El jugador debe robar cartas de un mazo y descartar cartas de su mano sobre una pila de descarte, siguiendo una regla simple: **solo se puede descartar una carta si su palo o su valor coincide con el de la carta superior de la pila de descarte**.

## Características

- ✨ Interfaz visual interactiva
- 🃏 Baraja estándar de 52 cartas
- 🔄 Sistema de reconstitución automática del mazo
- 🎯 Detección automática de victoria y fin del juego
- 📊 Estructura de datos Pila (Stack) implementada desde cero

## Tecnologías

- **Vue 3** - Framework JavaScript progresivo
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **Vitest** - Framework de testing
- **Composition API** - Patrón de composición de Vue 3

## Inicio Rápido

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar tests
npm run test

# Construir para producción
npm run build
```

## Estructura del Proyecto

```
src/
├── core/
│   ├── Pila.ts          # Clase genérica Pila (Stack)
│   ├── Carta.ts         # Clase Carta con lógica del juego
│   └── index.ts         # Exports
├── types/
│   └── cards.ts         # Types y constantes
├── composables/
│   └── useJuego.ts      # Lógica reactiva del juego
├── components/
│   └── JuegoCartas.vue  # Componente principal
└── __tests__/
    ├── Pila.spec.ts     # Tests de la estructura Pila
    └── useJuego.spec.ts # Tests de la lógica del juego
```

## Navegación

Explora la documentación:

- [Guía de inicio](/guide/)
- [Clase Pila](/guide/pila.md)
- [Clase Carta](/guide/carta.md)
- [Composable useJuego](/guide/use-juego.md)
- [Componente JuegoCartas](/guide/juego-cartas.md)
- [Reglas del Juego](/guide/reglas.md)
