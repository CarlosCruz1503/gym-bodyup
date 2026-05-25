require('dotenv').config();
const express = require('express');
const path    = require('path');
const cors    = require('cors');
const helmet  = require('helmet');

const { initDatabase } = require('./db/database');
const paymentsRouter   = require('./routes/payments');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── MIDDLEWARE ── */
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ── STATIC (dist/ in prod, public/ as fallback) ── */
const staticDir = path.join(__dirname, 'dist');
const fallbackDir = path.join(__dirname, 'public');
app.use(express.static(staticDir));
app.use(express.static(fallbackDir));

/* ── API ── */
app.use('/api', paymentsRouter);

/* ── SPA FALLBACK ── */
app.get('*', (req, res) => {
  const fs = require('fs');
  const distIndex = path.join(__dirname, 'dist', 'index.html');
  const pubIndex = path.join(__dirname, 'public', 'index.html');
  res.sendFile(fs.existsSync(distIndex) ? distIndex : pubIndex);
});

/* ── ERROR HANDLER ── */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

/* ── START ── */
initDatabase();

app.listen(PORT, () => {
  console.log(`\n💪 GYM BODY UP corriendo en http://localhost:${PORT}\n`);
});
