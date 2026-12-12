import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './style.css';

const WHATSAPP = '27823803973';
// Form requests are emailed through FormSubmit. The first request sends an activation link
// to this inbox; click it once. Set to '' to use WhatsApp only.
const EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/makhonjwaser@gmail.com';

const form = document.querySelector('#booking-form');
const fields = form?.elements;
const params = new URLSearchParams(location.search);
const toast = document.querySelector('.toast');
let toastTimer;
let chosenPackage = '';

const waUrl = (topic, extra = '') => {
  const what = topic || fields?.service.value || '[service]';
  const text = `Hi Makhonjwa, I need help with ${what}. My area is: ${fields?.area.value.trim() || '___'}${extra}`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
};

document.querySelectorAll('[data-call]').forEach((el) =>
  el.addEventListener('click', () => {
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.hidden = true), 1000);
  })
);

// On a service page every WhatsApp button names that service.
const pageTopic = document.querySelector('[data-topic]')?.dataset.topic;
document.querySelectorAll('[data-whatsapp]').forEach((el) =>
  el.addEventListener('click', () => (el.href = waUrl(el.dataset.topic || pageTopic)))
);

// FAQ search
const search = document.querySelector('#faq-search');
search?.addEventListener('input', () => {
  const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
  let total = 0;
  document.querySelectorAll('.faq-group').forEach((group) => {
    let shown = 0;
    group.querySelectorAll('.faq').forEach((faq) => {
      const text = `${group.dataset.trade} ${faq.textContent}`.toLowerCase();
      faq.hidden = !words.every((w) => text.includes(w));
      faq.open = words.length > 0 && !faq.hidden;
      if (!faq.hidden) shown += 1;
    });
    group.hidden = !shown;
    total += shown;
  });
  document.querySelector('#faq-none').hidden = total > 0;
});

if (form) {
  const kind = form.dataset.kind;
  const { phone, service } = fields;
  const required = [...form.querySelectorAll('[data-required]')];
  let pack, reference = '';

  if (params.get('service')) service.value = params.get('service');

  const data = document.querySelector('#package-data');
  if (data) {
    pack = JSON.parse(data.textContent)[params.get('package')];
    if (pack) {
      service.value = pack.service;
      const now = new Date();
      reference = `MKS-${now.toISOString().slice(2, 10).replace(/-/g, '')}-${String(crypto.getRandomValues(new Uint16Array(1))[0] % 10000).padStart(4, '0')}`;
      document.querySelector('#order-ref').textContent = reference;
      const box = document.querySelector('#chosen');
      box.textContent = `${pack.name}: ${pack.price || 'Price on Quotation'}`;
      box.hidden = false;
      document.querySelector('#order').hidden = false;
      document.querySelector('#no-package').hidden = true;
      const holder = document.querySelector('#pack-options');
      if (pack.choice) {
        const [label, items] = pack.choice;
        holder.insertAdjacentHTML('beforeend', `<div class="field"><label for="choice">${label}</label><select id="choice" name="${label}">${items.map((i) => `<option>${i}</option>`).join('')}</select><p class="error"></p></div>`);
      }
      if (pack.addons) {
        holder.insertAdjacentHTML('beforeend', `<fieldset><legend>Add-ons (optional)</legend>${pack.addons.map((a) => `<label class="check"><input type="checkbox" name="Add-on" value="${a}">${a}</label>`).join('')}</fieldset>`);
      }
    }
  }

  document.querySelectorAll('.card').forEach((card) =>
    card.addEventListener('click', () => {
      form.hidden = false;
      document.querySelector('#thanks').hidden = true;
      service.value = card.dataset.service;
      setError(service, '');
      document.querySelector('#book').scrollIntoView({ behavior: 'smooth' });
    })
  );

  function setError(field, message) {
    const error = document.querySelector(`#${field.id}-error`);
    if (error) error.textContent = message;
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  phone.addEventListener('input', () => (phone.value = phone.value.replace(/[^\d ]/g, '')));
  required.forEach((f) => f.addEventListener('input', () => setError(f, '')));

  const problem = (f) => {
    const value = f.value.trim();
    if (!value) return 'Please fill in this field.';
    if (f.id === 'phone' && !/^0\d{9}$/.test(value.replace(/ /g, ''))) return 'Enter a 10-digit number starting with 0.';
    if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(value)) return 'Enter a valid email address.';
    return '';
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const checks = required.map((f) => [f, problem(f)]);
    checks.forEach(([f, message]) => setError(f, message));
    const bad = checks.find(([, message]) => message);
    if (bad) return bad[0].focus();

    const body = new FormData(form);
    const title = { booking: 'Booking request', quote: 'Onsite quote request', order: 'Package order request' }[kind];
    if (pack) { body.append('Package', pack.name); body.append('Order reference', reference); }
    const labels = { name: 'Name', phone: 'Phone', email: 'Email', area: 'Area', zone: 'Site', details: 'Scope', date: 'Preferred date', time: 'Preferred time', payment: 'Payment' };
    const lines = [...body].filter(([k, v]) => typeof v === 'string' && v.trim() && k !== 'service').map(([k, v]) => `${labels[k] || k}: ${v.trim()}`);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent([`Hi Makhonjwa, I need help with ${service.value}.`, title, ...lines].join('\n'))}`;
    const hasPhoto = fields.photo?.files.length > 0;

    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    let emailed = false;
    if (EMAIL_ENDPOINT) {
      body.append('_subject', `${title}: ${service.value}${reference ? ` (${reference})` : ''}`);
      try {
        const res = await fetch(EMAIL_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body, signal: AbortSignal.timeout(12000) });
        emailed = res.ok && String((await res.json()).success) === 'true';
      } catch { /* fall back to WhatsApp below */ }
    }
    button.disabled = false;

    // Only promise a call back when the request was actually accepted.
    document.querySelector('#thanks-text').textContent = emailed
      ? 'Thank you! Makhonjwa will call you back in 5 minutes.'
      : 'One more step: send your request on WhatsApp.';
    document.querySelector('#send-note').textContent = [
      reference && `Your order reference: ${reference}.`,
      !emailed && 'Tap the button below, then press Send, so we receive your details.',
      hasPhoto && 'Please also attach your photo or plan in the WhatsApp chat.',
    ].filter(Boolean).join(' ');
    document.querySelector('#thanks-wa').href = url;
    form.hidden = true;
    const thanks = document.querySelector('#thanks');
    thanks.hidden = false;
    thanks.focus();
  });
}
