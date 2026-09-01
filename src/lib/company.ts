export const FOUNDING_YEAR = 1992;
/** Mes de fundación (1-12). Agosto de 1992. */
export const FOUNDING_MONTH = 8;

/**
 * Años cumplidos desde la fundación. El contador sube automáticamente
 * al llegar el mes de aniversario (agosto) de cada año.
 */
export function getAnniversaryYears(now: Date = new Date()): number {
  const years = now.getFullYear() - FOUNDING_YEAR;
  return now.getMonth() + 1 >= FOUNDING_MONTH ? years : years - 1;
}
