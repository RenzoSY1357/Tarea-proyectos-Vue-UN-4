export interface IAsignatura {
  nombre: string;
  profesor: string;
  grupo: string;
}

export type BloqueHorario = IAsignatura | null;
export type HorarioAula = BloqueHorario[][];
export type HorariosData = Record<string, HorarioAula>;

export const DIAS_SEMANA = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
];

export const BLOQUES_HORARIOS = [
  '8:00-9:00',
  '9:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-13:00',
  '13:00-14:00',
];
