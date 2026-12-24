import {
  ACADEMY_COURSES,
  ALL_BOOKING_OPTIONS,
  CHANNEL_LINKS,
  JOURNAL_POSTS,
  LOOKS,
  REVIEW_THEMES,
  SERVICE_GROUPS,
  STUDIO_INFO,
  UI_COPY,
  type JournalCategory,
  type Language,
  type LookCategory,
  type LookItem,
} from './data/studio';
import {
  buildWhatsAppBookingUrl,
  createSavedInquiry,
  filterJournalPosts,
  filterLooks,
  getNextIndex,
  hasBookingErrors,
  validateBooking,
  type SavedInquiry,
} from './utils/portfolio';

const STORAGE_KEY_INQUIRIES = 'jeevika_makeovers_inquiries_v1';
const STORAGE_KEY_LANG = 'jeevika_makeovers_lang_v1';

let lang: Language = loadInitialLang();
let lookFilter: LookCategory = 'all';
let journalFilter: JournalCategory = 'all';
let activeLookId: string | null = null;
let activePostId: string | null = null;
let savedInquiries: SavedInquiry[] = loadSavedInquiries();
let lastWhatsAppUrl: string | null = null;

function loadInitialLang(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_LANG);
    return stored === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

function saveLang(next: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY_LANG, next);
  } catch {
    // Ignore storage unavailability
  }
}

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INQUIRIES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 5);
  } catch {
    return [];
  }
}

function persistInquiries(items: SavedInquiry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(items.slice(0, 5)));
  } catch {
    // Ignore storage unavailability
  }
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createSafeImage(src: string, alt: string, fallbackTitle: string): HTMLElement {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', () => {
    const fallback = el('div', 'media-fallback');
    fallback.appendChild(el('span', 'media-fallback-title', fallbackTitle));
    fallback.appendChild(
      el(
        'span',
        'media-fallback-sub',
        lang === 'hi' ? 'जीविका मेकओवर · इंदौर' : 'Jeevika Makeovers · Indore'
      )
    );
    img.replaceWith(fallback);
  });
  return img;
}

function setText(id: string, text: string): void {
  const node = document.getElementById(id);
  if (node) node.textContent = text;
}

