// Empresas en las que he trabajado (Inetum, Eurobanan, MDW) y las organizaciones
// que usan el software que he desarrollado a través de ellas.
//
// Logos: basta con dejar el archivo en src/assets/companies/<logo>-logo.(png|svg|webp|jpg)
// y aparecerá solo. Si no existe, la burbuja muestra el nombre.

export type Sector = 'salud' | 'seguridad' | 'alimentacion' | 'tecnologia'

export const SectorNames: Record<Sector, { es: string; en: string }> = {
  salud: { es: 'Salud', en: 'Healthcare' },
  seguridad: { es: 'Seguridad', en: 'Security' },
  alimentacion: { es: 'Alimentación', en: 'Food' },
  tecnologia: { es: 'Tecnología', en: 'Technology' },
}

export type WorkCompany = {
  name: string
  logo?: string        // nombre del archivo sin "-logo.ext"
  sector: Sector
  featured?: boolean   // aparece como burbuja
  zoom?: number        // agranda logos que traen mucho margen
}

export const WorkCompanies: WorkCompany[] = [
  // Destacadas (burbujas), por orden de tamaño
  { name: 'Eurobanan', logo: 'eurobanan', sector: 'alimentacion', featured: true },
  { name: 'Quirónsalud', logo: 'quironsalud', sector: 'salud', featured: true },
  { name: 'Prosegur', logo: 'prosegur', sector: 'seguridad', featured: true },
  { name: 'Dole', logo: 'dole', sector: 'alimentacion', featured: true, zoom: 1.15 },
  { name: 'Inetum', logo: 'inetum', sector: 'tecnologia', featured: true },
  { name: 'MDW', logo: 'mdw', sector: 'tecnologia', featured: true },
  // Resto del grupo Eurobanan
  { name: 'Coplaca', sector: 'alimentacion' },
  { name: 'Del Fraile', sector: 'alimentacion' },
  { name: 'Frutas Iru', sector: 'alimentacion' },
  { name: 'Chefmaestro', sector: 'alimentacion' },
  { name: 'Mi Capricho', sector: 'alimentacion' },
  { name: 'Tropical Fruits', sector: 'alimentacion' },
  { name: 'Frutas Faustino', sector: 'alimentacion' },
  { name: 'Alichampi', sector: 'alimentacion' },
  { name: 'Frutas Mora', sector: 'alimentacion' },
  { name: 'Frutas Daniel', sector: 'alimentacion' },
  { name: 'Meditts', sector: 'alimentacion' },
  { name: 'Aroherbs', sector: 'alimentacion' },
  { name: 'Exotic Fruits', sector: 'alimentacion' },
]
