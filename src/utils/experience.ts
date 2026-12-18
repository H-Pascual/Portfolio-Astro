// Fecha en la que empecé a trabajar (marzo de 2024). Cambiar solo aquí.
export const CAREER_START = { year: 2024, month: 3 }

/**
 * Años de experiencia redondeados hacia abajo al medio año:
 * 1, 1.5, 2, 2.5, 3... nunca 2.75. Así la cifra nunca exagera.
 */
export function experienceYears(now: Date = new Date()): number {
  const months = (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month)
  return Math.max(0, Math.floor(months / 6) / 2)
}

/** "+2,5" en castellano, "+2.5" en inglés. */
export function experienceLabel(lang: 'es' | 'en', now: Date = new Date()): string {
  const years = experienceYears(now)
  const text = lang === 'es' ? String(years).replace('.', ',') : String(years)
  return `+${text}`
}