function renderStaticCopy(): void {
  document.documentElement.lang = lang;

  const skip = document.querySelector<HTMLAnchorElement>('.skip-link');
  if (skip) skip.textContent = UI_COPY.skipLink[lang];

  setText('brand-wordmark', lang === 'hi' ? STUDIO_INFO.brandHi : STUDIO_INFO.brandEn);
  setText('footer-brand', lang === 'hi' ? STUDIO_INFO.brandHi : STUDIO_INFO.brandEn);

  const navTargets: [string, keyof typeof UI_COPY.nav][] = [
    ['nav-portfolio', 'portfolio'],
    ['nav-services', 'services'],
    ['nav-journal', 'journal'],
    ['nav-academy', 'academy'],
    ['nav-reviews', 'reviews'],
    ['header-book-cta', 'bookCta'],
    ['mnav-portfolio', 'portfolio'],
    ['mnav-services', 'services'],
    ['mnav-journal', 'journal'],
    ['mnav-academy', 'academy'],
    ['mnav-reviews', 'reviews'],
    ['mobile-book-cta', 'bookCta'],
    ['fnav-portfolio', 'portfolio'],
    ['fnav-services', 'services'],
    ['fnav-journal', 'journal'],
    ['fnav-academy', 'academy'],
    ['fnav-reviews', 'reviews'],
  ];
  for (const [id, key] of navTargets) {
    setText(id, UI_COPY.nav[key][lang]);
  }

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
  });

  setText('hero-kicker', UI_COPY.hero.kicker[lang]);
  setText('hero-title', UI_COPY.hero.title[lang]);
  setText('hero-lead', UI_COPY.hero.lead[lang]);
  setText('hero-primary-cta', UI_COPY.hero.primaryCta[lang]);
  setText('hero-secondary-cta', UI_COPY.hero.secondaryCta[lang]);
  setText('hero-note', UI_COPY.hero.note[lang]);

  const heroImg = document.getElementById('hero-img') as HTMLImageElement | null;
  if (heroImg) {
    heroImg.alt =
      lang === 'hi'
        ? 'मांगलिया सड़क, इंदौर में जीविका मेकओवर का सिग्नेचर ब्राइडल मेकअप लुक'
        : 'Signature bridal makeover in crimson lehenga by Jeevika Makeovers, Indore';
  }

  const proofContainer = document.getElementById('proof-strip');
  if (proofContainer) {
    proofContainer.replaceChildren();
    for (const item of UI_COPY.proof) {
      const box = el('div', 'proof-item');
      const displayVal = typeof item.value === 'string' ? item.value : item.value[lang];
      box.appendChild(el('p', 'proof-value tabular', displayVal));
      box.appendChild(el('p', 'proof-label', item.label[lang]));
      proofContainer.appendChild(box);
    }
  }

  const ribbonTrack = document.getElementById('ribbon-track');
  if (ribbonTrack) {
    ribbonTrack.replaceChildren();
    for (let i = 0; i < 4; i++) {
      ribbonTrack.appendChild(el('span', undefined, UI_COPY.ribbon[lang]));
    }
  }

  setText('portfolio-kicker', UI_COPY.portfolio.kicker[lang]);
  setText('portfolio-title', UI_COPY.portfolio.title[lang]);
  setText('portfolio-lead', UI_COPY.portfolio.lead[lang]);

  setText('services-kicker', UI_COPY.services.kicker[lang]);
  setText('services-title', UI_COPY.services.title[lang]);
  setText('services-lead', UI_COPY.services.lead[lang]);

  setText('about-kicker', UI_COPY.about.kicker[lang]);
  setText('about-title', UI_COPY.about.title[lang]);
  setText('about-bio-1', UI_COPY.about.bio1[lang]);
  setText('about-bio-2', UI_COPY.about.bio2[lang]);
  setText('channels-note', UI_COPY.about.channelsNote[lang]);

  setText('journal-kicker', UI_COPY.journal.kicker[lang]);
  setText('journal-title', UI_COPY.journal.title[lang]);
  setText('journal-lead', UI_COPY.journal.lead[lang]);
  setText('journal-live-link', UI_COPY.journal.openBlogspot[lang]);

  setText('academy-kicker', UI_COPY.academy.kicker[lang]);
  setText('academy-title', UI_COPY.academy.title[lang]);
  setText('academy-lead', UI_COPY.academy.lead[lang]);

  setText('reviews-kicker', UI_COPY.reviews.kicker[lang]);
  setText('reviews-title', UI_COPY.reviews.title[lang]);
  setText('reviews-lead', UI_COPY.reviews.lead[lang]);
  setText(
    'rating-count-label',
    lang === 'hi' ? STUDIO_INFO.ratingCountLabelHi : STUDIO_INFO.ratingCountLabelEn
  );

  setText('booking-kicker', UI_COPY.booking.kicker[lang]);
  setText('booking-title', UI_COPY.booking.title[lang]);
  setText('booking-lead', UI_COPY.booking.lead[lang]);
  setText('label-address', UI_COPY.booking.addressLabel[lang]);
  setText('value-address', lang === 'hi' ? STUDIO_INFO.addressHi : STUDIO_INFO.addressEn);
  setText('label-phone', UI_COPY.booking.phoneLabel[lang]);
  setText('label-hours', UI_COPY.booking.hoursLabel[lang]);
  setText('value-hours', lang === 'hi' ? STUDIO_INFO.hoursHi : STUDIO_INFO.hoursEn);

  setText('flabel-name', UI_COPY.booking.form.name[lang]);
  setText('flabel-phone', UI_COPY.booking.form.phone[lang]);
  setText('flabel-service', UI_COPY.booking.form.service[lang]);
  setText('flabel-date', UI_COPY.booking.form.date[lang]);
  setText('flabel-notes', UI_COPY.booking.form.notes[lang]);
  setText('booking-submit-btn', UI_COPY.booking.form.submit[lang]);
  setText('booking-call-link', UI_COPY.booking.form.callDirect[lang]);
  setText('saved-inquiries-title', UI_COPY.booking.form.savedTitle[lang]);

  setText(
    'footer-copy-text',
    lang === 'hi'
      ? `© ${new Date().getFullYear()} जीविका मेकओवर · मांगलिया सड़क, इंदौर, मध्य प्रदेश 453771`
      : `© ${new Date().getFullYear()} Jeevika Makeovers · Manglaya Sadak, Indore, Madhya Pradesh 453771`
  );
  setText(
    'footer-copy-meta',
    lang === 'hi' ? 'जीविका शर्मा द्वारा संचालित' : 'Founded by Jeevika Sharma'
  );
}

