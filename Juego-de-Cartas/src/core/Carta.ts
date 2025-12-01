import type { Palo, Valor } from '../types/cards';
import { SIMBOLOS_PALO } from '../types/cards';

export class Carta {
  constructor(public palo: Palo, public valor: Valor) {}

  get nombre(): string {
    return `${this.valor} de ${this.palo}`;
  }

  get simbolo(): string {
    return `${this.valor}${SIMBOLOS_PALO[this.palo]}`;
  }

  esJugableSobre(otraCarta: Carta): boolean {
    return this.palo === otraCarta.palo || this.valor === otraCarta.valor;
  }
}
