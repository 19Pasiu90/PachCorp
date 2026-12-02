/* ==========================================================
 *  js/behaviors.js — zachowania strony (bez generowania treści)
 *
 *    • cień nagłówka po przewinięciu
 *    • menu na telefonach
 *    • pojawianie się elementów przy przewijaniu
 *    • podświetlanie aktualnej sekcji w menu
 * ========================================================== */

window.Behaviors = (function () {
    "use strict";

    const $  = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    /** Nagłówek dostaje klasę .is-scrolled, gdy użytkownik zjedzie w dół. */
    function headerOnScroll() {
        const header = $("#site-header");
        const update = () => header.classList.toggle("is-scrolled", window.scrollY > 40);

        update();
        window.addEventListener("scroll", update, { passive: true });
    }

    /** Rozwijane menu (widoczne tylko na wąskich ekranach). */
    function mobileMenu() {
        const toggle = $(".nav-toggle");
        const links  = $("#nav-links");
        if (!toggle || !links) return;

        const setOpen = (open) => {
            links.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
        };

        toggle.addEventListener("click", () => setOpen(!links.classList.contains("is-open")));
        links.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    }

    /** Elementy z klasą .reveal wsuwają się, gdy pojawią się na ekranie. */
    function revealOnScroll() {
        const items = $$(".reveal");

        if (!("IntersectionObserver" in window)) {
            items.forEach((el) => el.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

        items.forEach((el) => observer.observe(el));
    }

    /** Podświetla w menu link do sekcji, która jest akurat na środku ekranu. */
    function highlightCurrentSection() {
        const targets = $$("[data-nav]");
        const links = new Map(
            $$('.nav-links a[href^="#"]').map((a) => [a.getAttribute("href").slice(1), a])
        );
        if (!targets.length || !links.size || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((a) => a.classList.remove("active"));
                const active = links.get(entry.target.id);
                if (active) active.classList.add("active");
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        targets.forEach((el) => observer.observe(el));
    }

    return {
        init() {
            headerOnScroll();
            mobileMenu();
            revealOnScroll();
            highlightCurrentSection();
        }
    };
})();
