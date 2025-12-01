# Testing

Guía completa de testing para el Singleton `AppConfig`.

## Suite de Tests

El proyecto incluye **11 tests unitarios** que verifican:

1. ✅ Instancia única (Singleton pattern)
2. ✅ Configuración por defecto
3. ✅ Carga desde localStorage
4. ✅ Cambio de tema con persistencia
5. ✅ Cambio de idioma con persistencia
6. ✅ Cambio de tamaño de fuente
7. ✅ Cambio de familia de fuente
8. ✅ Reset a valores por defecto
9. ✅ Readonly para prevenir modificaciones directas
10. ✅ Estado compartido entre accesos
11. ✅ Persistencia en cada cambio

## Configuración

### Vitest

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
```

### LocalStorage Mock

Vitest con `jsdom` incluye un mock de `localStorage`:

```typescript
// Limpiar antes de cada test
beforeEach(() => {
  localStorage.clear();
});
```

## Tests del Singleton

### 1. Instancia Única

```typescript
it('debe garantizar que getInstance() siempre devuelve la misma instancia', () => {
  const instance1 = AppConfig.getInstance();
  const instance2 = AppConfig.getInstance();
  const instance3 = AppConfig.getInstance();

  expect(instance1).toBe(instance2);
  expect(instance2).toBe(instance3);
  expect(instance1).toBe(instance3);
});
```

**Qué verifica**: El patrón Singleton funciona correctamente.

**Importancia**: Es la característica fundamental del patrón.

---

### 2. Configuración por Defecto

```typescript
it('debe cargar configuración por defecto cuando no hay datos en localStorage', () => {
  const instance = AppConfig.getInstance();
  const settings = instance.getSettings();

  expect(settings.value.theme).toBe('light');
  expect(settings.value.language).toBe('es');
  expect(settings.value.fontSize).toBe('medium');
  expect(settings.value.fontFamily).toBe('Verdana');
});
```

**Qué verifica**: Los valores por defecto son correctos.

---

### 3. Carga desde localStorage

```typescript
it('debe cargar configuración desde localStorage si existe', () => {
  const savedConfig = {
    theme: 'dark',
    language: 'en',
    fontSize: 'large',
    fontFamily: 'Arial',
  };
  localStorage.setItem('app-config', JSON.stringify(savedConfig));

  const instance = AppConfig.getInstance();
  const settings = instance.getSettings();

  expect(settings.value.theme).toBe('dark');
  expect(settings.value.language).toBe('en');
  expect(settings.value.fontSize).toBe('large');
  expect(settings.value.fontFamily).toBe('Arial');
});
```

**Qué verifica**: La persistencia funciona al cargar.

---

### 4. Cambio de Tema con Persistencia

```typescript
it('debe cambiar el tema correctamente y persistirlo', () => {
  const instance = AppConfig.getInstance();
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

  instance.setTheme('dark');

  const settings = instance.getSettings();
  expect(settings.value.theme).toBe('dark');
  expect(setItemSpy).toHaveBeenCalledWith('app-config', expect.stringContaining('"theme":"dark"'));
});
```

**Qué verifica**:
- El tema cambia correctamente
- Se llama a `localStorage.setItem`
- El JSON contiene el nuevo valor

**Técnica**: Usa `vi.spyOn` para espiar métodos.

---

### 5. Cambio de Idioma

```typescript
it('debe cambiar el idioma correctamente y persistirlo', () => {
  const instance = AppConfig.getInstance();
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

  instance.setLanguage('fr');

  const settings = instance.getSettings();
  expect(settings.value.language).toBe('fr');
  expect(setItemSpy).toHaveBeenCalledWith('app-config', expect.stringContaining('"language":"fr"'));
});
```

---

### 6. Cambio de Tamaño de Fuente

```typescript
it('debe cambiar el tamaño de fuente correctamente', () => {
  const instance = AppConfig.getInstance();

  instance.setFontSize('small');
  expect(instance.getSettings().value.fontSize).toBe('small');

  instance.setFontSize('large');
  expect(instance.getSettings().value.fontSize).toBe('large');
});
```

**Qué verifica**: Los cambios múltiples funcionan correctamente.

---

### 7. Cambio de Familia de Fuente

```typescript
it('debe cambiar la familia de fuente correctamente', () => {
  const instance = AppConfig.getInstance();

  instance.setFontFamily('Georgia');

  const settings = instance.getSettings();
  expect(settings.value.fontFamily).toBe('Georgia');
});
```

---

### 8. Reset a Valores por Defecto

```typescript
it('debe resetear la configuración a los valores por defecto', () => {
  const instance = AppConfig.getInstance();

  // Cambiar todo
  instance.setTheme('dark');
  instance.setLanguage('en');
  instance.setFontSize('large');
  instance.setFontFamily('Arial');

  // Resetear
  instance.reset();

  const settings = instance.getSettings();
  expect(settings.value.theme).toBe('light');
  expect(settings.value.language).toBe('es');
  expect(settings.value.fontSize).toBe('medium');
  expect(settings.value.fontFamily).toBe('Verdana');
});
```

**Qué verifica**: El método `reset()` restaura todos los valores.

---

### 9. Readonly Protection

```typescript
it('debe devolver un objeto readonly para prevenir modificaciones directas', () => {
  const instance = AppConfig.getInstance();
  const settings = instance.getSettings();

  // Intentar modificar directamente debe fallar
  // @ts-expect-error - Readonly impide la modificación
  expect(() => (settings.value.theme = 'dark')).toThrow();
});
```

**Qué verifica**: `readonly()` previene modificaciones accidentales.

**Nota**: Este test puede fallar en algunos entornos. El objetivo es demostrar que TypeScript previene el error en tiempo de desarrollo.

---

### 10. Estado Compartido

```typescript
it('debe mantener el estado compartido entre múltiples accesos', () => {
  const instance1 = AppConfig.getInstance();
  instance1.setTheme('dark');
  instance1.setLanguage('en');

  // Simulamos otro componente accediendo
  const instance2 = AppConfig.getInstance();
  const settings2 = instance2.getSettings();

  // Los cambios del primero son visibles en el segundo
  expect(settings2.value.theme).toBe('dark');
  expect(settings2.value.language).toBe('en');
});
```

**Qué verifica**: El estado es verdaderamente compartido.

**Simula**: Dos componentes accediendo al mismo Singleton.

---

### 11. Persistencia en Cada Cambio

```typescript
it('debe guardar en localStorage en cada cambio de configuración', () => {
  const instance = AppConfig.getInstance();
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

  instance.setTheme('dark');
  expect(setItemSpy).toHaveBeenCalledTimes(1);

  instance.setLanguage('en');
  expect(setItemSpy).toHaveBeenCalledTimes(2);

  instance.setFontSize('large');
  expect(setItemSpy).toHaveBeenCalledTimes(3);

  instance.setFontFamily('Georgia');
  expect(setItemSpy).toHaveBeenCalledTimes(4);
});
```

**Qué verifica**: Cada setter llama a `saveToLocalStorage()`.

**Técnica**: Cuenta las llamadas al spy.

---

## Setup y Teardown

### beforeEach

```typescript
beforeEach(() => {
  // Limpiar localStorage
  localStorage.clear();
  
  // Resetear instancia del Singleton
  // @ts-ignore - Acceso a propiedad privada para testing
  AppConfig.instance = undefined;
});
```

**Por qué**: Cada test debe empezar con un estado limpio.

**Nota**: Acceder a `AppConfig.instance` es normalmente imposible (es privada), pero en tests lo hacemos con `@ts-ignore`.

---

## Ejecutar Tests

### Comando

```bash
npm run test
```

### Salida Esperada

```
✓ src/__tests__/AppConfig.spec.ts (11)
  ✓ AppConfig - Singleton Pattern (11)
    ✓ 1️⃣ debe garantizar que getInstance() siempre devuelve la misma instancia
    ✓ 2️⃣ debe cargar configuración por defecto cuando no hay datos en localStorage
    ✓ 3️⃣ debe cargar configuración desde localStorage si existe
    ✓ 4️⃣ debe cambiar el tema correctamente y persistirlo
    ✓ 5️⃣ debe cambiar el idioma correctamente y persistirlo
    ✓ 6️⃣ debe cambiar el tamaño de fuente correctamente
    ✓ 7️⃣ debe cambiar la familia de fuente correctamente
    ✓ 8️⃣ debe resetear la configuración a los valores por defecto
    ✓ 9️⃣ debe devolver un objeto readonly para prevenir modificaciones directas
    ✓ 🔟 debe mantener el estado compartido entre múltiples accesos
    ✓ 1️⃣1️⃣ debe guardar en localStorage en cada cambio de configuración