function renderLookFilters(): void {
  const bar = document.getElementById('look-filters');
  if (!bar) return;
  bar.replaceChildren();
  const categories: LookCategory[] = ['all', 'bridal', 'party', 'festive', 'hair'];
  for (const cat of categories) {
    const btn = el('button', 'filter-btn', UI_COPY.portfolio.filters[cat][lang]);
    btn.type = 'button';
    btn.dataset.category = cat;
    btn.setAttribute('aria-pressed', cat === lookFilter ? 'true' : 'false');
    btn.addEventListener('click', () => {
      lookFilter = cat;
      renderLookFilters();
      renderLookbook();
    });
    bar.appendChild(btn);
  }
}

function renderLookbook(): void {
  const grid = document.getElementById('lookbook-grid');
  const count = document.getElementById('look-count');
  if (!grid) return;

  const filtered = filterLooks(LOOKS, lookFilter);
  if (count) {
    count.textContent = `${UI_COPY.portfolio.showing[lang]} ${filtered.length} ${UI_COPY.portfolio.of[lang]} ${LOOKS.length} ${UI_COPY.portfolio.looks[lang]}`;
  }

  grid.replaceChildren();

  if (filtered.length === 0) {
    grid.appendChild(
      el(
        'div',
        'empty-state',
        lang === 'hi' ? 'इस श्रेणी में कोई लुक उपलब्ध नहीं है।' : 'No looks available in this category.'
      )
    );
    return;
  }

  for (const look of filtered) {
    const layoutClass =
      lookFilter === 'all' && look.layout === 'wide'
        ? 'look-card is-wide'
        : lookFilter === 'all' && look.layout === 'tall'
          ? 'look-card is-tall'
          : 'look-card';

    const card = el('button', layoutClass);
    card.type = 'button';
    card.dataset.lookId = look.id;
    card.setAttribute('aria-label', `${look.title[lang]} — ${look.occasion[lang]}`);

    const frame = el('div', 'look-frame');
    if (look.image) {
      const img = createSafeImage(
        look.image,
        look.alt ? look.alt[lang] : look.title[lang],
        look.title[lang]
      );
      frame.appendChild(img);
    } else {
      const plate = el(
        'div',
        look.typoVariant === 'sand' ? 'look-typo-plate is-sand' : 'look-typo-plate'
      );
      plate.appendChild(el('span', 'plate-index tabular', `${look.plateIndex} · ${look.occasion[lang]}`));
      plate.appendChild(el('p', 'plate-quote', look.plateQuote ? look.plateQuote[lang] : look.summary[lang]));
      plate.appendChild(el('span', 'plate-detail', look.finish[lang]));
      frame.appendChild(plate);
    }

    const caption = el('div', 'look-caption');
    caption.appendChild(el('span', 'look-title', look.title[lang]));
    caption.appendChild(
      el('span', 'look-meta tabular', `${look.plateIndex} · ${look.occasion[lang]} · ${look.finish[lang]}`)
    );

    card.appendChild(frame);
    card.appendChild(caption);
    card.addEventListener('click', () => openLookLightbox(look.id));
    grid.appendChild(card);
  }
}

function renderServices(): void {
  const container = document.getElementById('services-layout');
  if (!container) return;
  container.replaceChildren();

  for (const group of SERVICE_GROUPS) {
    const col = el('div', 'service-group');
    col.appendChild(el('h3', 'service-group-title', group.title[lang]));
    col.appendChild(el('p', 'service-group-desc', group.subtitle[lang]));

    const list = el('div', 'service-list');
    for (const item of group.items) {
      const row = el('div', 'service-row');
      const left = el('div');
      left.appendChild(el('p', 'service-name', item.name[lang]));
      left.appendChild(el('p', 'service-desc', item.description[lang]));

      const right = el('div', 'service-right');
      right.appendChild(el('span', 'service-price tabular', item.price[lang]));
      const inquireBtn = el('button', 'service-inquire', UI_COPY.services.inquire[lang]);
      inquireBtn.type = 'button';
      inquireBtn.setAttribute('aria-label', `${UI_COPY.services.inquire[lang]}: ${item.name[lang]}`);
      inquireBtn.addEventListener('click', () => jumpToBooking(item.id));
      right.appendChild(inquireBtn);

      row.appendChild(left);
      row.appendChild(right);
      list.appendChild(row);
    }
    col.appendChild(list);
    container.appendChild(col);
  }
}

