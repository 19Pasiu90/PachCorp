/* ==========================================================
 *  js/templates.js — szablony HTML
 *
 *  Czyste funkcje: dane wchodzą, tekst HTML wychodzi.
 *  Nic tu nie dotyka strony — składaniem zajmuje się main.js.
 *
 *    1. pomocnicze
 *    2. klocki wielokrotnego użytku (sekcja, karta, przycisk…)
 *    3. strona główna
 *    4. strona aplikacji / gry
 *    5. nagłówek i stopka
 * ========================================================== */

window.Templates = (function () {
    "use strict";

    /* ======================================================
     *  1. POMOCNICZE
     * ====================================================== */

    /** Zabezpiecza wartość wstawianą do atrybutu HTML. */
    const esc = (value) =>
        String(value ?? "").replace(/[&<>"']/g, (c) => (
            { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
        ));

    /** „[[tekst]]” → tekst wyróżniony kolorem. */
    const accent = (text) =>
        String(text).replace(/\[\[(.+?)\]\]/g, '<span class="accent">$1</span>');

    /** Zamienia tablicę na HTML: mapa(items, fn) */
    const each = (items, fn) => (items || []).map(fn).join("");

    /** Etykiety zależne od typu produktu. */
    const TYPES = {
        app:  { label: "Aplikacja", learnMore: "Poznaj aplikację", view: "Zobacz aplikację" },
        game: { label: "Gra",       learnMore: "Poznaj grę",       view: "Zobacz grę" }
    };

    const LEGAL_LABELS = {
        privacy:  "Polityka prywatności",
        security: "Centrum Bezpieczeństwa"
    };

    const typeOf  = (app) => TYPES[app.type] || TYPES.app;
    const pageOf  = (app) => app.page || `${app.id}.html`;
    const assetOf = (app, file) => `assets/apps/${app.id}/${file}`;
    const iconOf  = (app) => assetOf(app, "icon.png");

    /** Wstawia adres e-mail w miejsce znacznika {email}. */
    const withEmail = (text, site) => String(text).replace(/\{email\}/g, site.email);


    /* ======================================================
     *  2. KLOCKI WIELOKROTNEGO UŻYTKU
     * ====================================================== */

    const button = ({ label, href, style = "primary" }) =>
        `<a class="btn btn-${style}" href="${esc(href)}">${label}</a>`;

    const sectionTitle = ({ title, text }) => `
        <div class="section-title reveal">
            <h2>${title}</h2>
            ${text ? `<p>${text}</p>` : ""}
        </div>`;

    /**
     * Sekcja strony.
     *   id    — kotwica (#id)
     *   nav   — jeśli podane, sekcja trafia do menu pod tą nazwą
     */
    const section = ({ id, nav, title, text, body }) => `
        <section class="section"${id ? ` id="${esc(id)}"` : ""}${nav ? ` data-nav="${esc(nav)}"` : ""}>
            <div class="container">
                ${title ? sectionTitle({ title, text }) : ""}
                ${body}
            </div>
        </section>`;

    const featureCard = ({ icon, title, text }) => `
        <article class="feature-card reveal">
            <div class="feature-icon">${icon}</div>
            <h3>${title}</h3>
            <p>${text}</p>
        </article>`;

    const featureGrid = (cards) => `<div class="features">${each(cards, featureCard)}</div>`;

    /**
     * Kafelek statystyki: duży symbol + podpis.
     * Liczby i napisy (np. "100%") dostają gradient; ikony — zachowują swoje kolory.
     */
    const stat = ({ big, label, icon = false }) => `
        <div class="stat reveal">
            <h2${icon ? ' class="stat-icon"' : ""}>${big}</h2>
            <p>${label}</p>
        </div>`;

    /** Sekcja kontaktu — wspólna dla strony głównej i stron aplikacji. */
    const contactSection = ({ title, text, items, sideTitle, sideBody, sideButton }) =>
        section({
            id: "contact",
            nav: "Kontakt",
            title,
            text,
            body: `
                <div class="contact">
                    <div class="contact-card reveal">
                        ${each(items, (item) => `
                            <div class="contact-item">
                                <div class="contact-icon">${item.icon}</div>
                                <div>
                                    <h4>${item.label}</h4>
                                    <span>${item.value}</span>
                                </div>
                            </div>`)}
                    </div>
                    <div class="contact-card reveal">
                        <h3>${sideTitle}</h3>
                        ${sideBody}
                        ${sideButton ? button(sideButton) : ""}
                    </div>
                </div>`
        });

    const emailLink = (site) => `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;


    /* ======================================================
     *  3. STRONA GŁÓWNA
     * ====================================================== */

    function homeHero(site) {
        const h = site.home.hero;
        return `
        <section class="hero">
            <div class="container">
                <div class="hero-grid">
                    <div class="reveal">
                        <h1>${accent(h.title)}</h1>
                        <div class="hero-text">${each(h.text, (p) => `<p>${p}</p>`)}</div>
                        <div class="hero-buttons">
                            ${button(h.primaryButton)}
                            ${button({ ...h.secondaryButton, style: "outline" })}
                        </div>
                    </div>

                    <div class="hero-aside reveal">
                        <div class="phone float-slow">
                            <div class="phone-mockup">
                                <div class="phone-notch"></div>
                                <div class="phone-screen">
                                    <img src="${esc(h.phoneImage)}" alt="${esc(h.phoneAlt)}">
                                </div>
                            </div>
                        </div>
                        <img class="brand-mark" src="${esc(site.logo)}" alt="${esc(site.name)}">
                        <h2>${esc(site.name)}</h2>
                        <p>${h.tagline}</p>
                    </div>
                </div>
            </div>
        </section>`;
    }

    function productCard(app) {
        const t = typeOf(app);
        return `
            <article class="product-card reveal">
                <div class="product-image">
                    <img class="app-icon" src="${esc(iconOf(app))}" alt="Ikona ${esc(app.name)}" loading="lazy">
                </div>
                <div class="product-content">
                    <span class="badge badge--small">${t.label}</span>
                    <h3>${app.name}</h3>
                    <p>${app.summary}</p>
                    ${button({ label: t.learnMore, href: pageOf(app) })}
                </div>
            </article>`;
    }

    function comingSoonCard(soon) {
        return `
            <article class="product-card product-card--soon reveal">
                <div class="product-image">${soon.icon}</div>
                <div class="product-content">
                    <h3>${soon.title}</h3>
                    <p>${soon.text}</p>
                    ${button({ ...soon.button, style: "outline" })}
                </div>
            </article>`;
    }

    function homePage(site, apps) {
        const h = site.home;

        const about = section({
            id: "about", nav: "O nas",
            title: h.about.title, text: h.about.text,
            body: featureGrid(h.about.cards)
        });

        const products = section({
            id: "products", nav: "Produkty",
            title: h.products.title, text: h.products.text,
            body: `<div class="products">
                       ${each(apps, productCard)}
                       ${h.products.comingSoon ? comingSoonCard(h.products.comingSoon) : ""}
                   </div>`
        });

        const technology = section({
            id: "technology", nav: "Technologie",
            title: h.technology.title, text: h.technology.text,
            body: `<div class="tech-grid">
                       ${each(h.technology.items, (t) => `
                           <div class="tech reveal">
                               <div class="tech-icon">${t.icon}</div>
                               <span>${t.name}</span>
                           </div>`)}
                   </div>`
        });

        const philosophy = section({
            title: h.philosophy.title, text: h.philosophy.text,
            body: `<div class="stats">
                       ${each(h.philosophy.stats, (s) => stat({ big: s.value, label: s.text }))}
                   </div>`
        });

        const cta = section({
            body: `<div class="glass cta reveal">
                       <h2>${h.cta.title}</h2>
                       <p>${h.cta.text}</p>
                       <div class="cta-buttons">${each(h.cta.buttons, button)}</div>
                   </div>`
        });

        const contact = contactSection({
            title: h.contact.title,
            text:  h.contact.text,
            items: h.contact.items.map((i) => ({
                ...i,
                value: i.value === "{email}" ? emailLink(site) : i.value
            })),
            sideTitle: h.contact.sideTitle,
            sideBody: `<p>${h.contact.sideIntro}</p>
                       <ul>${each(h.contact.sideList, (li) => `<li>${li}</li>`)}</ul>`,
            sideButton: {
                ...h.contact.sideButton,
                href: withEmail(h.contact.sideButton.href, site)
            }
        });

        return homeHero(site) + about + products + technology + philosophy + cta + contact;
    }


    /* ======================================================
     *  4. STRONA APLIKACJI / GRY
     * ====================================================== */

    function appHero(app) {
        const t = typeOf(app);
        const h = app.hero;

        // przyciski prowadzą tylko do sekcji, które naprawdę istnieją
        const primaryTarget = app.features ? "#features" : "#about";

        return `
        <section class="hero">
            <div class="container">
                <div class="hero-grid">
                    <div class="reveal">
                        <span class="badge">${h.badge || `${t.label} • PachCorp`}</span>
                        <h1>${h.title.map(accent).join("<br>")}</h1>
                        <div class="hero-text"><p>${h.lead}</p></div>
                        <div class="hero-buttons">
                            ${app.playStoreUrl ? button({ label: "Pobierz z Google Play", href: app.playStoreUrl }) : ""}
                            ${button({
                                label: "Poznaj możliwości",
                                href: primaryTarget,
                                style: app.playStoreUrl ? "outline" : "primary"
                            })}
                            ${app.gallery ? button({ label: t.view, href: "#gallery", style: "outline" }) : ""}
                        </div>
                    </div>

                    <div class="hero-card float glow">
                        <img class="app-icon" src="${esc(iconOf(app))}" alt="Ikona ${esc(app.name)}">
                        <h2>${esc(app.name)}</h2>
                        <p>${h.card.text}</p>
                        <div class="stats">
                            ${each(h.card.highlights, (x) => stat({ big: x.icon, label: x.label, icon: true }))}
                        </div>
                    </div>
                </div>
            </div>
        </section>`;
    }

    function appAbout(app) {
        const a = app.about;
        return section({
            id: "about", nav: typeOf(app).label,
            title: a.title || `Czym jest ${app.name}?`,
            text: a.text,
            body: featureGrid(a.cards)
        });
    }

    function appGallery(app) {
        const g = app.gallery;
        return section({
            id: "gallery", nav: "Galeria",
            title: g.title || `Zobacz ${app.name}`,
            text: g.text,
            body: `<div class="gallery gallery--${g.layout || "portrait"}">
                       ${each(g.images, (img) => {
                           const src = assetOf(app, `screens/${img.file}`);
                           return `
                           <a class="gallery-card reveal" href="${esc(src)}" target="_blank" rel="noopener">
                               <img src="${esc(src)}" alt="${esc(img.alt)}" loading="lazy" decoding="async">
                           </a>`;
                       })}
                   </div>`
        });
    }

    function appFeatures(app) {
        const f = app.features;
        return section({
            id: "features", nav: "Funkcje",
            title: f.title || `Dlaczego ${app.name}?`,
            text: f.text,
            body: featureGrid(f.cards)
        });
    }

    function appPremium(app) {
        const p = app.premium;
        return section({
            id: "premium", nav: "Premium",
            title: p.title, text: p.text,
            body: `<div class="tiers">
                       ${each(p.tiers, (tier) => `
                           <article class="tier-card reveal${tier.featured ? " tier-card--featured" : ""}">
                               <h3>${tier.name}</h3>
                               <ul class="tier-list">
                                   ${each(tier.items, (item) => `<li><span>${tier.mark}</span>${item}</li>`)}
                               </ul>
                               ${tier.button ? button(tier.button) : ""}
                           </article>`)}
                   </div>`
        });
    }

    function appSteps(app) {
        const s = app.steps;
        return section({
            id: "how",
            title: s.title || `Jak działa ${app.name}?`,
            text: s.text,
            body: `<div class="timeline">
                       ${each(s.items, (item, i) => `
                           <div class="timeline-item reveal">
                               <div class="timeline-number">${i + 1}</div>
                               <div class="glass timeline-card">
                                   <h3>${item.icon} ${item.title}</h3>
                                   <p>${item.text}</p>
                               </div>
                           </div>`)}
                   </div>`
        });
    }

    function appRoadmap(app) {
        const r = app.roadmap;
        return section({
            title: r.title || "Rozwój aplikacji",
            text: r.text,
            body: `<div class="stats">${each(r.items, (x) => stat({ big: x.icon, label: x.label, icon: true }))}</div>`
        });
    }

    function appCta(app) {
        const c = app.cta;
        return section({
            body: `<div class="glass cta reveal">
                       <h2>${c.title}</h2>
                       <p>${c.text}</p>
                       <div class="cta-buttons">
                           ${app.gallery ? button({ label: "Galeria", href: "#gallery" }) : ""}
                           ${button({ label: "PachCorp", href: "index.html", style: "outline" })}
                       </div>
                   </div>`
        });
    }

    function appContact(app, site) {
        const c = app.contact || {};
        return contactSection({
            title: c.title || "Kontakt",
            text: c.text || `Masz pytania dotyczące ${app.name}? Napisz.`,
            items: [
                { icon: "📧", label: "Email",     value: emailLink(site) },
                { icon: "🌐", label: "Projekt",   value: esc(site.name) },
                { icon: "📱", label: "Platforma", value: esc(app.platform || "Android") }
            ],
            sideTitle: c.sideTitle || app.name,
            sideBody: c.sideText ? `<p>${c.sideText}</p>` : "",
            sideButton: app.legal && app.legal.privacy
                ? { label: LEGAL_LABELS.privacy, href: app.legal.privacy }
                : null
        });
    }

    /** Składa całą stronę aplikacji. Brak pola w danych = brak sekcji. */
    function appPage(app, site) {
        return [
            appHero(app),
            app.about    && appAbout(app),
            app.gallery  && appGallery(app),
            app.features && appFeatures(app),
            app.premium  && appPremium(app),
            app.steps    && appSteps(app),
            app.roadmap  && appRoadmap(app),
            app.cta      && appCta(app),
            appContact(app, site)
        ].filter(Boolean).join("");
    }

    function notFound(message) {
        return `
        <section class="hero hero--compact">
            <div class="container">
                <h1>Ups…</h1>
                <div class="hero-text"><p>${esc(message)}</p></div>
                ${button({ label: "← Strona główna", href: "index.html" })}
            </div>
        </section>`;
    }


    /* ======================================================
     *  5. NAGŁÓWEK I STOPKA
     * ====================================================== */

    /**
     * Ustala, jakie linki pokazać w menu.
     *   page     "home" | "app" | "legal"
     *   app      bieżąca aplikacja (dla "app" i "legal")
     *   sections sekcje z data-nav znalezione na stronie
     *   here     nazwa bieżącego pliku, np. "spontan.html"
     */
    function navLinks({ page, app, sections, here }) {
        const sectionLinks = sections.map((s) => ({ label: s.label, href: `#${s.id}` }));

        if (page === "home") return sectionLinks;

        const legal = (app && app.legal) || {};

        if (page === "app") {
            return [
                { label: "PachCorp", href: "index.html" },
                ...sectionLinks,
                ...(legal.security ? [{ label: LEGAL_LABELS.security, href: legal.security }] : [])
            ];
        }

        // strona dokumentu: link do drugiego dokumentu tej samej aplikacji
        const otherDoc = [legal.privacy, legal.security]
            .filter((href) => href && href !== here)
            .map((href) => ({
                label: href === legal.privacy ? LEGAL_LABELS.privacy : LEGAL_LABELS.security,
                href
            }));

        return [
            { label: "Strona główna", href: "index.html" },
            { label: app.name, href: pageOf(app) },
            ...sectionLinks,
            ...otherDoc
        ];
    }

    function header({ icon, title, subtitle, links, here }) {
        return `
        <div class="container">
            <nav class="nav" aria-label="Główna nawigacja">
                <a class="brand" href="index.html">
                    <img src="${esc(icon)}" alt="Logo ${esc(subtitle)}">
                    <div>
                        <div>${esc(title)}</div>
                        <small>${esc(subtitle)}</small>
                    </div>
                </a>

                <button class="nav-toggle" type="button" aria-label="Otwórz menu"
                        aria-expanded="false" aria-controls="nav-links">
                    <span></span><span></span><span></span>
                </button>

                <div class="nav-links" id="nav-links">
                    ${each(links, (l) =>
                        `<a href="${esc(l.href)}"${l.href === here ? ' aria-current="page"' : ""}>${esc(l.label)}</a>`)}
                </div>
            </nav>
        </div>`;
    }

    function footer(site, apps) {
        const docs = apps.flatMap((app) =>
            ["privacy", "security"]
                .filter((key) => app.legal && app.legal[key])
                .map((key) => ({ label: `${app.name} — ${LEGAL_LABELS[key]}`, href: app.legal[key] }))
        );

        return `
        <div class="container">
            <div class="footer-grid">
                <div>
                    <div class="footer-brand">
                        <img src="${esc(site.logo)}" alt="${esc(site.name)}">
                        <div>
                            <div class="footer-title">${esc(site.name)}</div>
                            <p>${site.slogan}</p>
                        </div>
                    </div>
                </div>

                <div class="footer-column">
                    <h4>Projekty</h4>
                    ${each(apps, (app) => `<a href="${esc(pageOf(app))}">${app.name}</a>`)}
                </div>

                <div class="footer-column">
                    <h4>Dokumenty</h4>
                    ${each(docs, (d) => `<a href="${esc(d.href)}">${d.label}</a>`)}
                </div>
            </div>

            <div class="copyright">
                © ${new Date().getFullYear()} ${esc(site.name)}. Wszystkie prawa zastrzeżone.
            </div>
        </div>`;
    }


    /* ====================================================== */

    return { homePage, appPage, notFound, navLinks, header, footer, iconOf };
})();