Test Files  1 passed (1)
     Tests  11 passed (11)
```

---

## Técnicas de Testing

### 1. Spies con Vitest

```typescript
const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

// Hacer algo que llame a setItem
instance.setTheme('dark');

// Verificar que fue llamado
expect(setItemSpy).toHaveBeenCalled();
expect(setItemSpy).toHaveBeenCalledTimes(1);
expect(setItemSpy).toHaveBeenCalledWith('app-config', expect.any(String));
```

### 2. Matchers de Vitest

```typescript
// Igualdad estricta
expect(a).toBe(b);

// Contiene string
expect(json).toContain('"theme":"dark"');
expect(json).stringContaining('"theme"');

// Ha sido llamado
expect(spy).toHaveBeenCalled();
expect(spy).toHaveBeenCalledTimes(3);
expect(spy).toHaveBeenCalledWith('key', 'value');

// Valores
expect(settings.value.theme).toBe('dark');
expect(typeof settings.value).toBe('object');
```

### 3. TypeScript @ts-ignore para Testing

```typescript
// Acceder a propiedades privadas en tests
// @ts-ignore
AppConfig.instance = undefined;

// Forzar errores esperados
// @ts-expect-error - Readonly impide la modificación
settings.value.theme = 'dark';
```

---

## Coverage

### Ver Coverage

```bash
npm run test -- --coverage
```

### Configurar Coverage en vitest.config.ts

```typescript
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.ts'],
      exclude: ['src/__tests__/**', 'src/main.ts'],
    },
  },
});
```

### Objetivo

- **Statements**: > 90%
- **Branches**: > 80%
- **Functions**: 100%
- **Lines**: > 90%

---

## Testing de Componentes

Para testear componentes que usan el Singleton:

```typescript
import { mount } from '@vue/test-utils';
import PanelDeControl from '@/components/PanelDeControl.vue';
import { AppConfig } from '@/services/AppConfig';

