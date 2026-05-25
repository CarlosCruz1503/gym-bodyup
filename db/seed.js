const { initDatabase, getDb } = require('./database');

initDatabase();
const db = getDb();

// ── MEMBERSHIPS ──
const memberships = [
  { order_number: 'BU-1748001-001', plan_id: 'athlete', plan_name: 'ATHLETE', amount: 149000, customer_name: 'Valentina Ospina', customer_phone: '3001234501', status: 'approved' },
  { order_number: 'BU-1748001-002', plan_id: 'essential', plan_name: 'ESSENTIAL', amount: 89000, customer_name: 'Sebastián Ramírez', customer_phone: '3001234502', status: 'approved' },
  { order_number: 'BU-1748001-003', plan_id: 'elite', plan_name: 'ELITE', amount: 289000, customer_name: 'Laura Jiménez', customer_phone: '3001234503', status: 'approved' },
  { order_number: 'BU-1748001-004', plan_id: 'athlete', plan_name: 'ATHLETE', amount: 149000, customer_name: 'Carlos Mendoza', customer_phone: '3001234504', status: 'approved' },
  { order_number: 'BU-1748001-005', plan_id: 'essential', plan_name: 'ESSENTIAL', amount: 89000, customer_name: 'Andrea Torres', customer_phone: '3001234505', status: 'approved' },
  { order_number: 'BU-1748001-006', plan_id: 'elite', plan_name: 'ELITE', amount: 289000, customer_name: 'Julián Castro', customer_phone: '3001234506', status: 'approved' },
  { order_number: 'BU-1748001-007', plan_id: 'athlete', plan_name: 'ATHLETE', amount: 149000, customer_name: 'María Fernanda Leal', customer_phone: '3001234507', status: 'pending' },
  { order_number: 'BU-1748001-008', plan_id: 'essential', plan_name: 'ESSENTIAL', amount: 89000, customer_name: 'Diego Herrera', customer_phone: '3001234508', status: 'approved' },
];

const insertMembership = db.prepare(`
  INSERT OR IGNORE INTO memberships
    (order_number, plan_id, plan_name, amount, customer_name, customer_phone, status, payment_method)
  VALUES (?, ?, ?, ?, ?, ?, ?, 'mercadopago')
`);

for (const m of memberships) {
  insertMembership.run(m.order_number, m.plan_id, m.plan_name, m.amount, m.customer_name, m.customer_phone, m.status);
}

// ── TRAINER BOOKINGS ──
const bookings = [
  { order_number: 'TB-1748001-001', sessions: 4, amount: 240000, customer_name: 'Camila Vargas', customer_phone: '3109876501', preferred_time: 'Mañanas 7am', notes: 'Meta: bajar 8kg en 3 meses', status: 'approved' },
  { order_number: 'TB-1748001-002', sessions: 8, amount: 480000, customer_name: 'Tomás Restrepo', customer_phone: '3109876502', preferred_time: 'Tardes 6pm', notes: 'Preparación para maratón Bogotá', status: 'approved' },
  { order_number: 'TB-1748001-003', sessions: 4, amount: 240000, customer_name: 'Isabella Mora', customer_phone: '3109876503', preferred_time: 'Mediodía 12pm', notes: 'Rehabilitación rodilla', status: 'approved' },
  { order_number: 'TB-1748001-004', sessions: 12, amount: 720000, customer_name: 'Andrés Pineda', customer_phone: '3109876504', preferred_time: 'Mañanas 6am', notes: 'Hipertrofia y fuerza', status: 'pending' },
  { order_number: 'TB-1748001-005', sessions: 4, amount: 240000, customer_name: 'Natalia Gómez', customer_phone: '3109876505', preferred_time: 'Sábados 9am', notes: 'Inicio desde cero', status: 'approved' },
];

const insertBooking = db.prepare(`
  INSERT OR IGNORE INTO trainer_bookings
    (order_number, sessions, amount, customer_name, customer_phone, preferred_time, notes, status)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const b of bookings) {
  insertBooking.run(b.order_number, b.sessions, b.amount, b.customer_name, b.customer_phone, b.preferred_time, b.notes, b.status);
}

console.log('💪 Seed completo — Membresías y reservas de coach cargadas');
process.exit(0);
