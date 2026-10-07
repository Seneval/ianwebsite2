export const SITE = {
  name: 'iAN',
  longName: 'Inteligencia Artificial para Negocios',
  domain: 'inteligenciaartificialparanegocios.com',
  url: 'https://inteligenciaartificialparanegocios.com',
  defaultTitle: 'iAN — Inteligencia Artificial para Negocios',
  defaultDescription:
    'Implementamos agentes de IA, automatizaciones y capacitación corporativa para convertir tu operación en una ventaja competitiva. Incluye IA offline para datos sensibles.',
  locale: 'es_MX',
  lang: 'es',
  themeColor: '#ffffff',
  contactEmail: 'hola@inteligenciaartificialparanegocios.com',
  social: {
    linkedin: 'https://www.linkedin.com/',
  },
} as const;

export const NAV = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/proceso/', label: 'Proceso' },
  { href: '/ia-offline/', label: 'IA Offline' },
  { href: '/agencia/', label: 'Agencia' },
  { href: '/cursos/', label: 'Cursos' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contacto/', label: 'Contacto' },
] as const;