function renderChannels(): void {
  const container = document.getElementById('channels-block');
  if (!container) return;
  container.replaceChildren();

  for (const ch of CHANNEL_LINKS) {
    const row = el('a', 'channel-row');
    row.href = ch.href;
    row.target = '_blank';
    row.rel = 'noopener noreferrer';

    const left = el('div');
    left.appendChild(el('div', 'channel-name', `${ch.label[lang]} · ${ch.handle}`));
    left.appendChild(el('div', 'channel-detail', ch.detail[lang]));

    row.appendChild(left);
    row.appendChild(el('span', 'channel-arrow', lang === 'hi' ? 'खोलें ↗' : 'Visit ↗'));
    container.appendChild(row);
  }
}

function renderJournalFilters(): void {
  const bar = document.getElementById('journal-filters');
  if (!bar) return;
  bar.replaceChildren();
  const categories: JournalCategory[] = ['all', 'bridal', 'festive', 'academy'];
  for (const cat of categories) {
    const btn = el('button', 'filter-btn', UI_COPY.journal.filters[cat][lang]);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', cat === journalFilter ? 'true' : 'false');
    btn.addEventListener('click', () => {
      journalFilter = cat;
      renderJournalFilters();
      renderJournalList();
    });
    bar.appendChild(btn);
  }
}

function renderJournalList(): void {
  const list = document.getElementById('journal-list');
  if (!list) return;
  list.replaceChildren();

  const posts = filterJournalPosts(JOURNAL_POSTS, journalFilter);
  if (posts.length === 0) {
    list.appendChild(
      el(
        'div',
        'empty-state',
        lang === 'hi' ? 'इस विषय में कोई लेख उपलब्ध नहीं है।' : 'No journal notes found for this topic.'
      )
    );
    return;
  }

  for (const post of posts) {
    const row = el('button', 'journal-row');
    row.type = 'button';
    row.dataset.postId = post.id;

    const meta = el('span', 'journal-date tabular', `${post.dateLabel[lang]} · ${post.readTime[lang]}`);
    const body = el('div');
    body.appendChild(el('h3', 'journal-title', post.title[lang]));
    body.appendChild(el('p', 'journal-excerpt', post.excerpt[lang]));

    const action = el('span', 'journal-action', `${UI_COPY.journal.read[lang]} →`);

    row.appendChild(meta);
    row.appendChild(body);
    row.appendChild(action);
    row.addEventListener('click', () => openJournalDialog(post.id));
    list.appendChild(row);
  }
}

function renderAcademy(): void {
  const grid = document.getElementById('academy-grid');
  if (!grid) return;
  grid.replaceChildren();

  for (const course of ACADEMY_COURSES) {
    const item = el('article', 'academy-item');
    const top = el('div');
    top.appendChild(el('p', 'meta-line tabular', `${course.index} · ${course.duration[lang]}`));
    top.appendChild(el('h3', undefined, course.title[lang]));
    top.appendChild(el('p', undefined, course.description[lang]));

    const btn = el('button', 'btn-text', UI_COPY.academy.enroll[lang]);
    btn.type = 'button';
    btn.style.alignSelf = 'flex-start';
    btn.addEventListener('click', () => jumpToBooking(course.serviceId));

    item.appendChild(top);
    item.appendChild(btn);
    grid.appendChild(item);
  }
}

function renderReviews(): void {
  const container = document.getElementById('review-themes');
  if (!container) return;
  container.replaceChildren();

  for (const theme of REVIEW_THEMES) {
    const card = el('article', 'review-card');
    card.appendChild(el('h3', undefined, theme.title[lang]));
    card.appendChild(el('p', undefined, theme.body[lang]));
    card.appendChild(el('span', 'review-source', theme.source[lang]));
    container.appendChild(card);
  }
}

function renderBookingOptions(preserveValue?: string): void {
  const select = document.getElementById('booking-service') as HTMLSelectElement | null;
  if (!select) return;
  const current = preserveValue ?? select.value;
  select.replaceChildren();

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = lang === 'hi' ? 'सेवा या कोर्स चुनें…' : 'Select a service or course…';
  select.appendChild(placeholder);

  for (const opt of ALL_BOOKING_OPTIONS) {
    const o = document.createElement('option');
    o.value = opt.id;
    o.textContent = opt.label[lang];
    select.appendChild(o);
  }

  if (current) select.value = current;
}

