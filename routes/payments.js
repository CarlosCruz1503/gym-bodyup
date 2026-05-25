const express = require('express');
const router = express.Router();
const { MercadoPagoConfig, Preference, Payment } = require('mercadopago');
const { getDb } = require('../db/database');

const mp = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN || 'TEST-placeholder',
});

const PLANS = {
  basico:     { name: 'Plan Básico',        price: 49900 },
  pro:        { name: 'Plan Pro',            price: 79900 },
  vip:        { name: 'Plan VIP',            price: 149900 },
  entrenador: { name: 'Entrenador Personal', price: 35000 },
};

function orderNumber(prefix) {
  const now = new Date();
  const date = `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`;
  const rand = String(Math.floor(Math.random() * 9999)).padStart(4, '0');
  return `${prefix}-${date}-${rand}`;
}

/* ── POST /api/checkout ── */
router.post('/checkout', async (req, res) => {
  const { plan_id, plan_name, amount, customer_name, customer_phone } = req.body;

  if (!customer_name?.trim() || !customer_phone?.trim()) {
    return res.status(400).json({ error: 'Nombre y WhatsApp son requeridos' });
  }

  const plan = PLANS[plan_id];
  if (!plan) return res.status(400).json({ error: 'Plan inválido' });

  const db = getDb();
  const order_number = orderNumber('GYM');
  const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`;

  const result = db.prepare(`
    INSERT INTO memberships (order_number, plan_id, plan_name, amount, customer_name, customer_phone, status)
    VALUES (?, ?, ?, ?, ?, ?, 'pending')
  `).run(order_number, plan_id, plan.name, plan.price, customer_name.trim(), customer_phone.trim());

  const orderId = result.lastInsertRowid;

  try {
    const preference = new Preference(mp);
    const pref = await preference.create({
      body: {
        items: [{
          id: plan_id,
          title: plan.name + ' — GYM BODY UP',
          quantity: 1,
          unit_price: plan.price,
          currency_id: 'COP',
        }],
        payer: {
          name: customer_name,
          phone: { number: customer_phone },
        },
        back_urls: {
          success: `${BASE_URL}/?payment=success&order_number=${order_number}`,
          failure: `${BASE_URL}/?payment=failed`,
          pending: `${BASE_URL}/?payment=pending&order_number=${order_number}`,
        },
        ...(BASE_URL.startsWith('http://localhost') ? {} : { auto_return: 'approved' }),
        external_reference: String(orderId),
        metadata: { order_number, plan_id, customer_name, customer_phone },
      }
    });

    db.prepare(`UPDATE memberships SET mp_preference_id=? WHERE id=?`)
      .run(pref.id, orderId);

    res.json({
      init_point: pref.init_point,
      sandbox_init_point: pref.sandbox_init_point,
      order_number,
    });
  } catch (err) {
    console.error('MP checkout error:', err.message);
    res.status(500).json({ error: 'Error al crear el pago en Mercado Pago' });
  }
});

/* ── POST /api/webhook ── */
router.post('/webhook', async (req, res) => {
  const { type, data } = req.body;
  if (type !== 'payment') return res.sendStatus(200);

  try {
    const payment = new Payment(mp);
    const p = await payment.get({ id: data.id });
    const db = getDb();
    const orderId = p.external_reference;

    if (p.status === 'approved') {
      db.prepare(`
        UPDATE memberships SET status='active', mp_payment_id=?, updated_at=datetime('now')
        WHERE id=? AND status NOT IN ('active')
      `).run(String(p.id), orderId);

      console.log(`✅ Membresía activada — orden ${orderId}`);
    } else if (['pending','in_process'].includes(p.status)) {
      db.prepare(`
        UPDATE memberships SET status='mp_pending', mp_payment_id=?, updated_at=datetime('now')
        WHERE id=?
      `).run(String(p.id), orderId);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error('Webhook error:', err.message);
    res.sendStatus(500);
  }
});

/* ── GET /api/memberships (admin) ── */
router.get('/memberships', (req, res) => {
  const db = getDb();
  const rows = db.prepare(`
    SELECT * FROM memberships ORDER BY created_at DESC LIMIT 200
  `).all();
  res.json({ memberships: rows });
});

module.exports = router;
