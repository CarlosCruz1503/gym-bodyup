/* ============================
   GYM BODY UP — main.js
   ============================ */

const GYM_WA = '573014567890'; // Reemplazar con el número real del gym

/* ── HELPERS ── */
function cop(n) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);
}

function buildWAMsg(name, phone, planName) {
  const n = name || 'Cliente';
  const p = phone ? `\nWhatsApp: ${phone}` : '';
  return encodeURIComponent(
    `Hola GYM BODY UP! 💪\n\nQuiero contratar: *${planName}*\n\nNombre: ${n}${p}\n\n¿Cómo procedo?`
  );
}

function openWA(msg) {
  window.open(`https://wa.me/${GYM_WA}?text=${msg}`, '_blank');
}

/* ── NAV ── */
const navHamburger = document.getElementById('navHamburger');
const navLinksList = document.getElementById('navLinksList');

navHamburger?.addEventListener('click', () => {
  navLinksList?.classList.toggle('open');
});

// Close mobile menu on link click
navLinksList?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinksList.classList.remove('open'));
});

// Active nav link on scroll
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => navObserver.observe(s));

/* ── MODAL ── */
let currentPlan = { name: '', price: '', amount: 0 };

function openModal(name, price, amount) {
  currentPlan = { name, price, amount };
  document.getElementById('modal-title').textContent = 'Contratar ' + name;
  document.getElementById('modal-plan-name').textContent = `${name} — ${price}`;
  document.getElementById('modal-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-name').focus();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
  clearModalFeedback();
}

function clearModalFeedback() {
  document.getElementById('modal-success')?.classList.remove('visible');
  document.getElementById('modal-error')?.classList.remove('visible');
}

document.getElementById('modal-overlay')?.addEventListener('click', e => {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── PLAN BUTTONS ── */
document.querySelectorAll('[data-plan]').forEach(btn => {
  btn.addEventListener('click', () => {
    const { plan, price, amount } = btn.dataset;
    openModal(plan, price, Number(amount));
  });
});

/* ── CHECKOUT FORM (sección pago) ── */
document.getElementById('checkout-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const plan   = document.getElementById('plan-select').value;
  const name   = document.getElementById('checkout-name').value.trim();
  const phone  = document.getElementById('checkout-phone').value.trim();

  const planData = {
    basico:      { name: 'Plan Básico',        price: 49900 },
    pro:         { name: 'Plan Pro',            price: 79900 },
    vip:         { name: 'Plan VIP',            price: 149900 },
    entrenador:  { name: 'Entrenador Personal', price: 35000 },
  };

  if (!name || !phone) {
    showFormFeedback('checkout-error', 'Completa tu nombre y WhatsApp');
    return;
  }

  const submitBtn = e.target.querySelector('[type="submit"]');
  setLoading(submitBtn, true);

  try {
    const result = await initiateCheckout({
      plan_id: plan,
      plan_name: planData[plan].name,
      amount: planData[plan].price,
      customer_name: name,
      customer_phone: phone,
    });

    if (result.init_point) {
      window.location.href = result.init_point;
    } else {
      showFormFeedback('checkout-error', result.error || 'Error al iniciar el pago');
    }
  } catch {
    showFormFeedback('checkout-error', 'Error de conexión. Intenta por WhatsApp.');
  } finally {
    setLoading(submitBtn, false);
  }
});

document.getElementById('checkout-wa-btn')?.addEventListener('click', () => {
  const plan  = document.getElementById('plan-select').value;
  const name  = document.getElementById('checkout-name').value.trim();
  const phone = document.getElementById('checkout-phone').value.trim();
  const planNames = {
    basico: 'Plan Básico $49.900/mes',
    pro: 'Plan Pro $79.900/mes',
    vip: 'Plan VIP $149.900/mes',
    entrenador: 'Entrenador Personal $35.000/sesión',
  };
  openWA(buildWAMsg(name, phone, planNames[plan]));
});

/* ── MODAL SUBMIT ── */
document.getElementById('modal-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name  = document.getElementById('modal-name').value.trim();
  const phone = document.getElementById('modal-phone').value.trim();

  if (!name || !phone) {
    showFormFeedback('modal-error', 'Completa tu nombre y WhatsApp');
    return;
  }

  const submitBtn = e.target.querySelector('[type="submit"]');
  setLoading(submitBtn, true);
  clearModalFeedback();

  try {
    const result = await initiateCheckout({
      plan_id: slugify(currentPlan.name),
      plan_name: currentPlan.name,
      amount: currentPlan.amount,
      customer_name: name,
      customer_phone: phone,
    });

    if (result.init_point) {
      window.location.href = result.init_point;
    } else {
      showFormFeedback('modal-error', result.error || 'Error al iniciar el pago');
    }
  } catch {
    showFormFeedback('modal-error', 'Error de conexión');
  } finally {
    setLoading(submitBtn, false);
  }
});

