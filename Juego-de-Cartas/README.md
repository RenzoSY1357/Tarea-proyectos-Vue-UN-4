# Juego de Cartas - El Último Descarte

Simulación de un juego de cartas para un solo jugador implementado con Vue 3, TypeScript y estructura de datos Pila.

## 🎯 Objetivo del Juego

Quedarse sin cartas en la mano descartando cartas que coincidan en palo o valor con la carta superior de la pila de descarte.

## ✨ Características

- 🃏 Baraja estándar de 52 cartas
- 📚 Implementación de estructura de datos **Pila (Stack)**
- 🔄 Sistema automático de reconstitución del mazo
- 🎨 Interfaz visual interactiva
- ✅ Tests completos con Vitest
- 📖 Documentación con VuePress

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar tests
npm run test

# Generar documentación
npm run docs:dev

# Build para producción
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── core/
│   ├── Pila.ts           # Clase genérica Stack (LIFO)
│   ├── Carta.ts          # Clase Carta con lógica del juego
│   └── index.ts
├── types/
│   └── cards.ts          # Tipos y constantes (Palo, Valor)
├── composables/
│   └── useJuego.ts       # Lógica reactiva del juego
├── components/
│   └── JuegoCartas.vue   # Componente principal UI
├── __tests__/
│   ├── Pila.spec.ts      # Tests estructura Pila
│   └── useJuego.spec.ts  # Tests lógica del juego
├── App.vue
└── main.ts
```

## 🎮 Reglas del Juego

### Regla Principal

Solo puedes descartar una carta si **su palo O su valor coincide** con la carta superior del descarte.

### Inicio del Juego

1. Se baraja una baraja de 52 cartas
2. Se reparten 7 cartas al jugador
3. Se coloca 1 carta en el descarte
4. Las 44 restantes forman el mazo

### Flujo del Juego

- **Jugar una carta**: Click en una carta jugable de tu mano
- **Robar carta**: Click en el mazo cuando no puedas jugar
- **Victoria**: Cuando tu mano quede vacía

### Reconstitución del Mazo

Si el mazo se vacía:
1. Se mantiene la carta superior del descarte
2. Las demás cartas se barajan
3. Se reconstruye el mazo

## 🔧 Tecnologías

- **Vue 3.5** - Composition API
- **TypeScript 5.7** - Tipado estático
- **Vite 6.0** - Build tool
- **Vitest 2.1** - Testing framework
- **VuePress 2.0** - Documentación

## 📚 Documentación

La documentación completa está disponible ejecutando:

```bash
npm run docs:dev
```

### Contenido de la Documentación

- **Clase Pila**: Estructura de datos Stack con métodos push, pop, peek
- **Clase Carta**: Representación de cartas con método `esJugableSobre()`
- **Composable useJuego**: API reactiva para la lógica del juego
- **Componente JuegoCartas**: Interfaz de usuario completa
- **Reglas del Juego**: Guía detallada con ejemplos

## 🧪 Testing

### Ejecutar Tests

```bash
npm run test
```

### Cobertura de Tests

#### Pila.spec.ts
- ✅ Orden LIFO (Last In, First Out)
- ✅ Método peek sin modificar la pila
- ✅ Detección de pila vacía
- ✅ Cálculo correcto del tamaño
- ✅ Inmutabilidad de getElementos()
- ✅ Método clear()

#### useJuego.spec.ts
- ✅ Inicialización correcta (44 mazo, 7 mano, 1 descarte)
- ✅ Jugadas válidas
- ✅ Jugadas inválidas
- ✅ Robo de cartas
- ✅ Reconstitución del mazo
- ✅ Detección de victoria

## 🎨 Interfaz de Usuario

### Elementos Visuales

- **Mazo**: Muestra reverso de cartas y contador
- **Descarte**: Carta superior visible con palo y valor
- **Mano del Jugador**: Cartas con efecto hover
- **Indicador de Cartas Jugables**: Borde verde brillante
- **Mensajes**: Feedback en tiempo real
- **Botón Reiniciar**: Para comenzar nuevo juego

### Colores

- ♥♦ Rojos: Corazones y Diamantes
- ♠♣ Negros: Picas y Tréboles

## 🏗️ Arquitectura

### Patrón Composable

```typescript
const juego = useJuego();

// Estado reactivo
juego.manoJugador      // Ref<Carta[]>
juego.cartasEnMazo     // ComputedRef<number>

// Métodos
juego.iniciarJuego()   // void
juego.robarCarta()     // void
juego.jugarCarta(carta) // void
```

### Separación de Responsabilidades

1. **core/**: Estructuras de datos y lógica pura
2. **composables/**: Lógica reactiva de Vue
3. **components/**: Capa de presentación
4. **types/**: Definiciones de tipos TypeScript

## 🤝 Contribuir

Este proyecto es parte de un ejercicio educativo sobre estructuras de datos definidas por el usuario en JavaScript/TypeScript.

## 📝 Requisitos del Ejercicio

- [x] Clase Pila genérica implementada
- [x] Clase Carta con lógica encapsulada
- [x] Composable useJuego con lógica reactiva
- [x] Componente JuegoCartas con interfaz completa
- [x] Tests de Pila (6 tests)
- [x] Tests de useJuego (7 tests)
- [x] Documentación VuePress completa
- [x] Inicio del juego: 52 cartas barajadas, 7 en mano, 1 en descarte
- [x] Regla de jugada: coincidencia de palo o valor
- [x] Reconstitución del mazo cuando se vacía
- [x] Detección de victoria (mano vacía)

## 📄 Licencia

MIT

## 👤 Autor

Desarrollado como parte de la práctica UD4 - Estructuras definidas por el usuario en JS
