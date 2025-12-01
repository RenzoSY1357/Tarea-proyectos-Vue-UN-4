import { describe, it, expect } from 'vitest';
import { Pila } from '../core/Pila';

describe('Pila', () => {
  it('debe seguir el orden LIFO (Last In, First Out)', () => {
    const pila = new Pila<number>();
    
    pila.push(1);
    pila.push(2);
    pila.push(3);
    
    expect(pila.pop()).toBe(3);
    expect(pila.pop()).toBe(2);
    expect(pila.pop()).toBe(1);
  });

  it('peek debe devolver el elemento superior sin eliminarlo', () => {
    const pila = new Pila<string>();
    
    pila.push('primero');
    pila.push('segundo');
    pila.push('tercero');
    
    expect(pila.peek()).toBe('tercero');
    expect(pila.size()).toBe(3);
    expect(pila.peek()).toBe('tercero');
  });

  it('isEmpty debe retornar true cuando la pila está vacía', () => {
    const pila = new Pila<number>();
    
    expect(pila.isEmpty()).toBe(true);
    
    pila.push(1);
    expect(pila.isEmpty()).toBe(false);
    
    pila.pop();
    expect(pila.isEmpty()).toBe(true);
  });

  it('size debe retornar el número correcto de elementos', () => {
    const pila = new Pila<number>();
    
    expect(pila.size()).toBe(0);
    
    pila.push(1);
    expect(pila.size()).toBe(1);
    
    pila.push(2);
    pila.push(3);
    expect(pila.size()).toBe(3);
    
    pila.pop();
    expect(pila.size()).toBe(2);
  });

  it('pop debe retornar undefined cuando la pila está vacía', () => {
    const pila = new Pila<number>();
    
    expect(pila.pop()).toBeUndefined();
  });

  it('getElementos debe retornar una copia de los elementos', () => {
    const pila = new Pila<number>();
    
    pila.push(1);
    pila.push(2);
    pila.push(3);
    
    const elementos = pila.getElementos();
    
    expect(elementos).toEqual([1, 2, 3]);
    
    // Modificar la copia no debe afectar la pila original
    elementos.push(4);
    expect(pila.size()).toBe(3);
  });

  it('clear debe vaciar la pila', () => {
    const pila = new Pila<number>();
    
    pila.push(1);
    pila.push(2);
    pila.push(3);
    
    expect(pila.size()).toBe(3);
    
    pila.clear();
    
    expect(pila.size()).toBe(0);
    expect(pila.isEmpty()).toBe(true);
  });
});
