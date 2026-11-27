export const subscriptionPlans = [
  {
    id: 'freemium', name: 'Freemium', price: 'Gratis', period: '15 días libres',
    description: 'Prueba sin compromiso.', detail: 'Incluye la base con límites: 15 días libres (con anuncios publicitarios).',
    benefits: ['Camino Diario', 'Refugio Aleatorio', 'Para Ti (Guías PDF Básicas)', 'Bitácora de seguimiento con historial'],
    action: 'Empezar gratis', savings: null, icon: 'sprout', featured: false,
  },
  {
    id: 'diario', name: 'Diario', price: 'US$1', period: 'por día',
    description: 'Una pausa para volver a Ti', detail: null,
    benefits: ['Camino Diario', 'Refugio', 'Para Ti (Guías PDF Básicas)', 'Bitácora de seguimiento con historial'],
    action: 'Vivir mi pausa de hoy', savings: null, icon: 'sprout', featured: false,
  },
  {
    id: 'quincenal', name: 'Quincenal', price: 'US$6', period: 'por quincena',
    description: 'Microrepeticiones que te devuelven el poder de la presencia.', detail: null,
    benefits: ['Camino Diario', 'Refugio', 'Para Ti (Guías PDF Completas)', 'Bitácora de seguimiento con historial', 'Comunidad En Presenciaa'],
    action: 'Empezar mis 15 días', savings: 'Ahorras US$9 vs. pagar 15 pases diarios.', icon: 'branch', featured: false,
  },
  {
    id: 'mensual', name: 'Mensual', price: 'US$10', period: 'por mes',
    description: 'La práctica constante te transforma.', detail: null,
    benefits: ['Camino Diario', 'Refugio', 'Para Ti (Guías PDF Completas)', 'Bitácora de seguimiento con historial', 'Comunidad En Presenciaa', 'Test Perfil Glandular'],
    action: 'Transformar mi mes', savings: 'Ahorras US$20 vs. pagar 30 pases diarios.', icon: 'lotus', featured: false,
  },
  {
    id: 'anual', name: 'Anual', price: 'US$69,99', period: 'por año',
    description: 'Un año de presencia, expansión y crecimiento.', detail: null,
    benefits: ['Camino Diario', 'Refugio', 'Para Ti (Guías PDF Completas)', 'Bitácora de seguimiento con historial', 'Comunidad En Presenciaa', 'Test Perfil Glandular', 'Meditaciones guiadas'],
    action: 'Elegir mi año de presencia', savings: 'Ahorras US$295,01 vs. pagar 365 pases diarios.', icon: 'branch', featured: true,
  },
] as const