document.getElementById('modal-wa-btn')?.addEventListener('click', () => {
  const name  = document.getElementById('modal-name').value.trim();
  const phone = document.getElementById('modal-phone').value.trim();
  openWA(buildWAMsg(name, phone, `${currentPlan.name} ${currentPlan.price}`));
  closeModal();
});

/* ── API CALL ── */
async function initiateCheckout(body) {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.json();
}

/* ── UI HELPERS ── */
function setLoading(btn, loading) {
  if (!btn) return;
  if (loading) {
    btn.dataset.origText = btn.innerHTML;
    btn.innerHTML = '<span class="spinner"></span> Procesando…';
    btn.disabled = true;
  } else {
    btn.innerHTML = btn.dataset.origText || btn.innerHTML;
    btn.disabled = false;
  }
}

function showFormFeedback(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  setTimeout(() => el.classList.remove('visible'), 5000);
}

function slugify(str) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

/* ── URL FEEDBACK (MP redirect) ── */
const params = new URLSearchParams(window.location.search);
if (params.get('payment') === 'success') {
  showGlobalToast(`✅ ¡Pago exitoso! Tu membresía #${params.get('order_number') || ''} está activa.`, 'success');
  window.history.replaceState({}, '', '/');
} else if (params.get('payment') === 'failed') {
  showGlobalToast('❌ El pago no se completó. Intenta de nuevo.', 'error');
  window.history.replaceState({}, '', '/');
} else if (params.get('payment') === 'pending') {
  showGlobalToast('⏳ Pago en proceso. Te avisamos cuando se confirme.', 'info');
  window.history.replaceState({}, '', '/');
}

function showGlobalToast(msg, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `global-toast toast-${type}`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('visible'), 50);
  setTimeout(() => { toast.classList.remove('visible'); setTimeout(() => toast.remove(), 400); }, 5000);
}

// Inject toast styles dynamically (keeps CSS clean)
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  .global-toast {
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%) translateY(20px);
    background: #1a1a1a; border: 1px solid #2a2a2a; color: #f0f0f0;
    padding: 14px 24px; border-radius: 12px; font-size: 0.9rem; font-weight: 600;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4); z-index: 999;
    opacity: 0; transition: opacity 0.3s, transform 0.3s; max-width: 90vw; text-align: center;
  }
  .global-toast.visible { opacity: 1; transform: translateX(-50%) translateY(0); }
  .global-toast.toast-success { border-color: rgba(37,211,102,0.4); color: #25D366; }
  .global-toast.toast-error   { border-color: rgba(255,59,59,0.4);  color: #FF3B3B; }
  .nav-links.open {
    display: flex !important;
    flex-direction: column;
    position: absolute; top: 60px; left: 0; right: 0;
    background: rgba(13,13,13,0.98);
    border-bottom: 1px solid #2a2a2a;
    padding: 16px 24px;
    gap: 16px;
  }
`;
document.head.appendChild(toastStyle);
