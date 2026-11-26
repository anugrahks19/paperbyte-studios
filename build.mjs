import { cp, mkdir, writeFile } from 'node:fs/promises';
import { collections, site, tiers } from './catalog.mjs';

const brand = 'Paperbyte Studios';
const output = new URL('./dist/', import.meta.url);
const checkout = (id) => `https://www.creem.io/product/${id}`;
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const email = escape(site.support);
const mailLink = `<a href="mailto:${email}">${email}</a>`;
const wordmark = `<span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>${brand}</span>`;

function page(title, description, content, pageClass = '') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#faf9f6">
  <meta name="p:domain_verify" content="a983ade414975d50671a4690d592cd04"/>
  <title>${escape(title)}</title>
  <link rel="stylesheet" href="/styles.css">
  ${pageClass ? '' : '<script src="/site.js" defer></script>'}
</head>
<body class="${pageClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="wordmark" href="/">${wordmark}</a>
      <nav aria-label="Main navigation">
        <a href="/#collections">Collections</a>
        <a href="/#how-it-works">How it works</a>
        <a class="header-support" href="/#support">Support <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>
  ${content}
  <footer class="site-footer" id="support">
    <div class="wrap">
      <div class="footer-main">
        <div><a class="wordmark" href="/">${wordmark}</a><p>Digital planners, workbooks, and journals.</p></div>
        <div class="footer-contact"><strong>Customer support</strong>${mailLink}</div>
      </div>
      <div class="footer-bottom">
        <span>© 2026–2027 ${brand}</span>
        <nav aria-label="Policies"><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms of Service</a></nav>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

function collectionCard(collection) {
  const { id, name, tone, formats, intro, art, offers } = collection;
  return `<article class="collection-card ${tone}" id="${id}" aria-labelledby="${id}-title">
    <a class="collection-art" href="/assets/${art.back}" data-preview="${id}-preview" aria-label="Preview pages from ${escape(name)}">
      <img class="sheet sheet-back" src="/assets/${art.back}" loading="lazy" alt="">
      <img class="sheet sheet-front" src="/assets/${art.front}" loading="lazy" alt="">
      <span class="preview-label" aria-hidden="true">Preview pages <span>↗</span></span>
    </a>
    <div class="card-intro">
      <p class="eyebrow">${formats}</p>
      <h3 id="${id}-title">${escape(name)}</h3>
      <p>${escape(intro)}</p>
    </div>
    <ul class="offer-list" aria-label="${escape(name)} editions">
      ${offers.map((offer, i) => {
        const tier = tiers[i];
        return `<li class="offer">
          <div class="offer-heading"><span class="tier">${tier.label}</span><span class="price">${tier.price} <small>${tier.detail}</small></span></div>
          <h4>${escape(offer.name)}</h4>
          <p>${escape(offer.summary)}</p>
          <a class="offer-link" aria-label="${tier.action}, ${escape(offer.name)}, on Creem" href="${checkout(offer.creem)}">${tier.action} <span aria-hidden="true">↗</span></a>
        </li>`;
      }).join('\n')}
    </ul>
    <dialog class="preview-dialog" id="${id}-preview" aria-labelledby="${id}-preview-title">
      <div class="dialog-header"><h2 id="${id}-preview-title">${escape(name)} preview</h2><form method="dialog"><button autofocus type="submit">Close</button></form></div>
      <div class="preview-grid">
        <figure><img src="/assets/${art.front}" loading="lazy" alt="${escape(name)} Core cover"><figcaption>Core edition cover</figcaption></figure>
        <figure><img src="/assets/${art.back}" loading="lazy" alt="${escape(name)} Core sample page"><figcaption>Sample page from the Core edition</figcaption></figure>
      </div>
    </dialog>
  </article>`;
}