function renderSavedInquiries(): void {
  const wrapper = document.getElementById('saved-inquiries');
  const list = document.getElementById('saved-inquiries-list');
  if (!wrapper || !list) return;

  if (savedInquiries.length === 0) {
    wrapper.hidden = true;
    return;
  }

  wrapper.hidden = false;
  list.replaceChildren();

  for (const item of savedInquiries) {
    const row = el('div', 'saved-inquiry-item');
    const summary = item.date ? `${item.name} · ${item.serviceLabel} · ${item.date}` : `${item.name} · ${item.serviceLabel}`;
    row.appendChild(el('span', undefined, summary));
    row.appendChild(el('span', 'tabular', `+91 ${item.phone}`));
    list.appendChild(row);
  }
}

function renderLightboxContent(look: LookItem): void {
  const media = document.getElementById('lightbox-media');
  const info = document.getElementById('lightbox-info');
  const titleEl = document.getElementById('lightbox-bar-title');
  if (!media || !info || !titleEl) return;

  titleEl.textContent = `${look.plateIndex} · ${look.occasion[lang]}`;
  media.replaceChildren();

  if (look.image) {
    media.appendChild(
      createSafeImage(
        look.image,
        look.alt ? look.alt[lang] : look.title[lang],
        look.title[lang]
      )
    );
  } else {
    const plate = el(
      'div',
      look.typoVariant === 'sand' ? 'look-typo-plate is-sand' : 'look-typo-plate'
    );
    plate.appendChild(el('span', 'plate-index tabular', `${look.plateIndex} · ${look.occasion[lang]}`));
    plate.appendChild(el('p', 'plate-quote', look.plateQuote ? look.plateQuote[lang] : look.summary[lang]));
    plate.appendChild(el('span', 'plate-detail', look.finish[lang]));
    media.appendChild(plate);
  }

  info.replaceChildren();
  const top = el('div');
  top.appendChild(el('p', 'meta-line', look.occasion[lang]));
  top.appendChild(el('h2', undefined, look.title[lang]));
  top.appendChild(el('p', undefined, look.summary[lang]));

  const specs = el('div', 'lightbox-specs');
  const finishRow = el('div', 'lightbox-spec-row');
  finishRow.appendChild(el('span', undefined, lang === 'hi' ? 'फ़िनिश' : 'Finish'));
  finishRow.appendChild(el('span', undefined, look.finish[lang]));
  const durRow = el('div', 'lightbox-spec-row');
  durRow.appendChild(el('span', undefined, lang === 'hi' ? 'अवधि' : 'Session'));
  durRow.appendChild(el('span', 'tabular', look.duration[lang]));
  specs.appendChild(finishRow);
  specs.appendChild(durRow);
  top.appendChild(specs);

  const actions = el('div', 'lightbox-nav');
  const bookBtn = el('button', 'btn btn-primary', UI_COPY.portfolio.bookThisLook[lang]);
  bookBtn.type = 'button';
  bookBtn.addEventListener('click', () => {
    const dialog = document.getElementById('look-dialog') as HTMLDialogElement | null;
    dialog?.close();
    jumpToBooking(look.serviceId);
  });

  const prevBtn = el('button', 'btn btn-outline', lang === 'hi' ? '← पिछला' : '← Previous');
  prevBtn.type = 'button';
  prevBtn.setAttribute('aria-label', lang === 'hi' ? 'पिछला लुक देखें' : 'View previous look');
  prevBtn.addEventListener('click', () => stepLightbox(-1));

  const nextBtn = el('button', 'btn btn-outline', lang === 'hi' ? 'अगला →' : 'Next →');
  nextBtn.type = 'button';
  nextBtn.setAttribute('aria-label', lang === 'hi' ? 'अगला लुक देखें' : 'View next look');
  nextBtn.addEventListener('click', () => stepLightbox(1));

  actions.appendChild(bookBtn);
  actions.appendChild(prevBtn);
  actions.appendChild(nextBtn);

  info.appendChild(top);
  info.appendChild(actions);
}

