export const ACTIVITIES = [
  {
    id: 'boxeo',
    name: 'BOXEO',
    tagline: 'Técnica, fondo y carácter.',
    desc: 'Programa de boxeo olímpico con coaches profesionales. Trabajo de footwork, combinaciones, defensa y sparring controlado. Niveles del cero absoluto al amateur.',
    intensity: 4,
    duration: '60 MIN',
    sessions: '12 / SEMANA',
    bullets: ['Calentamiento + cuerda', 'Saco pesado y peras', 'Sombra y mitts', 'Sparring opcional'],
    color: 'var(--hot)',
  },
  {
    id: 'zumba',
    name: 'ZUMBA',
    tagline: 'Cardio que no se siente como cardio.',
    desc: 'Ritmos latinos, reggaetón, afrobeat y coreografías que queman 600+ kcal por sesión. Energía alta, sin pena, sin juicios. Vamos.',
    intensity: 3,
    duration: '55 MIN',
    sessions: '10 / SEMANA',
    bullets: ['Calentamiento rítmico', 'Coreografías guiadas', 'Bloques HIIT', 'Enfriamiento + stretch'],
    color: 'var(--accent)',
  },
  {
    id: 'taekwondo',
    name: 'TAEKWONDO',
    tagline: 'Disciplina coreana. Patadas que truenan.',
    desc: 'Arte marcial olímpico. Trabajo de poomsae, técnica de patada, kyorugi y filosofía del control. Programa con grados oficiales WT.',
    intensity: 4,
    duration: '75 MIN',
    sessions: '6 / SEMANA',
    bullets: ['Acondicionamiento marcial', 'Técnica de pateo', 'Combate puntuable', 'Exámenes de grado'],
    color: 'var(--fg)',
  },
  {
    id: 'personalizado',
    name: 'PERSONALIZADO',
    tagline: 'Tu coach, tu plan, tu cuerpo.',
    desc: '1 a 1 con coach certificado. Evaluación inicial, plan de entrenamiento, seguimiento nutricional opcional y revisión mensual de métricas.',
    intensity: 5,
    duration: '60–90 MIN',
    sessions: 'A LA MEDIDA',
    bullets: ['Evaluación InBody', 'Plan periodizado', 'Seguimiento WhatsApp', 'Métricas mensuales'],
    color: 'var(--accent)',
  },
];

export const PLANS = [
  {
    id: 'essential',
    name: 'ESSENTIAL',
    tag: 'Para empezar',
    monthly: 89000,
    annual: 74000,
    color: 'var(--bg)',
    text: 'var(--fg)',
    perks: [
      'Acceso a sala de pesas y cardio',
      '2 disciplinas grupales / semana',
      'Acceso 06:00 — 22:00',
      'Casilleros diarios',
      'App con seguimiento básico',
    ],
    excluded: ['Personalizado 1 a 1', 'Sparring boxeo'],
  },
  {
    id: 'athlete',
    name: 'ATHLETE',
    tag: 'El más popular',
    monthly: 149000,
    annual: 124000,
    color: 'var(--accent)',
    text: '#0a0a0a',
    highlight: true,
    perks: [
      'TODO lo del plan Essential',
      'Disciplinas grupales ilimitadas',
      'Acceso 24/7 + entrada con QR',
      '1 sesión personalizada / mes',
      'Evaluación InBody trimestral',
      'Invita a un amigo 2 veces / mes',
    ],
    excluded: [],
  },
  {
    id: 'elite',
    name: 'ELITE',
    tag: 'Resultados a la medida',
    monthly: 289000,
    annual: 244000,
    color: 'var(--hot)',
    text: '#fff',
    perks: [
      'TODO lo del plan Athlete',
      '4 sesiones personalizadas / mes',
      'Plan nutricional con nutricionista',
      'Seguimiento WhatsApp 7 días',
      'Recuperación: sauna + masaje 1×mes',
      'Casillero anual asignado',
    ],
    excluded: [],
  },
];

