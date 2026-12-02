/* ==========================================================
 *  data/site.js — dane firmy i treść strony głównej
 *
 *  To jedyne miejsce, w którym edytujesz teksty strony głównej.
 *  Pola tekstowe mogą zawierać proste HTML (np. <strong>).
 *  Fragment w [[podwójnych nawiasach]] zostanie wyróżniony kolorem.
 *
 *  Lista produktów na stronie głównej budowana jest automatycznie
 *  z pliku data/apps.js — tutaj jej nie dotykasz.
 * ========================================================== */

window.SITE = {
    name: "PachCorp",
    slogan: "Tworzymy aplikacje,<br>które łączą ludzi.",
    email: "iloveyouuncleg@gmail.com",
    logo: "assets/brand/pachcorp-square.png",

    home: {
        hero: {
            title: "Tworzymy [[nowoczesne]] aplikacje, które łączą ludzi.",
            text: [
                "PachCorp to niezależne studio tworzące nowoczesne aplikacje mobilne oraz projekty, których celem jest łączenie ludzi z technologią.",
                "Projektujemy szybkie, intuicyjne, wydajne i bezpieczne rozwiązania."
            ],
            primaryButton:   { label: "Poznaj Spontan",  href: "spontan.html" },
            secondaryButton: { label: "Nasze projekty",  href: "#products" },
            phoneImage: "assets/apps/spontan/hero.png",
            phoneAlt:   "Ekran logowania aplikacji Spontan",
            tagline:    "Budujemy aplikacje, które są szybkie, przejrzyste i przyjemne w użytkowaniu."
        },

        about: {
            title: "Kim jesteśmy?",
            text:  "Nie jesteśmy wielką korporacją. Skupiamy się na tworzeniu dopieszczonych aplikacji, które rozwiązują konkretne problemy użytkowników.",
            cards: [
                { icon: "📱", title: "Android First", text: "Projektujemy aplikacje od początku z myślą o urządzeniach mobilnych." },
                { icon: "⚡", title: "Wydajność",     text: "Lekki kod, wysoka płynność, minimalne zużycie zasobów." },
                { icon: "🔒", title: "Bezpieczeństwo", text: "Prywatność użytkownika jest jednym z najważniejszych elementów każdego projektu." }
            ]
        },

        products: {
            title: "Nasze Produkty",
            text:  "Każdy projekt tworzony przez PachCorp powstaje z naciskiem na prostotę, wydajność oraz wygodę użytkownika.",
            // karta na końcu listy; ustaw na null, aby ją ukryć
            comingSoon: {
                icon:  "🚀",
                title: "Kolejne projekty",
                text:  "PachCorp stale rozwija kolejne pomysły i rozwiązania. To miejsce będzie stopniowo uzupełniane o nowe aplikacje, gry, narzędzia oraz usługi.",
                button: { label: "Bądź na bieżąco", href: "#contact" }
            }
        },

        technology: {
            title: "Technologie",
            text:  "Budujemy aplikacje wykorzystując sprawdzone i nowoczesne rozwiązania.",
            items: [
                { icon: "🤖", name: "Android" },
                { icon: "🔥", name: "Firebase" },
                { icon: "🗺️", name: "Google Maps" },
                { icon: "🎨", name: "Jetpack Compose" },
                { icon: "💙", name: "Kotlin" },
                { icon: "💳", name: "Google Play Billing" }
            ]
        },

        philosophy: {
            title: "Nasza filozofia",
            text:  "Nie tworzymy aplikacji dla samego pisania kodu. Tworzymy rozwiązania, z których sami chcielibyśmy korzystać.",
            stats: [
                { value: "100%", text: "Zaangażowania w każdy projekt." },
                { value: "∞",    text: "Pomysłów na kolejne rozwiązania." },
                { value: "24/7", text: "Rozwój, testowanie i udoskonalanie." },
                { value: "1",    text: "Cel — tworzyć aplikacje, które naprawdę mają sens." }
            ]
        },

        cta: {
            title: "Dołącz do rozwoju PachCorp",
            text:  "Spontan to dopiero początek. PachCorp rozwija kolejne pomysły, których celem jest tworzenie intuicyjnych, bezpiecznych i nowoczesnych aplikacji mobilnych.",
            buttons: [
                { label: "Nasze projekty", href: "#products" },
                { label: "Kontakt",        href: "#contact", style: "outline" }
            ]
        },

        contact: {
            title: "Kontakt",
            text:  "Masz pytania dotyczące aplikacji, współpracy lub projektu PachCorp? Napisz do nas.",
            items: [
                { icon: "📧", label: "E-mail",    value: "{email}" },
                { icon: "📱", label: "Android",   value: "Projektowanie aplikacji mobilnych" },
                { icon: "🛡️", label: "Prywatność", value: "Bezpieczeństwo użytkowników jest naszym priorytetem." }
            ],
            sideTitle: "PachCorp",
            sideIntro: "Tworzymy nowoczesne aplikacje mobilne z naciskiem na:",
            sideList: [
                "wydajność",
                "intuicyjny interfejs",
                "bezpieczeństwo danych",
                "nowoczesny wygląd",
                "stabilność działania",
                "ciągły rozwój produktów"
            ],
            sideButton: { label: "Napisz do nas", href: "mailto:{email}" }
        }
    }
};