function openLookLightbox(id: string): void {
  const look = LOOKS.find((item) => item.id === id);
  const dialog = document.getElementById('look-dialog') as HTMLDialogElement | null;
  if (!look || !dialog) return;
  activeLookId = look.id;
  renderLightboxContent(look);
  if (!dialog.open) dialog.showModal();
}

function stepLightbox(delta: number): void {
  const visible = filterLooks(LOOKS, lookFilter);
  if (visible.length === 0 || !activeLookId) return;
  const idx = visible.findIndex((item) => item.id === activeLookId);
  const next = visible[getNextIndex(idx === -1 ? 0 : idx, visible.length, delta)];
  if (!next) return;
  activeLookId = next.id;
  renderLightboxContent(next);
}

function openJournalDialog(id: string): void {
  const post = JOURNAL_POSTS.find((item) => item.id === id);
  const dialog = document.getElementById('journal-dialog') as HTMLDialogElement | null;
  const barTitle = document.getElementById('journal-bar-title');
  const body = document.getElementById('journal-article-body');
  if (!post || !dialog || !barTitle || !body) return;

  activePostId = post.id;
  barTitle.textContent = `${post.dateLabel[lang]} · ${post.readTime[lang]}`;
  body.replaceChildren();
  body.appendChild(el('p', 'meta-line', 'jeevikamakeovers.blogspot.com'));
  body.appendChild(el('h2', undefined, post.title[lang]));

  for (const section of post.sections) {
    if (section.heading) {
      body.appendChild(el('h3', undefined, section.heading[lang]));
    }
    body.appendChild(el('p', undefined, section.body[lang]));
  }

  const note = el('div', 'article-source-note');
  const link = el(
    'a',
    'btn-text',
    lang === 'hi' ? 'मूल ब्लॉगस्पॉट संग्रह देखें ↗' : 'Open original Blogspot archive ↗'
  );
  link.href = post.sourceUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  note.appendChild(
    el(
      'p',
      undefined,
      lang === 'hi'
        ? 'यह लेख जीविका मेकओवर के ब्लॉगस्पॉट विषयों पर आधारित संक्षिप्त संपादन है।'
        : 'Compiled from the published topics and artist notes on Jeevika Makeovers’ Blogspot.'
    )
  );
  note.appendChild(link);
  body.appendChild(note);

  if (!dialog.open) dialog.showModal();
}

function jumpToBooking(serviceId: string): void {
  const select = document.getElementById('booking-service') as HTMLSelectElement | null;
  if (select && serviceId) {
    select.value = serviceId;
    select.setAttribute('aria-invalid', 'false');
    setText('err-service', '');
  }
  const section = document.getElementById('booking');
  section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const nameInput = document.getElementById('booking-name') as HTMLInputElement | null;
  setTimeout(() => nameInput?.focus({ preventScroll: true }), 350);
}

