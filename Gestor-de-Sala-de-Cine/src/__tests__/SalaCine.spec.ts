import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import SalaCine from '../components/SalaCine.vue';
import { EstadoButaca } from '../types/cinema';

describe('SalaCine.vue', () => {
  let wrapper: ReturnType<typeof mount>;

  beforeEach(() => {
    wrapper = mount(SalaCine, {
      props: {
        filas: 5,
        columnas: 6,
        precioPorButaca: 10
      }
    });
  });

  // Test 1: Inicialización
  it('debe crear la sala con las dimensiones correctas', () => {
    const butacas = wrapper.findAll('.butaca');
    expect(butacas.length).toBe(5 * 6); // 30 butacas
  });

  it('debe inicializar butacas en estado DISPONIBLE por defecto', () => {
    const vm = wrapper.vm as any;
    const sala = vm.sala;
    
    let disponibles = 0;
    for (const fila of sala) {
      for (const butaca of fila) {
        if (butaca.estado === EstadoButaca.DISPONIBLE) {
          disponibles++;
        }
      }
    }
    
    expect(disponibles).toBeGreaterThan(0);
  });

  // Test 2: Selección de butaca
  it('debe cambiar el estado de DISPONIBLE a SELECCIONADO al hacer click', async () => {
    const vm = wrapper.vm as any;
    const butacaDisponible = vm.sala[0][0];
    
    expect(butacaDisponible.estado).toBe(EstadoButaca.DISPONIBLE);
    
    vm.seleccionarButaca(butacaDisponible);
    await wrapper.vm.$nextTick();
    
    expect(butacaDisponible.estado).toBe(EstadoButaca.SELECCIONADO);
  });

  // Test 3: Deselección de butaca
  it('debe cambiar el estado de SELECCIONADO a DISPONIBLE al hacer click de nuevo', async () => {
    const vm = wrapper.vm as any;
    const butaca = vm.sala[0][0];
    
    // Seleccionar
    vm.seleccionarButaca(butaca);
    expect(butaca.estado).toBe(EstadoButaca.SELECCIONADO);
    
    // Deseleccionar
    vm.seleccionarButaca(butaca);
    await wrapper.vm.$nextTick();
    
    expect(butaca.estado).toBe(EstadoButaca.DISPONIBLE);
  });

  // Test 4: Impedir selección de butacas ocupadas
  it('no debe permitir seleccionar butacas OCUPADAS', async () => {
    const vm = wrapper.vm as any;
    const butacaOcupada = vm.sala[0][0];
    butacaOcupada.estado = EstadoButaca.OCUPADO;
    
    vm.seleccionarButaca(butacaOcupada);
    await wrapper.vm.$nextTick();
    
    expect(butacaOcupada.estado).toBe(EstadoButaca.OCUPADO);
  });

  it('no debe permitir seleccionar butacas DAÑADAS', async () => {
    const vm = wrapper.vm as any;
    const butacaDañada = vm.sala[0][1];
    butacaDañada.estado = EstadoButaca.DAÑADO;
    
    vm.seleccionarButaca(butacaDañada);
    await wrapper.vm.$nextTick();
    
    expect(butacaDañada.estado).toBe(EstadoButaca.DAÑADO);
  });

  // Test 5: Confirmación de reserva
  it('debe cambiar butacas SELECCIONADAS a OCUPADAS al confirmar', async () => {
    const vm = wrapper.vm as any;
    
    // Seleccionar varias butacas
    vm.sala[0][0].estado = EstadoButaca.SELECCIONADO;
    vm.sala[0][1].estado = EstadoButaca.SELECCIONADO;
    vm.sala[1][0].estado = EstadoButaca.SELECCIONADO;
    
    // Mock de window.confirm
    global.confirm = () => true;
    
    vm.confirmarReserva();
    await wrapper.vm.$nextTick();
    
    expect(vm.sala[0][0].estado).toBe(EstadoButaca.OCUPADO);
    expect(vm.sala[0][1].estado).toBe(EstadoButaca.OCUPADO);
    expect(vm.sala[1][0].estado).toBe(EstadoButaca.OCUPADO);
  });

  it('debe mantener butacas DISPONIBLES y OCUPADAS sin cambios al confirmar', async () => {
    const vm = wrapper.vm as any;
    
    vm.sala[0][0].estado = EstadoButaca.DISPONIBLE;
    vm.sala[0][1].estado = EstadoButaca.OCUPADO;
    vm.sala[0][2].estado = EstadoButaca.SELECCIONADO;
    
    global.confirm = () => true;
    
    vm.confirmarReserva();
    await wrapper.vm.$nextTick();
    
    expect(vm.sala[0][0].estado).toBe(EstadoButaca.DISPONIBLE);
    expect(vm.sala[0][1].estado).toBe(EstadoButaca.OCUPADO);
    expect(vm.sala[0][2].estado).toBe(EstadoButaca.OCUPADO);
  });

  // Test 6: Cálculo del total
  it('debe calcular correctamente el total a pagar', async () => {
    const vm = wrapper.vm as any;
    
    // Seleccionar 3 butacas
    vm.sala[0][0].estado = EstadoButaca.SELECCIONADO;
    vm.sala[0][1].estado = EstadoButaca.SELECCIONADO;
    vm.sala[1][0].estado = EstadoButaca.SELECCIONADO;
    
    await wrapper.vm.$nextTick();
    
    expect(vm.totalAPagar).toBe(30); // 3 butacas × €10
  });

  it('debe actualizar el total al seleccionar y deseleccionar butacas', async () => {
    const vm = wrapper.vm as any;
    
    expect(vm.totalAPagar).toBe(0);
    
    // Seleccionar 2 butacas
    vm.sala[0][0].estado = EstadoButaca.SELECCIONADO;
    vm.sala[0][1].estado = EstadoButaca.SELECCIONADO;
    await wrapper.vm.$nextTick();
    
    expect(vm.totalAPagar).toBe(20); // 2 × €10
    
    // Deseleccionar una
    vm.sala[0][0].estado = EstadoButaca.DISPONIBLE;
    await wrapper.vm.$nextTick();
    
    expect(vm.totalAPagar).toBe(10); // 1 × €10
  });

  it('debe mostrar total cero cuando no hay butacas seleccionadas', async () => {
    const vm = wrapper.vm as any;
    
    // Asegurar que no hay butacas seleccionadas
    for (const fila of vm.sala) {
      for (const butaca of fila) {
        if (butaca.estado === EstadoButaca.SELECCIONADO) {
          butaca.estado = EstadoButaca.DISPONIBLE;
        }
      }
    }
    
    await wrapper.vm.$nextTick();
    
    expect(vm.totalAPagar).toBe(0);
  });
});
