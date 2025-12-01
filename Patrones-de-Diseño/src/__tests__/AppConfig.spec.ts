import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AppConfig } from '../services/AppConfig';

describe('AppConfig - Singleton Pattern', () => {
  beforeEach(() => {
    // Limpia localStorage antes de cada test
    localStorage.clear();
    // Limpia la instancia del singleton para cada test
    // @ts-ignore - Accedemos a la propiedad privada para testing
    AppConfig.instance = undefined;
  });

  it('1️⃣ debe garantizar que getInstance() siempre devuelve la misma instancia', () => {
    const instance1 = AppConfig.getInstance();
    const instance2 = AppConfig.getInstance();
    const instance3 = AppConfig.getInstance();

    // Las tres "obtenciones" deben apuntar al mismo objeto
    expect(instance1).toBe(instance2);
    expect(instance2).toBe(instance3);
    expect(instance1).toBe(instance3);
  });

  it('2️⃣ debe cargar configuración por defecto cuando no hay datos en localStorage', () => {
    const instance = AppConfig.getInstance();
    const settings = instance.getSettings();

    expect(settings.value.theme).toBe('light');
    expect(settings.value.language).toBe('es');
    expect(settings.value.fontSize).toBe('medium');
    expect(settings.value.fontFamily).toBe('Verdana');
  });

  it('3️⃣ debe cargar configuración desde localStorage si existe', () => {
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

  it('4️⃣ debe cambiar el tema correctamente y persistirlo', () => {
    const instance = AppConfig.getInstance();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

    instance.setTheme('dark');

    const settings = instance.getSettings();
    expect(settings.value.theme).toBe('dark');
    expect(setItemSpy).toHaveBeenCalledWith('app-config', expect.stringContaining('"theme":"dark"'));
  });

  it('5️⃣ debe cambiar el idioma correctamente y persistirlo', () => {
    const instance = AppConfig.getInstance();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

    instance.setLanguage('fr');

    const settings = instance.getSettings();
    expect(settings.value.language).toBe('fr');
    expect(setItemSpy).toHaveBeenCalledWith('app-config', expect.stringContaining('"language":"fr"'));
  });

  it('6️⃣ debe cambiar el tamaño de fuente correctamente', () => {
    const instance = AppConfig.getInstance();

    instance.setFontSize('small');

    const settings = instance.getSettings();
    expect(settings.value.fontSize).toBe('small');

    instance.setFontSize('large');
    expect(settings.value.fontSize).toBe('large');
  });

  it('7️⃣ debe cambiar la familia de fuente correctamente', () => {
    const instance = AppConfig.getInstance();

    instance.setFontFamily('Georgia');

    const settings = instance.getSettings();
    expect(settings.value.fontFamily).toBe('Georgia');
  });

  it('8️⃣ debe resetear la configuración a los valores por defecto', () => {
    const instance = AppConfig.getInstance();

    // Cambia todo
    instance.setTheme('dark');
    instance.setLanguage('en');
    instance.setFontSize('large');
    instance.setFontFamily('Arial');

    // Ahora resetea
    instance.reset();

    const settings = instance.getSettings();
    expect(settings.value.theme).toBe('light');
    expect(settings.value.language).toBe('es');
    expect(settings.value.fontSize).toBe('medium');
    expect(settings.value.fontFamily).toBe('Verdana');
  });

  it('9️⃣ debe devolver un objeto readonly para prevenir modificaciones directas', () => {
    const instance = AppConfig.getInstance();
    const settings = instance.getSettings();

    // Intentar modificar directamente no debe funcionar (readonly)
    // @ts-expect-error - Readonly impide la modificación
    expect(() => (settings.value.theme = 'dark')).toThrow();
  });

  it('🔟 debe mantener el estado compartido entre múltiples accesos', () => {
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

  it('1️⃣1️⃣ debe guardar en localStorage en cada cambio de configuración', () => {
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
});