function wireBookingForm(): void {
  const form = document.getElementById('booking-form') as HTMLFormElement | null;
  if (!form) return;

  const nameInput = document.getElementById('booking-name') as HTMLInputElement;
  const phoneInput = document.getElementById('booking-phone') as HTMLInputElement;
  const serviceSelect = document.getElementById('booking-service') as HTMLSelectElement;
  const dateInput = document.getElementById('booking-date') as HTMLInputElement;
  const notesInput = document.getElementById('booking-notes') as HTMLTextAreaElement;
  const confirmation = document.getElementById('form-confirmation') as HTMLElement;
  const confirmTitle = document.getElementById('confirm-title') as HTMLElement;
  const confirmSummary = document.getElementById('confirm-summary') as HTMLElement;
  const whatsappLink = document.getElementById('confirm-whatsapp-link') as HTMLAnchorElement;

  const clearErrors = () => {
    setText('err-name', '');
    setText('err-phone', '');
    setText('err-service', '');
    nameInput.setAttribute('aria-invalid', 'false');
    phoneInput.setAttribute('aria-invalid', 'false');
    serviceSelect.setAttribute('aria-invalid', 'false');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const errors = validateBooking(
      {
        name: nameInput.value,
        phone: phoneInput.value,
        serviceId: serviceSelect.value,
      },
      lang
    );

    if (hasBookingErrors(errors)) {
      confirmation.hidden = true;
      if (errors.name) {
        setText('err-name', errors.name);
        nameInput.setAttribute('aria-invalid', 'true');
      }
      if (errors.phone) {
        setText('err-phone', errors.phone);
        phoneInput.setAttribute('aria-invalid', 'true');
      }
      if (errors.serviceId) {
        setText('err-service', errors.serviceId);
        serviceSelect.setAttribute('aria-invalid', 'true');
      }
      const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    const option = ALL_BOOKING_OPTIONS.find((item) => item.id === serviceSelect.value);
    const serviceLabel = option ? option.label[lang] : serviceSelect.value;

    const payload = {
      name: nameInput.value,
      phone: phoneInput.value,
      serviceId: serviceSelect.value,
      serviceLabel,
      date: dateInput.value,
      notes: notesInput.value,
    };

    lastWhatsAppUrl = buildWhatsAppBookingUrl(STUDIO_INFO.phoneRaw, payload, lang);
    const record = createSavedInquiry(payload);
    savedInquiries = [record, ...savedInquiries].slice(0, 5);
    persistInquiries(savedInquiries);
    renderSavedInquiries();

    confirmTitle.textContent =
      lang === 'hi' ? 'आपका बुकिंग अनुरोध तैयार है' : 'Your booking inquiry is ready';
    confirmSummary.textContent =
      lang === 'hi'
        ? `${record.name} जी, "${record.serviceLabel}" के लिए अनुरोध सेव हो गया है। सीधे स्टूडियो को भेजने के लिए नीचे व्हाट्सऐप बटन चुनें।`
        : `${record.name}, your inquiry for "${record.serviceLabel}" has been saved. Use WhatsApp below to send it directly to the studio.`;
    whatsappLink.textContent = UI_COPY.booking.form.whatsappBtn[lang];
    whatsappLink.href = lastWhatsAppUrl;
    confirmation.hidden = false;
    form.reset();
    renderBookingOptions('');
    confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function renderAll(): void {
  renderStaticCopy();
  renderLookFilters();
  renderLookbook();
  renderServices();
  renderChannels();
  renderJournalFilters();
  renderJournalList();
  renderAcademy();
  renderReviews();
  renderBookingOptions();
  renderSavedInquiries();

  if (activeLookId) {
    const openLook = LOOKS.find((item) => item.id === activeLookId);
    const dialog = document.getElementById('look-dialog') as HTMLDialogElement | null;
    if (openLook && dialog?.open) renderLightboxContent(openLook);
  }
  if (activePostId) {
    const dialog = document.getElementById('journal-dialog') as HTMLDialogElement | null;
    if (dialog?.open) openJournalDialog(activePostId);
  }
}

function wireChrome(): void {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header) {
    window.addEventListener(
      'scroll',
      () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      },
      { passive: true }
    );
  }

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next: Language = btn.dataset.lang === 'hi' ? 'hi' : 'en';
      if (next === lang) return;
      lang = next;
      saveLang(lang);
      renderAll();
    });
  });

  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const lookDialog = document.getElementById('look-dialog') as HTMLDialogElement | null;
  const journalDialog = document.getElementById('journal-dialog') as HTMLDialogElement | null;

  document.getElementById('look-dialog-close')?.addEventListener('click', () => {
    lookDialog?.close();
  });
  document.getElementById('journal-dialog-close')?.addEventListener('click', () => {
    journalDialog?.close();
  });

  lookDialog?.addEventListener('click', (event) => {
    if (event.target === lookDialog) lookDialog.close();
  });
  journalDialog?.addEventListener('click', (event) => {
    if (event.target === journalDialog) journalDialog.close();
  });
  lookDialog?.addEventListener('close', () => {
    activeLookId = null;
  });
  journalDialog?.addEventListener('close', () => {
    activePostId = null;
  });

  document.addEventListener('keydown', (event) => {
    if (lookDialog?.open) {
      if (event.key === 'ArrowRight') stepLightbox(1);
      if (event.key === 'ArrowLeft') stepLightbox(-1);
    }
  });

  document.querySelectorAll<HTMLImageElement>('img[data-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      const fallback = el('div', 'media-fallback');
      fallback.appendChild(el('span', 'media-fallback-title', img.dataset.fallback || 'Jeevika Makeovers'));
      fallback.appendChild(el('span', 'media-fallback-sub', 'Manglaya Sadak · Indore'));
      img.replaceWith(fallback);
    });
  });

  // Update date input minimum to today safely
  const dateInput = document.getElementById('booking-date') as HTMLInputElement | null;
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  wireChrome();
  wireBookingForm();
  renderAll();
});
