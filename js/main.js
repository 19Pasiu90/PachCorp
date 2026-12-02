/* ==========================================================
 *  js/main.js — uruchamianie strony
 *
 *  Każda strona HTML ma w <body> dwa atrybuty:
 *
 *    data-page   "home" | "app" | "legal"
 *    data-app    id aplikacji z data/apps.js (dla "app" i "legal")
 *
 *  Na ich podstawie składamy nagłówek, treść i stopkę.
 *  Strony "legal" mają treść napisaną ręcznie w HTML — uzupełniamy tylko
 *  nagłówek i stopkę.
 * ========================================================== */

(function () {
    "use strict";

    // od tej chwili klasa .reveal może ukrywać elementy do czasu przewinięcia
    document.documentElement.classList.add("js");

    const { page, app: appId } = document.body.dataset;
    const main   = document.getElementById("main");
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");

    const site = window.SITE;
    const apps = window.APPS;
    const app  = apps.find((a) => a.id === appId);

    // nazwa bieżącego pliku, np. "spontan.html" (spacje w nazwach też działają)
    const here = decodeURIComponent(location.pathname.split("/").pop()) || "index.html";

    /* ---------- treść ---------- */

    if (page === "home") {
        main.innerHTML = Templates.homePage(site, apps);
    } else if (page === "app") {
        main.innerHTML = app
            ? Templates.appPage(app, site)
            : Templates.notFound(`Nie znaleziono aplikacji „${appId}”. Sprawdź atrybut data-app oraz plik data/apps.js.`);
    }

    // dokumenty prawne: ta sama animacja pojawiania się co reszta strony
    if (page === "legal") {
        main.querySelectorAll(".doc-card, .doc-toc, .hero-grid > *").forEach((el) => el.classList.add("reveal"));
    }

    /* ---------- nagłówek ---------- */

    const sections = Array.from(main.querySelectorAll("[data-nav]")).map((el) => ({
        id: el.id,
        label: el.dataset.nav
    }));

    const links = Templates.navLinks({ page, app, sections, here });

    header.innerHTML = Templates.header(
        page === "home" || !app
            ? { icon: site.logo, title: site.name, subtitle: "Mobile Development", links, here }
            : { icon: Templates.iconOf(app), title: site.name, subtitle: app.name, links, here }
    );

    /* ---------- stopka ---------- */

    footer.innerHTML = Templates.footer(site, apps);

    /* ---------- zachowania ---------- */

    Behaviors.init();
})();