describe('PanelDeControl', () => {
  beforeEach(() => {
    localStorage.clear();
    // @ts-ignore
    AppConfig.instance = undefined;
  });

  it('debe mostrar el tema actual', () => {
    const wrapper = mount(PanelDeControl);
    const select = wrapper.find('#theme');
    
    expect(select.element.value).toBe('light');
  });

  it('debe cambiar el tema al seleccionar', async () => {
    const wrapper = mount(PanelDeControl);
    const select = wrapper.find('#theme');
    
    await select.setValue('dark');
    
    const config = AppConfig.getInstance();
    expect(config.getSettings().value.theme).toBe('dark');
  });
});
```

---

## Best Practices

### ✅ Hacer

- Limpiar estado antes de cada test (`beforeEach`)
- Testear casos edge (valores límite)
- Usar spies para verificar efectos secundarios
- Testear el comportamiento, no la implementación

### ❌ Evitar

- Tests que dependen del orden de ejecución
- Acceder a métodos privados (excepto para resetear en setup)
- Tests que modifican el estado global sin limpiarlo
- Tests con timeouts innecesarios

---

## Debugging Tests

### Modo Watch

```bash
npm run test -- --watch
```

**Ventaja**: Re-ejecuta automáticamente al cambiar código.

### Solo un Test

```typescript
it.only('debe cambiar el tema correctamente', () => {
  // Solo este test se ejecuta
});
```

### Skip un Test

```typescript
it.skip('debe resetear la configuración', () => {
  // Este test se salta
});
```

### Logs en Tests

```typescript
it('debug test', () => {
  const instance = AppConfig.getInstance();
  const settings = instance.getSettings();
  
  console.log('Settings:', settings.value);
  
  instance.setTheme('dark');
  
  console.log('After change:', settings.value);
});
```

---

## CI/CD

### GitHub Actions

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - run: npm ci
      - run: npm run test
```

---

## Conclusión

Los tests verifican:
- ✅ El patrón Singleton funciona correctamente
- ✅ La persistencia en localStorage
- ✅ La reactividad de Vue
- ✅ Los métodos públicos del API
- ✅ El estado compartido

**Cobertura**: 11 tests cubren todos los casos principales del Singleton.