export const SCHEDULE = [
  { day: 'LUN', classes: [
    { time: '06:00', name: 'BOXEO FUNDAMENTOS', coach: 'C. Rojas', spots: 4, type: 'boxeo' },
    { time: '07:30', name: 'FUERZA 360', coach: 'M. Téllez', spots: 8, type: 'personalizado' },
    { time: '12:00', name: 'ZUMBA EXPRESS', coach: 'L. Mora', spots: 12, type: 'zumba' },
    { time: '18:00', name: 'TAEKWONDO INTERMEDIO', coach: 'K. Park', spots: 2, type: 'taekwondo' },
    { time: '19:30', name: 'BOXEO SPARRING', coach: 'C. Rojas', spots: 0, type: 'boxeo' },
  ]},
  { day: 'MAR', classes: [
    { time: '06:30', name: 'ZUMBA CARDIO', coach: 'L. Mora', spots: 6, type: 'zumba' },
    { time: '12:30', name: 'PERSONALIZADO 1A1', coach: 'Variable', spots: 3, type: 'personalizado' },
    { time: '18:00', name: 'BOXEO TÉCNICA', coach: 'D. Salinas', spots: 5, type: 'boxeo' },
    { time: '19:30', name: 'TAEKWONDO AVANZADO', coach: 'K. Park', spots: 1, type: 'taekwondo' },
  ]},
  { day: 'MIÉ', classes: [
    { time: '06:00', name: 'BOXEO FUNDAMENTOS', coach: 'C. Rojas', spots: 7, type: 'boxeo' },
    { time: '07:00', name: 'ZUMBA RITMOS', coach: 'L. Mora', spots: 10, type: 'zumba' },
    { time: '18:00', name: 'FUERZA 360', coach: 'M. Téllez', spots: 4, type: 'personalizado' },
    { time: '19:30', name: 'TAEKWONDO INICIAL', coach: 'K. Park', spots: 8, type: 'taekwondo' },
  ]},
  { day: 'JUE', classes: [
    { time: '06:30', name: 'BOXEO CARDIO', coach: 'D. Salinas', spots: 9, type: 'boxeo' },
    { time: '12:00', name: 'ZUMBA EXPRESS', coach: 'L. Mora', spots: 11, type: 'zumba' },
    { time: '18:30', name: 'TAEKWONDO INTERMEDIO', coach: 'K. Park', spots: 3, type: 'taekwondo' },
    { time: '20:00', name: 'BOXEO SPARRING', coach: 'C. Rojas', spots: 0, type: 'boxeo' },
  ]},
  { day: 'VIE', classes: [
    { time: '06:00', name: 'FUERZA 360', coach: 'M. Téllez', spots: 5, type: 'personalizado' },
    { time: '12:00', name: 'ZUMBA CARDIO', coach: 'L. Mora', spots: 14, type: 'zumba' },
    { time: '18:00', name: 'BOXEO TÉCNICA', coach: 'C. Rojas', spots: 6, type: 'boxeo' },
    { time: '19:30', name: 'TAEKWONDO LIBRE', coach: 'K. Park', spots: 4, type: 'taekwondo' },
  ]},
  { day: 'SÁB', classes: [
    { time: '08:00', name: 'BOXEO OPEN MAT', coach: 'Equipo', spots: 12, type: 'boxeo' },
    { time: '10:00', name: 'ZUMBA PARTY', coach: 'L. Mora', spots: 18, type: 'zumba' },
    { time: '11:30', name: 'TAEKWONDO FAMILIAR', coach: 'K. Park', spots: 10, type: 'taekwondo' },
  ]},
  { day: 'DOM', classes: [
    { time: '09:00', name: 'MOVILIDAD + RECUPERACIÓN', coach: 'M. Téllez', spots: 8, type: 'personalizado' },
    { time: '10:30', name: 'ZUMBA WAKE UP', coach: 'L. Mora', spots: 16, type: 'zumba' },
  ]},
];

export const TYPE_COLORS = {
  boxeo: 'var(--hot)',
  zumba: 'var(--accent)',
  taekwondo: 'var(--fg)',
  personalizado: 'var(--accent)',
};

export const COACHES = [
  { name: 'Carolina Rojas', role: 'HEAD COACH · BOXEO', years: 12, badges: ['EX-SELECCIÓN COL', 'LIC. WBC'], color: 'var(--hot)' },
  { name: 'Kim Park', role: 'MAESTRO · TAEKWONDO', years: 18, badges: ['6° DAN WT', 'JUEZ INT.'], color: 'var(--fg)' },
  { name: 'Laura Mora', role: 'LEAD · ZUMBA / CARDIO', years: 9, badges: ['ZIN™ CERT.', 'AFAA'], color: 'var(--accent)' },
  { name: 'Manuel Téllez', role: 'S&C · PERSONALIZADO', years: 14, badges: ['NSCA-CSCS', 'NUTRICIÓN UN'], color: 'var(--accent)' },
  { name: 'Diego Salinas', role: 'COACH · BOXEO', years: 7, badges: ['AMATEUR PRO', 'MITTS'], color: 'var(--hot)' },
  { name: 'Sara Ng.', role: 'COACH · MOVILIDAD', years: 6, badges: ['FRC', 'FUNCT. R.'], color: 'var(--accent)' },
];

export const FAQ_ITEMS = [
  { q: '¿Hay contrato de permanencia?', a: 'No. Todos nuestros planes son mes a mes — el anual te da el descuento pero puedes cancelar y se te reembolsa lo no usado. Sin letra pequeña.' },
  { q: '¿Qué pasa si no he hecho ejercicio en años?', a: 'Bienvenido al club. La primera clase es gratis y nuestro coach te ubica según tu nivel real, no según el que crees tener. Sin juicios.' },
  { q: '¿Necesito traer mi propio equipo?', a: 'Para boxeo, las vendas y guantes los puedes alquilar o comprar acá. Para taekwondo, el dobok lo conseguimos al inscribirte. Para zumba y personalizado, solo tu ropa y tu actitud.' },
  { q: '¿Puedo congelar mi plan si viajo?', a: 'Sí. Hasta 30 días al año sin costo. Solo nos avisas por la app o WhatsApp con 48 horas de anticipación.' },
  { q: '¿Tienen plan corporativo?', a: 'Sí. Empresas con 5+ personas tienen descuentos progresivos y facturación unificada. Escríbenos a empresas@bodyup.gym.' },
  { q: '¿Las clases tienen cupo?', a: 'Sí, máximo 16 personas por clase grupal para que el coach realmente te vea. Las reservas se abren 7 días antes desde la app.' },
];
