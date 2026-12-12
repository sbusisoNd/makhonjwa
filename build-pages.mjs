import fs from 'node:fs';
import { common, services, packages, company, social, siteUrl } from './content/data.mjs';

const TEL = 'tel:+27823803973';
const WA = 'https://wa.me/27823803973';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const home = fs.readFileSync('content/home.html', 'utf8');
const phoneIcon = home.match(/<a class="sticky"[^>]*>(<svg.*?<\/svg>)/s)[1];
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3a9 9 0 0 0-7.8 13.500L3 21l4.600-1.200A9 9 0 1 0 12 3z"/><path fill="currentColor" d="M9 7.500c-.8.500-1.200 1.500-.8 2.700 1 2.800 3 4.800 5.800 5.800 1.200.4 2.200 0 2.700-.8l.2-1.100-2.300-1.100-1 1.100c-1.600-.7-2.800-1.900-3.500-3.500l1.100-1-1.100-2.300z"/></svg>';

const quoteUrl = (key, value) => `/book-a-job/?${key}=${encodeURIComponent(value)}`;
const wa = (label, service, cls = 'btn green') => `<a class="${cls}" href="${WA}" data-whatsapp${service ? ` data-topic="${esc(service)}"` : ''} target="_blank" rel="noopener">${label}</a>`;
const list = (items, cls) => `<ul class="${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const faqList = (faqs) => faqs.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
const packCard = (id) => `<article class="pack" id="${id}"><h3>${esc(packages[id].name)}</h3>${list(packages[id].items, 'ticks')}<p class="price">${esc(packages[id].price || 'Price on Quotation')}</p><a class="btn orange" href="/checkout/?package=${id}">Request this package</a></article>`;

function header(active) {
  const links = [['Home', '/'], ['Services', '/services/'], ['About', '/#about'], ['Projects', '/projects/'], ['Contact', '/contact/'], ['FAQ', '/faq/']];
  return `<header class="header">
      <a class="logo" href="/"><img src="/logo.png" alt="Makhonjwa Services - We are ready to help you" width="834" height="238"></a>
      <nav aria-label="Main">${links.map(([t, h]) => `<a${t === active ? ' class="active" aria-current="page"' : ''} href="${h}">${t}</a>`).join('')}</nav>
      <a class="btn orange call-now" href="${TEL}" data-call>Call Now</a>
    </header>
    <a class="emergency" href="${TEL}" data-call>${phoneIcon}<span><b>EMERGENCY?&nbsp; Call 082 380 3973</b> — We answer in 5 minutes.</span></a>`;
}
const socials = Object.entries(social).filter(([, url]) => url).map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${name}</a>`).join('');
const companyBlock = `<b>${company.name}</b><p>Reg: ${company.reg}</p><p>${company.area}</p><a href="${TEL}" data-call>082 380 3973</a><a href="mailto:${company.email}">${company.email}</a>`;
const footer = `<footer class="footer">
      <div><img class="footer-logo" src="/logo.png" alt="Makhonjwa Services" width="834" height="238">${companyBlock}${socials}</div>
      <div><b>Services</b>${services.map((s) => `<a href="/services/${s.slug}/">${esc(s.name)}</a>`).join('')}</div>
      <div><b>Help</b><a href="/book-a-job/">Request an Onsite Quote</a><a href="/shop/">Shop packages</a><a href="/faq/">FAQ</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms &amp; Conditions</a><a href="/refunds/">Refund Policy</a>${wa('WhatsApp us', '', '')}</div>
    </footer>`;