const home = page(`${brand} | Digital planners, budget tools & reading journals`,
  'Downloadable planners, Excel budget workbooks, and reading journals. Explore free samplers, Core editions, and complete bundles.',
  `<main id="main">
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Digital stationery studio</p>
        <h1 id="hero-title">Make room for <em>what matters.</em></h1>
        <p class="hero-description">Planners to untangle your week, workbooks to give your money a plan, and journals for the books you want to remember.</p>
        <div class="hero-actions"><a class="button" href="#collections">Browse collections <span aria-hidden="true">↓</span></a><a class="quiet-link" href="#how-it-works">How downloads work</a></div>
      </div>
      <figure class="hero-figure">
        <div class="hero-art" aria-hidden="true">
          <img class="hero-sheet hero-sheet-first" src="/assets/budget-month.webp" alt="" fetchpriority="high">
          <img class="hero-sheet hero-sheet-second" src="/assets/reading-cover.webp" alt="" fetchpriority="high">
          <img class="hero-sheet hero-sheet-third" src="/assets/adhd-cover.webp" alt="" fetchpriority="high">
        </div>
        <figcaption><span>From the 2027 collections</span><span>Real pages from our templates</span></figcaption>
      </figure>
    </section>
    <section class="collections-section wrap" id="collections" aria-labelledby="collections-title">
      <div class="section-heading"><h2 id="collections-title">Find your collection.</h2><p>Start with a freebie, get the Core edition, or pick a Bundle for the full set of tools.</p></div>
      <div class="collection-grid">${collections.map(collectionCard).join('\n')}</div>
    </section>
    <section class="shop-guide" id="how-it-works" aria-labelledby="guide-title">
      <div class="wrap guide-grid">
        <div><h2 id="guide-title">From checkout<br>to your desk.</h2><p>${site.checkoutLive ? 'Choose an edition above to open its secure Creem checkout.' : 'The catalog is open for browsing. Checkout will open after Creem approves the store.'}</p></div>
        <ol class="guide-steps">
          <li><span aria-hidden="true">01</span><div><h3>Choose your edition</h3><p>Freebies are $0. Core starts at $10 USD and Bundle starts at $25 USD. Paid products are one-time, pay-what-you-want purchases.</p></div></li>
          <li><span aria-hidden="true">02</span><div><h3>Download your ZIP</h3><p>After checkout, Creem provides access to your files. Unzip the package and open the included Start Here guide.</p></div></li>
          <li><span aria-hidden="true">03</span><div><h3>Use it your way</h3><p>Print with US Letter paper, annotate PDFs on a tablet, or open the included Excel and Notion files where available.</p></div></li>
        </ol>
      </div>
    </section>
  </main>`);

function policy(title, sections) {
  return page(`${title} | ${brand}`, `${title} for ${brand} and its downloadable products.`,
    `<main class="policy wrap" id="main">
      <a href="/" class="quiet-link">← Back to collections</a>
      <h1>${title}</h1>
      <p class="policy-date">Updated ${escape(site.policyDate)}</p>
      ${sections.map(([heading, body]) => `<section><h2>${heading}</h2><p>${body}</p></section>`).join('\n')}
    </main>`, 'policy-page');
}

const privacy = policy('Privacy Policy', [
  ['Who we are', 'Paperbyte Studios operates this catalog for downloadable planners, budgeting workbooks, and journals. For privacy questions, contact ' + mailLink + '.'],
  ['Site visits', 'This catalog has no account registration, contact forms, or advertising or analytics scripts. Our hosting provider, Vercel, may process technical request information such as IP addresses and browser information to serve and secure the site. See the <a href="https://vercel.com/legal/privacy-policy">Vercel Privacy Policy</a>.'],
  ['Orders and checkout', 'Product links open Creem, our merchant of record. Creem collects and processes order and payment information under its <a href="https://www.creem.io/privacy">Privacy Notice</a>. Paperbyte Studios may receive order information, such as a buyer’s email and the product purchased, to help provide downloads and support. This catalog does not collect payment details.'],
  ['Email and support', 'If you contact us by email, we use the email address and the information you share to answer your request. We may retain support and order records as needed to resolve issues and meet applicable obligations. Please avoid sending payment card details by email.'],
  ['Privacy requests', 'You can email us at ' + mailLink + ' to ask about information Paperbyte Studios holds about you or to make a privacy request. For payment information that Creem handles, use the contact information in its Privacy Notice.'],
]);

const terms = policy('Terms of Service', [
  ['Products and pricing', 'Paperbyte Studios provides downloadable digital products for personal use. The product listing shows what is included and the price or minimum price in USD. Paid editions are one-time purchases. Creem acts as merchant of record and its <a href="https://www.creem.io/buyer-terms">Buyer Terms</a> apply to checkout.'],
  ['Delivery and compatibility', 'Creem provides access to the download after checkout. Files arrive in a ZIP archive with setup instructions. Check the product listing for formats and software requirements before ordering. For download issues, contact ' + mailLink + ' with your order reference.'],
  ['Personal-use license', 'You may use and print the files for your own personal use. The files and their contents may not be resold, publicly shared, or redistributed. © 2026–2027 Paperbyte Studios.'],
  ['Refunds and consumer rights', 'If there is a problem with your order, email ' + mailLink + ' or use the support details on your Creem receipt. Creem processes eligible refunds under its Buyer Terms and applicable law. These terms do not limit any mandatory consumer rights.'],
  ['Use of templates', 'The templates are designed for personal organization, recordkeeping, and reading. Budget workbooks are planning tools and do not provide financial advice.'],
]);

await mkdir(output, { recursive: true });
for (const [path, html] of Object.entries({ 'index.html': home, 'privacy/index.html': privacy, 'terms/index.html': terms })) {
  const destination = new URL(path, output);
  await mkdir(new URL('./', destination), { recursive: true });
  await writeFile(destination, html);
}
for (const name of ['assets', 'styles.css', 'site.js']) {
  await cp(new URL(name, import.meta.url), new URL(name, output), { recursive: true });
}
console.log(`Built ${collections.length} collections and ${collections.flatMap((collection) => collection.offers).length} product links.`);