const urgent = 'URGENT CALL-OUT REQUEST: [Client Name] — [Suburb/Address] — [Emergency Description]';
const waText = (text, label, cls) => `<a class="${cls}" href="${WA}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">${label}</a>`;
const terms = 'After-hours and emergency call-out fees are confirmed on the phone before we dispatch.';
const schema = JSON.stringify({ '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: company.name, telephone: '+27823803973', email: company.email, address: { '@type': 'PostalAddress', addressLocality: 'Barberton', addressRegion: 'Mpumalanga', addressCountry: 'ZA' }, areaServed: ['Barberton', 'Mbombela', 'Nelspruit', 'Mpumalanga'] });

function page(path, { title, description, active, body }) {
  const html = `<!doctype html>
<html lang="en-ZA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <link rel="icon" type="image/png" href="/favicon.png">
  <meta name="theme-color" content="#02385e">
  <meta name="description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Makhonjwa Services">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${siteUrl}/og.jpg">
  <script type="application/ld+json">${schema}</script>
</head>
<body>
  <div class="page" id="home">
    ${header(active)}
    ${body}
    ${footer}
  </div>
  <details class="wa-widget"><summary aria-label="WhatsApp us">${waIcon}</summary><div>
    ${waText('Hi Makhonjwa, I would like to request an onsite quote.', 'Request an Onsite Quote', '')}
    ${waText('Hi Makhonjwa, I would like to enquire about a package: ', 'Enquire About a Package', '')}
    ${waText(urgent, 'Emergency Call-Out', '')}</div></details>
  <div class="actionbar"><a class="sticky" href="${TEL}" data-call>${phoneIcon}Emergency Help</a>${waText(urgent, 'Urgent WhatsApp', 'urgent-wa')}</div>
  <div class="toast" role="status" hidden>Calling Makhonjwa...</div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
`;
  fs.mkdirSync(path || '.', { recursive: true });
  fs.writeFileSync(`${path ? path + '/' : ''}index.html`, html);
}

const field = (id, label, control) => `<div class="field"><label for="${id}">${label}</label>${control}<p class="error" id="${id}-error"></p></div>`;
const options = (items) => items.map((i) => `<option>${esc(i)}</option>`).join('');
const input = (id, label, attrs = '', required = true) => field(id, label, `<input id="${id}" name="${id}" ${attrs}${required ? ' data-required' : ''} aria-describedby="${id}-error">`);
const area2 = (id, label) => field(id, label, `<textarea id="${id}" name="${id}" rows="4" data-required aria-describedby="${id}-error"></textarea>`);
const select = (id, label, first, items, required = true) => field(id, label, `<select id="${id}" name="${id}"${required ? ' data-required' : ''} aria-describedby="${id}-error"><option value="">${first}</option>${options(items)}</select>`);
const basics = input('name', 'Full Name', 'autocomplete="name"') + input('phone', 'Phone / WhatsApp Number', 'type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="e.g. 082 380 3973" maxlength="12"');
const serviceSelect = select('service', 'Service', 'Choose a service', services.map((s) => s.name));
const consent = '<p class="small">We use your details only to handle your request. See our <a class="text-link" href="/privacy/">Privacy Policy</a>.</p>';
const form = ({ kind = 'booking', fields = basics + serviceSelect + input('area', 'Area', 'autocomplete="address-level2"'), button = 'Submit', waLabel = 'WhatsApp Us Instead' } = {}) => `<form id="booking-form" data-kind="${kind}" novalidate>
          ${fields}
          ${consent}
          <button class="btn orange" type="submit">${button}</button>
        </form>
        <div id="thanks" hidden tabindex="-1">
          <p id="thanks-text"></p>
          <p class="note" id="send-note"></p>
          <a class="btn green" id="thanks-wa" href="${WA}" target="_blank" rel="noopener">${waLabel}</a>
        </div>`;
const quoteFields = basics
  + input('email', 'Email Address', 'type="email" autocomplete="email"')
  + input('area', 'Physical Address / Suburb', 'autocomplete="street-address"')
  + serviceSelect
  + area2('details', 'Project Scope Description')
  + input('photo', 'Site Photo / Plan (optional)', 'type="file" accept="image/*,.pdf"', false)
  + input('date', 'Preferred Site Visit Date', 'type="date"', false)
  + input('time', 'Preferred Time', 'type="time"', false);
const bankBox = `<div class="bank"><h2>EFT Banking Details</h2><dl>${company.bank.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}<dt>Your reference</dt><dd id="order-ref">Shown when you choose a package</dd></dl><p>Jobs over R5,000: pay a 50% deposit before work starts and the balance when the job is done. Other jobs: pay when the job is done. Final price is on your quotation.</p></div>`;

const homeBody = home.match(/<main>(.*)<\/main>/s)[1];
const chips = `<div class="all-services"><p>See exactly what is included:</p>${services.map((s) => `<a href="/services/${s.slug}/">${esc(s.name)}</a>`).join('')}</div>`;
const strip = `<section class="know"><h2>Before You Book - Good To Know</h2><ul>${['Free Phone Quotes (Call-Out Fee For On-Site Quotes)', 'We Bring Tools &amp; Materials', 'You Get An Invoice + Guarantee', 'Pay After Job Done (Over R5,000: 50% Deposit First) - EFT / Card / Cash'].map((t) => `<li>${t}</li>`).join('')}</ul></section>`;
const featured = ['ac-12000'];
const homeExtras = `<section class="home-block"><h2>Featured Installation Packages</h2><p>We supply and install aircons from 9,000 to 32,000 BTU.</p><div class="packs">${featured.map(packCard).join('')}</div><p><a class="text-link" href="/shop/">See all packages</a></p></section>
      <section class="home-block" id="about"><h2>About</h2><p>Makhonjwa Services (Pty) Ltd is a multi-trade contracting, property maintenance and handyman company based in Barberton, Mpumalanga, founded and operated by Mzwandile Charles Nkosi. Serving residential, commercial and local institutional clients across Barberton and wider Mpumalanga, the business operates with a team of workers.</p></section>
      <section class="home-block"><h2>Why Choose Makhonjwa Services</h2><div class="packs"><div class="pack"><h3>Licensed Workmanship</h3><p>Qualified work, with an invoice and guarantee.</p></div><div class="pack"><h3>One Contractor, Many Trades</h3><p>Plumbing, electrical, aircon, building, steel and more.</p></div><div class="pack"><h3>Transparent Pricing</h3><p>You get a quotation and approve it before we start.</p></div></div></section>
      <section class="home-block"><h2>Completed Work</h2><p><a class="text-link" href="/projects/">View our project gallery</a></p></section>`;
const patched = homeBody
  .replace(/(<div class="cards">.*?<\/div>)(\s*<\/section>)/s, `$1\n        ${chips}$2\n\n      ${strip}`)
  .replace(/<form id="booking-form".*<\/a>\s*<\/div>/s, form())
  .replace(/(<section class="booking")/, () => `${homeExtras}\n\n      <section class="booking"`)
  .replaceAll('./', '/');
page('', { title: 'Makhonjwa Services | Plumbers in Barberton', description: 'Plumbing, electrical, aircon, building and more in Barberton. Call 082 380 3973.', active: 'Home', body: `<main>${patched}</main>` });

const icons = {
  'general-maintenance-repair': '<path d="M14.5 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9M4 4l3 1 4 4-2 2-4-4z"/>',
  'electrical': '<path d="M13 2 4 14h7l-1 8 10-12h-7z"/>',
  'aircon-hvac': '<rect x="2" y="4" width="20" height="9" rx="2"/><path d="M6 9.500h12M7 16c0 2-1 2-1 4M12 16v4M17 16c0 2 1 2 1 4"/>',
  'carpentry': '<path d="m14 4 6 6-3 3-6-6zM13 9 3 19l2 2L15 11"/>',
  'painting': '<rect x="4" y="3" width="14" height="6" rx="1"/><path d="M18 6h3v6h-9v3M11 15h2v6h-2z"/>',
  'welding': '<path d="m3 21 8-8M14 3v4M21 10h-4M19 5l-3 3M18 15l-3-2M9 6l2 3"/>',
  'gate-garage-automation': '<path d="M3 21V6m18 15V6M3 9h18M3 18h18M7 9v9M12 9v9M17 9v9"/>',
  'building-civil-steel': '<path d="M3 21h18M4 21V9l8-6 8 6v12M4 13h16M4 17h16M9 13v4M15 9v4M15 17v4"/>',
  'jojo-tank-water-systems': '<path d="M6 7c0-2 12-2 12 0v13H6zM6 11h12M6 15.500h12M10 5.500V3h4v2.500M18 18h3v3"/>',
};
const picture = (s) => {
  const file = [`photos/${s.slug}.jpg`, s.slug === 'plumbing' ? 'hero-plumbing.jpg' : ''].find((f) => f && fs.existsSync(`public/${f}`));
  return file
    ? `<img class="s-photo" src="/${file}" alt="${esc(s.name)} work">`
    : `<div class="s-photo placeholder" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${icons[s.slug]}</svg></div>`;
};

for (const s of services) {
  const steps = [
    ['Request a Quote', 'Form, WhatsApp or call 082 380 3973.'],
    ['We Visit & Quote Onsite', 'Quotes over the phone are free. A call-out fee applies for on-site quotes.'],
    ['You Approve - We Do The Job', 'We bring tools. You approve materials. Jobs over R5,000 need a 50% deposit first.'],
    ['You Check & Pay', 'EFT, card via PayFast or cash. Invoice and guarantee given.'],
  ];
  page(`services/${s.slug}`, {
    title: `${s.name} in Barberton | Makhonjwa Services`, description: s.what, active: 'Services',
    body: `<main class="inner">
      <section class="s-hero"><div><h1>${esc(s.name)}</h1><p>${esc(s.what)}</p>
        <div class="row"><a class="btn orange" href="${quoteUrl('service', s.name)}">Request an Onsite Quote</a><a class="btn red" href="${TEL}" data-call>Emergency Call-Out - 082 380 3973</a></div><p class="terms">${terms} ${waText(urgent, 'Send urgent WhatsApp', '')}</p></div>${picture(s)}</section>
      <section><h2>What's Included</h2>${list(s.included, 'ticks two')}<p class="book-this"><a class="btn orange" href="${quoteUrl('service', s.name)}">Book This Service</a></p></section>
      <section class="alt"><h2>What's Not Included / What Costs Extra</h2>${list([...s.excluded, ...common.notIncluded], 'extras')}</section>
      <section><h2>How It Works</h2><ol class="steps">${steps.map(([t, d]) => `<li><b>${esc(t)}</b><span>${d}</span></li>`).join('')}</ol></section>
      <section class="alt"><h2>What To Expect</h2><div class="expect">
        <div><h3>How long it takes</h3>${list(s.times, 'plain')}<p class="small">Estimates only. Your quote confirms the timing.</p></div>
        <div><h3>What to prepare</h3>${list(s.prepare, 'plain')}</div>
        <div><h3>Do you need to be home?</h3><p>${esc(s.home)}</p></div>
        <div><h3>Guarantee</h3><p>${esc(s.guarantee ? common[s.guarantee] : common.guarantee)}</p></div></div></section>
      <section><h2>Frequently Asked Questions</h2>${faqList(s.faqs)}</section>
      <section class="alt"><h2>Related Packages</h2><div class="packs">${s.packages.length ? s.packages.map(packCard).join('') : `<article class="pack"><h3>Custom ${esc(s.name)} Quotation</h3><p>This work is quoted to your measurements and site. No fixed package yet.</p><p class="price">Price on Quotation</p><a class="btn orange" href="${quoteUrl('service', s.name)}">Request an Onsite Quote</a></article>`}</div>
        <div class="cta"><p>Not sure what you need? Send us a photo on WhatsApp and we will tell you.</p><div class="row">${wa('WhatsApp Us', s.name)}<a class="btn orange" href="${quoteUrl('service', s.name)}">Request an Onsite Quote</a></div></div></section>
    </main>`,
  });
}

page('services', { title: 'Our Services | Makhonjwa Services', description: 'All services offered by Makhonjwa Services in Barberton.', active: 'Services', body: `<main class="inner"><section><h1>Our Services</h1><div class="packs">${services.map((s) => `<a class="pack link" href="/services/${s.slug}/"><h3>${esc(s.name)}</h3><p>${esc(s.what)}</p><b>See what's included →</b></a>`).join('')}</div></section></main>` });

page('faq', { title: 'FAQ | Makhonjwa Services', description: 'Answers to common questions before you book.', active: 'FAQ', body: `<main class="inner"><section><h1>Frequently Asked Questions</h1>
      <label for="faq-search" class="sr">Search your question</label><input id="faq-search" type="search" placeholder="Search your question...">
      <p id="faq-none" role="status" hidden>No matching question. ${wa('Ask us on WhatsApp', '', 'text-link')}</p>
      ${services.map((s) => `<div class="faq-group" data-trade="${esc(s.name)}"><h2><a href="/services/${s.slug}/">${esc(s.name)}</a></h2>${faqList(s.faqs)}</div>`).join('')}</section></main>` });

const categories = [...new Set(Object.values(packages).map((p) => p.category))];
page('shop', { title: 'Aircon, JoJo Tank, Gate Motor & Geyser Packages | Makhonjwa Services', description: 'Supply and install packages in Barberton and Mbombela. Price on quotation.', body: `<main class="inner"><section><h1>Shop Packages</h1><p>Choose a package and we confirm the price on your quotation.</p>${categories.map((c) => `<h2 class="cat">${esc(c)}</h2><div class="packs">${Object.keys(packages).filter((id) => packages[id].category === c).map(packCard).join('')}</div>`).join('')}</section></main>` });

const checkoutFields = basics
  + input('email', 'Email Address', 'type="email" autocomplete="email"')
  + input('area', 'Installation Address / Suburb', 'autocomplete="street-address"')
  + select('zone', 'Where is the installation site?', 'Choose your area', ['Barberton / Mbombela (standard transport)', 'Other Mpumalanga town (custom travel rate applies)'])
  + '<input type="hidden" id="service" name="service"><div id="pack-options"></div>'
  + select('payment', 'Payment Method', 'Choose how you will pay', ['EFT (bank transfer)', 'Cash', 'Card (ask us for a card option)']);
page('checkout', { title: 'Checkout | Makhonjwa Services', description: 'Request a package quotation.', body: `<main class="inner"><section><h1>Checkout</h1>
      <div id="chosen" class="summary" hidden></div>
      <p id="no-package">No package selected. <a class="text-link" href="/shop/">Choose one in the shop</a>.</p>
      <p>No payment is taken on this website.</p>
      <div id="order" hidden>${form({ kind: 'order', fields: checkoutFields, button: 'Send Order Request', waLabel: 'Send Order via WhatsApp' })}${bankBox}</div></section></main>
      <script type="application/json" id="package-data">${JSON.stringify(packages)}</script>` });

page('book-a-job', { title: 'Request an Onsite Quote | Makhonjwa Services', description: 'Request an onsite quote in Barberton.', body: `<main class="inner"><section><h1>Request an Onsite Quote</h1><p>Quotes over the phone are free. A call-out fee applies for on-site quotes.</p>${form({ kind: 'quote', fields: quoteFields, button: 'Submit Quote Request', waLabel: 'Send Quote Request via WhatsApp' })}</section></main>` });

page('contact', { title: 'Contact Makhonjwa Services | Barberton', description: 'Phone, WhatsApp, email and service area.', active: 'Contact', body: `<main class="inner"><section><h1>Contact Us</h1><div class="packs">
      <div class="pack contact">${companyBlock}${socials}</div>
      <div class="pack"><h3>Quotes</h3><p>Quotes over the phone are free. A call-out fee applies for on-site quotes.</p><a class="btn orange" href="/book-a-job/">Request an Onsite Quote</a>${wa('WhatsApp Us', '')}</div>
      <div class="pack"><h3>Emergency Call-Out</h3><p>${terms}</p><a class="btn red" href="${TEL}" data-call>Call 082 380 3973</a>${waText(urgent, 'Urgent WhatsApp', 'btn green')}</div></div></section>
      <section><iframe class="map" title="Map of Barberton, Mpumalanga" src="https://www.google.com/maps?q=Barberton,+Mpumalanga&output=embed" loading="lazy"></iframe></section></main>` });

const photos = fs.existsSync('public/projects') ? fs.readdirSync('public/projects').filter((f) => /\.(jpe?g|png|webp)$/i.test(f)) : [];
page('projects', { title: 'Completed Work | Makhonjwa Services', description: 'Project photos from Makhonjwa Services.', active: 'Projects', body: `<main class="inner"><section><h1>Completed Work</h1>${photos.length
  ? `<div class="packs">${photos.map((f) => `<img class="project" src="/projects/${encodeURIComponent(f)}" alt="${esc(f.replace(/\.\w+$/, '').replace(/-/g, ' '))}" loading="lazy">`).join('')}</div>`
  : '<p>Project photos are coming soon. Ask us on WhatsApp to see recent work.</p>'}<div class="row center">${wa('WhatsApp Us', '')}${socials}</div></section></main>` });

const legal = (path, title, parts) => page(path, { title: `${title} | Makhonjwa Services`, description: title, body: `<main class="inner"><section class="legal"><h1>${title}</h1>${parts.map(([h, t]) => `<h2>${h}</h2><p>${t}</p>`).join('')}<h2>Contact</h2><p>${company.name}, registration ${company.reg}. ${company.area} Phone 082 380 3973. Email ${company.email}.</p></section></main>` });
legal('privacy', 'Privacy Policy', [
  ['What we collect', 'Details you send us: name, phone number, email, address, job description, photos or plans, and preferred visit times.'],
  ['Why we use it', 'To contact you, quote, do the work, invoice and keep business records, in line with the Protection of Personal Information Act (POPIA).'],
  ['Who receives it', 'Our team. Website forms are delivered to our email by FormSubmit (formsubmit.co), and WhatsApp messages are handled by WhatsApp. The map on our Contact page is provided by Google. These services may process data outside South Africa. We do not sell your information.'],
  ['Your rights', 'You may ask to see, correct or delete your information, or object to its use, by emailing us. You may also complain to the Information Regulator (South Africa).'],
]);
legal('terms', 'Terms & Conditions', [
  ['Quotations', 'Prices are confirmed on your written quotation. Work starts once you approve it. Sending a request on this website is not a confirmed order.'],
  ['Materials and extras', 'Materials are quoted separately unless a package says Supply &amp; Install. Extra work is quoted and approved before it is done.'],
  ['Travel and call-outs', 'Travel outside Barberton / Mbombela has a custom rate confirmed before dispatch. ' + terms],
  ['Payment and guarantee', 'Jobs over R5,000 need a 50% deposit before work starts, with the balance due when the job is done. Other jobs are paid when done. You can pay by EFT, card or cash. You receive an invoice and the guarantee terms for your job.'],
]);
legal('refunds', 'Refund Policy', [
  ['Problems with our work', 'Contact us as soon as you notice a problem. We will inspect it and, where it is covered, repair or redo it.'],
  ['Products and cancellations', 'Refunds, returns and cancellations are handled according to your quotation and your rights under the Consumer Protection Act and, for online transactions, the Electronic Communications and Transactions Act.'],
  ['How to ask', 'Email or phone us with your invoice number and a description or photo of the problem.'],
]);