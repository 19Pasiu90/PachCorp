/* ==========================================================
 *  data/apps.js — KATALOG APLIKACJI I GIER PachCorp
 *
 *  Każdy wpis w tablicy poniżej = jedna aplikacja lub gra.
 *  Z tych danych automatycznie powstają:
 *    • karta produktu na stronie głównej,
 *    • cała strona aplikacji (np. spontan.html),
 *    • wpisy w stopce.
 *
 *  JAK DODAĆ NOWĄ APLIKACJĘ — patrz README.md (3 kroki).
 *
 *  ────────────────────────────────────────────────────────
 *  POLA WPISU (✱ = wymagane, reszta opcjonalna)
 *  ────────────────────────────────────────────────────────
 *  id ✱        np. "skijump" — nazwa folderu w assets/apps/ i domyślna
 *              nazwa strony (skijump.html). Same małe litery i cyfry.
 *  type ✱      "app" albo "game" (zmienia etykiety: Aplikacja / Gra)
 *  name ✱      nazwa wyświetlana
 *  summary ✱   opis na karcie na stronie głównej
 *  platform    domyślnie "Android"
 *  playStoreUrl  link do Google Play; gdy podany, w hero pojawia się przycisk
 *  legal       { privacy: "plik.html", security: "plik.html" } — dokumenty
 *
 *  hero ✱      { badge?, title: ["linia", "linia", "[[akcent]]"], lead,
 *                card: { text, highlights: [{icon, label}] } }
 *  about       { title?, text, cards: [{icon, title, text}] }        ← 3 karty
 *  gallery     { title?, text, layout: "portrait" | "landscape",
 *                images: [{ file: "1.jpg", alt: "opis" }] }
 *  features    { title?, text, cards: [{icon, title, text}] }        ← 3 lub 6 kart
 *  premium     { title, text, tiers: [{name, mark, items[], featured?, button?}] }
 *  steps       { title?, text, items: [{icon, title, text}] }
 *  roadmap     { title?, text, items: [{icon, label}] }
 *  cta         { title, text }
 *  contact     { text, sideTitle, sideText }
 *
 *  Każda sekcja jest opcjonalna — brak pola = brak sekcji na stronie.
 *  Pole `title` ma sensowną wartość domyślną (np. „Czym jest {name}?”).
 *
 *  GRAFIKI (konwencja nazw — nic nie podajesz w danych):
 *    assets/apps/<id>/icon.png          ikona aplikacji (kwadrat)
 *    assets/apps/<id>/screens/<file>    zrzuty ekranu z pola gallery.images
 * ========================================================== */

window.APPS = [

    /* ======================================================
     *  SPONTAN
     * ====================================================== */
    {
        id: "spontan",
        type: "app",
        name: "Spontan",
        summary: "Aplikacja społecznościowa umożliwiająca błyskawiczne organizowanie spontanicznych spotkań i wydarzeń w okolicy. Twórz wydarzenia, poznawaj nowych ludzi, rozmawiaj na czacie i spotykaj się w świecie rzeczywistym.",
        platform: "Android",
        legal: {
            privacy:  "Spontan policy privacy.html",
            security: "SpontanSecurityCenter.html"
        },

        hero: {
            badge: "NOWOŚĆ • PachCorp",
            title: ["Spotykaj ludzi.", "Twórz wydarzenia.", "Żyj [[Spontanicznie.]]"],
            lead:  "Spontan to aplikacja mobilna, która pozwala w kilka sekund utworzyć wydarzenie, zaprosić osoby z okolicy i rozpocząć rozmowę na wbudowanym czacie. Bez zbędnych formalności. Po prostu... Spontan.",
            card: {
                text: "Nowoczesna aplikacja społecznościowa stworzona przez <strong>PachCorp</strong>",
                highlights: [
                    { icon: "📍", label: "Mapa wydarzeń" },
                    { icon: "💬", label: "Live Chat" }
                ]
            }
        },

        about: {
            text: "Nie planuj tygodniami. Nie twórz skomplikowanych wydarzeń. Uruchom aplikację, utwórz wydarzenie, poczekaj chwilę i spotkaj ludzi, którzy są naprawdę blisko Ciebie.",
            cards: [
                { icon: "📍", title: "Mapa wydarzeń",    text: "Przeglądaj aktywne wydarzenia na nowoczesnej mapie i dołącz jednym kliknięciem." },
                { icon: "⚡", title: "Kilka sekund",     text: "Utworzenie nowego wydarzenia zajmuje dosłownie chwilę." },
                { icon: "🌍", title: "Ludzie w pobliżu", text: "Wydarzenia wyświetlane są w oparciu o Twoją lokalizację." }
            ]
        },

        gallery: {
            text: "Interfejs zaprojektowany z myślą o prostocie, szybkości i wygodzie użytkownika.",
            layout: "portrait",
            images: [
                { file: "1.jpg", alt: "Tworzenie nowego spontana: tytuł, ikona, czas rozpoczęcia i czas trwania" },
                { file: "2.jpg", alt: "Czat wydarzenia z listą uczestników" },
                { file: "3.jpg", alt: "Szczegóły wydarzenia na mapie" },
                { file: "4.jpg", alt: "Menu aplikacji: mapa, profil, ustawienia" }
            ]
        },

        features: {
            text: "Aplikacja została zaprojektowana od podstaw tak, aby organizowanie spotkań było szybkie, intuicyjne i przyjemne.",
            cards: [
                { icon: "🗺️", title: "Mapa na żywo",           text: "Przeglądaj wydarzenia w czasie rzeczywistym. Nowe spotkania pojawiają się natychmiast na mapie." },
                { icon: "💬", title: "Czat wydarzeń",           text: "Każde wydarzenie posiada własny czat, dzięki któremu uczestnicy mogą komunikować się bez opuszczania aplikacji." },
                { icon: "📍", title: "Lokalizacja",             text: "Wydarzenia wyświetlane są na podstawie aktualnej lokalizacji użytkownika. Bez zbędnego wyszukiwania." },
                { icon: "⏱️", title: "Automatyczne wygaszanie", text: "Spotkania nie zalegają na mapie. Po określonym czasie wydarzenia usuwane są automatycznie." },
                { icon: "🎯", title: "Prostota",                text: "Minimum kliknięć. Maksimum możliwości. Cały interfejs został zaprojektowany tak, aby nie rozpraszał." },
                { icon: "🔒", title: "Bezpieczeństwo",          text: "Logowanie, komunikacja i dane użytkowników chronione są z wykorzystaniem nowoczesnych usług Google." }
            ]
        },

        premium: {
            title: "Spontan Premium",
            text:  "Jeszcze więcej możliwości dla najbardziej aktywnych użytkowników.",
            tiers: [
                {
                    name: "Darmowa wersja",
                    mark: "✔",
                    items: ["3 wydarzenia dziennie", "Mapa wydarzeń", "Dołączanie do wydarzeń", "Czat", "Profil użytkownika"]
                },
                {
                    name: "Premium",
                    mark: "⭐",
                    featured: true,
                    items: ["10 wydarzeń dziennie", "Wszystkie funkcje wersji Free", "Dowolna godzina startu i zakończenia", "Wsparcie projektu PachCorp"],
                    button: { label: "Dowiedz się więcej", href: "#contact" }
                }
            ]
        },

        steps: {
            text: "Od pomysłu do spotkania. Cały proces zajmuje mniej niż minutę.",
            items: [
                { icon: "📍", title: "Utwórz wydarzenie",  text: "Wybierz lokalizację, czas trwania i krótki opis. Kilka kliknięć i gotowe." },
                { icon: "🌍", title: "Pojaw się na mapie", text: "Twoje wydarzenie natychmiast pojawia się u osób znajdujących się w pobliżu." },
                { icon: "💬", title: "Rozmawiaj",          text: "Każde wydarzenie posiada własny czat, dzięki któremu uczestnicy mogą ustalić szczegóły." },
                { icon: "🎉", title: "Spotkajcie się",     text: "To już wszystko. Bez zbędnych formalności. Po prostu spotkanie." }
            ]
        },

        roadmap: {
            text: "Spontan jest stale rozwijany. To dopiero początek.",
            items: [
                { icon: "✔",  label: "Mapa wydarzeń" },
                { icon: "✔",  label: "Live Chat" },
                { icon: "🚧", label: "Nowe funkcje w przygotowaniu" },
                { icon: "∞",  label: "Dalszy rozwój projektu" }
            ]
        },

        cta: {
            title: "Poznaj nowy sposób organizowania spotkań.",
            text:  "Spontan został stworzony dla osób, które chcą działać tu i teraz. Bez planowania, bez skomplikowanych wydarzeń, bez zbędnych ekranów."
        },

        contact: {
            text: "Masz pytania lub pomysł, który może ulepszyć Spontan? Napisz.",
            sideTitle: "Spontan",
            sideText:  "Tworzymy aplikację, która ma zachęcać do spotkań w prawdziwym świecie."
        }
    },


    /* ======================================================
     *  KOLEKCJONER
     * ====================================================== */
    {
        id: "kolekcjoner",
        type: "app",
        name: "Kolekcjoner",
        summary: "Aplikacja do scalania obrazów w jeden zbiór. Wybierz pliki z wbudowanego menedżera, zaznacz je i połącz jednym przyciskiem.",
        platform: "Android",

        hero: {
            title: ["Wybierz obrazy.", "Zaznacz punkty.", "[[Scal w jeden zbiór.]]"],
            lead:  "Kolekcjoner to aplikacja na Androida, która pozwala wybrać obrazy z pamięci telefonu i scalić je w jeden zbiór. Wbudowany menedżer plików, układ w kolumnach i zaznaczanie punktów — wszystko w jednym miejscu.",
            card: {
                text: "Aplikacja do scalania obrazów stworzona przez <strong>PachCorp</strong>",
                highlights: [
                    { icon: "📁", label: "Menedżer plików" },
                    { icon: "✏️", label: "Scalanie & Markup" }
                ]
            }
        },

        about: {
            text: "Masz wiele obrazów, które chcesz zebrać w jednym miejscu? Kolekcjoner łączy je w jeden zbiór, a przy okazji pozwala zaznaczyć na nim wybrane punkty.",
            cards: [
                { icon: "📁", title: "Menedżer plików", text: "Przeglądaj foldery w telefonie i zaznaczaj obrazy do scalenia — pojedynczo albo wszystkie naraz." },
                { icon: "🧩", title: "Scalanie",        text: "Połącz zaznaczone obrazy w jeden zbiór jednym przyciskiem." },
                { icon: "✏️", title: "Markup",          text: "Zaznaczaj punkty na scalonym obrazie w wybranym kolorze." }
            ]
        },

        gallery: {
            text: "Dwie zakładki, jedno zadanie. Prosty interfejs bez zbędnych elementów.",
            layout: "portrait",
            images: [
                { file: "1.jpg", alt: "Zakładka Menedżer plików z listą obrazów do scalenia" },
                { file: "2.jpg", alt: "Zakładka Scalanie & Markup z wyborem kolumn i koloru" },
                { file: "3.jpg", alt: "Zakładka Scalanie & Markup z podglądem scalonych dwóch plików" }
            ]
        },

        features: {
            text: "Aplikacja robi jedno zadanie i robi je bez zbędnych kroków.",
            cards: [
                { icon: "📁", title: "Wbudowany menedżer",    text: "Wybieraj obrazy bezpośrednio z menedżera plików w aplikacji i zaznaczaj od razu całą listę." },
                { icon: "🧱", title: "Układ w kolumnach",     text: "Ustaw liczbę kolumn, w jakich obrazy zostaną ułożone w gotowym zbiorze." },
                { icon: "🎨", title: "Kolory znaczników",     text: "Sześć kolorów do wyboru: czerwony, żółty, zielony, niebieski, biały i czarny." },
                { icon: "↩️", title: "Cofnij i wyczyść",      text: "Pomyłka? Cofnij ostatnią zmianę albo wyczyść wszystko i zacznij od nowa." },
                { icon: "💾", title: "Scal i zapisz",         text: "Gotowy zbiór zapisujesz jednym przyciskiem." },
                { icon: "🗂️", title: "Nazwa i zbiór nadrzędny", text: "Nazwij swój zbiór i, jeśli chcesz, przypisz go do zbioru nadrzędnego." }
            ]
        },

        steps: {
            title: "Jak to działa?",
            text:  "Od wyboru plików do zapisanego zbioru — cztery kroki.",
            items: [
                { icon: "📁", title: "Wybierz obrazy",    text: "Otwórz Menedżer plików i zaznacz obrazy, które chcesz połączyć." },
                { icon: "🧩", title: "Scal zaznaczone",   text: "Naciśnij „Scal zaznaczone”, aby zebrać wybrane obrazy w jeden zbiór." },
                { icon: "✏️", title: "Ustaw i zaznacz",   text: "W zakładce Scalanie & Markup ustaw kolumny i zaznacz punkty w wybranym kolorze." },
                { icon: "💾", title: "Zapisz",            text: "Naciśnij „Scal i zapisz” — gotowe." }
            ]
        },

        cta: {
            title: "Uporządkuj swoje obrazy.",
            text:  "Kolekcjoner został stworzony dla osób, które chcą szybko połączyć wiele obrazów w jeden zbiór. Bez zbędnych ekranów."
        },

        contact: {
            text: "Masz pytania lub pomysł na nową funkcję Kolekcjonera? Napisz.",
            sideTitle: "Kolekcjoner",
            sideText:  "Tworzymy proste narzędzia, które oszczędzają Twój czas."
        }
    },


    /* ======================================================
     *  SKI JUMP
     * ====================================================== */
    {
        id: "skijump",
        type: "game",
        name: "Ski Jump",
        summary: "Mobilna gra o skokach narciarskich. Trenuj, rywalizuj w konkursie i sprawdź się w Pucharze Świata na skoczni K-70 w Szczyrku.",
        platform: "Android",

        hero: {
            title: ["Rozbieg.", "Wybicie.", "[[Telemark.]]"],
            lead:  "Ski Jump to gra na Androida o skokach narciarskich. Wystartuj z belki, obserwuj prędkość i wiatr, wyląduj telemarkiem i zbieraj noty od sędziów. Wybierz trening, konkurs albo Puchar Świata.",
            card: {
                text: "Gra o skokach narciarskich stworzona przez <strong>PachCorp</strong>",
                highlights: [
                    { icon: "🎿", label: "Swobodny Trening" },
                    { icon: "🏅", label: "Konkurs Skoków" },
                    { icon: "🏆", label: "Puchar Świata" }
                ]
            }
        },

        about: {
            text: "Krótkie, intensywne skoki. Dotknij ekranu, by wystartować, obserwuj prędkość i wiatr, a po lądowaniu sprawdź swoje noty.",
            cards: [
                { icon: "🎿", title: "Trzy tryby",        text: "Trening, Konkurs i Puchar Świata — wybierz sposób, w jaki chcesz skakać." },
                { icon: "🌬️", title: "Wiatr i prędkość",  text: "Na ekranie widzisz prędkość, odległość oraz siłę i kierunek wiatru." },
                { icon: "📝", title: "Noty sędziów",      text: "Po skoku dostajesz punkty za odległość, noty sędziów i korektę za wiatr." }
            ]
        },

        gallery: {
            text: "Nocna sceneria, czytelny interfejs i szczegółowe podsumowanie każdego skoku.",
            layout: "landscape",
            images: [
                { file: "1.jpg", alt: "Menu główne: Trening, Konkurs, Puchar Świata, Opcje" },
                { file: "2.jpg", alt: "Zawodnik na belce startowej skoczni K-70 Szczyrk" },
                { file: "4.jpg", alt: "Lot zawodnika z podaną prędkością i odległością" },
                { file: "3.jpg", alt: "Podsumowanie skoku: odległość, noty sędziów, wiatr i suma punktów" }
            ]
        },

        features: {
            title: "Co znajdziesz w grze?",
            text:  "Wszystko, czego potrzeba do dobrego konkursu skoków.",
            cards: [
                { icon: "🏔️", title: "Skocznie",               text: "Skacz w nocnej scenerii na 4 skoczniach od 'Malucha' po 'Mamuta' !" },
                { icon: "🌬️", title: "Wiatr",                  text: "Kierunek i siła wiatru wpływają na końcową punktację." },
                { icon: "📝", title: "Noty sędziów",           text: "Sędziowie oceniają styl skoku — noty zobaczysz w podsumowaniu." },
                { icon: "🎯", title: "Telemark",               text: "Po lądowaniu gra pokaże, czy telemark był idealny." },
                { icon: "🕹️", title: "Proste sterowanie",      text: "Cała gra obsługiwana jest dotykiem ekranu." },
                { icon: "📊", title: "Szczegółowe podsumowanie", text: "Po każdym skoku zobaczysz odległość, noty, wpływ wiatru i łączną liczbę punktów." }
            ]
        },

        steps: {
            title: "Jak grać?",
            text:  "Od menu do wyniku w czterech krokach.",
            items: [
                { icon: "🎮", title: "Wybierz tryb",      text: "Z menu głównego wybierz Trening, Konkurs lub Puchar Świata." },
                { icon: "👆", title: "Wystartuj",         text: "Gdy zobaczysz „READY”, dotknij ekranu, aby ruszyć z belki." },
                { icon: "🌬️", title: "Skacz",             text: "Obserwuj prędkość, odległość i wiatr, by oddać jak najdłuższy skok." },
                { icon: "🏅", title: "Sprawdź wynik",     text: "Po lądowaniu zobaczysz odległość, noty sędziów i sumę punktów." }
            ]
        },

        cta: {
            title: "Gotowy na skok?",
            text:  "Ski Jump to szybka gra na krótkie podejścia. Wybierz tryb, wystartuj z belki i sprawdź, ile punktów uda Ci się zdobyć."
        },

        contact: {
            text: "Masz pytania lub pomysł, jak ulepszyć Ski Jump? Napisz.",
            sideTitle: "Ski Jump",
            sideText:  "Tworzymy proste gry na telefon."
        }
    },


    /* ======================================================
     *  SAVE THE FAMILY 3D
     * ====================================================== */
    {
        id: "savethefamily3d",
        type: "game",
        name: "Save the Family 3D",
        summary: "Blokowa gra 3D na Androida. Przemierzaj las, góry, jaskinię i wulkan, by uratować wszystkich członków rodziny.",
        platform: "Android",

        hero: {
            title: ["Las. Góry. Jaskinia.", "Wulkan.", "[[Uratuj rodzinę.]]"],
            lead:  "Save the Family 3D to gra akcji w blokowym świecie 3D. Steruj bohaterem joystickiem i przyciskiem RZUĆ, przejdź przez kolejne lokacje i uratuj Denvera, braciszka, mamę oraz tatę.",
            card: {
                text: "Gra akcji 3D stworzona przez <strong>PachCorp</strong>",
                highlights: [
                    { icon: "🧱", label: "Blokowy świat 3D" },
                    { icon: "🌋", label: "Od lasu do wulkanu" }
                ]
            }
        },

        about: {
            text: "Rodzina potrzebuje pomocy. W każdej lokacji czeka kolejne zadanie ratunkowe — od lasu, przez góry i jaskinię, aż po wulkan.",
            cards: [
                { icon: "🧑‍🤝‍🧑", title: "Misja ratunkowa", text: "W kolejnych lokacjach ratujesz innego członka rodziny: Denvera, braciszka, mamę i tatę." },
                { icon: "🌲",      title: "Różne lokacje",   text: "Las, góry, jaskinia i wulkan — każde miejsce wygląda inaczej i ma własny klimat." },
                { icon: "📱",      title: "Gra poziomo",     text: "Gra stworzona z myślą o telefonie trzymanym poziomo, ze sterowaniem pod kciukami." }
            ]
        },

        gallery: {
            text: "Zobacz kolejne lokacje: od zielonego lasu po rozżarzony wulkan.",
            layout: "landscape",
            images: [
                { file: "1.jpg", alt: "Las — Uratuj Denvera" },
                { file: "2.jpg", alt: "Góry — Uratuj Braciszka" },
                { file: "3.jpg", alt: "Góry — Uratuj Braciszka, kolejny etap" },
                { file: "4.jpg", alt: "Góry, poligon — komunikat „Wsparcie brata!”" },
                { file: "5.jpg", alt: "Jaskinia — Uratuj Mamę" },
                { file: "6.jpg", alt: "Jaskinia — komunikat „Mama uratowana!”" },
                { file: "7.jpg", alt: "Wulkan — Uratuj Tatę" },
                { file: "8.jpg", alt: "Wulkan — Uratuj Tatę, wyższy Poziom Rodziny" }
            ]
        },

        features: {
            title: "Co znajdziesz w grze?",
            text:  "Prosta, czytelna rozgrywka w kolorowym świecie z bloków.",
            cards: [
                { icon: "🧱", title: "Blokowy świat 3D",     text: "Trójwymiarowe lokacje zbudowane z bloków — od trawiastego lasu po lawę wulkanu." },
                { icon: "🕹️", title: "Sterowanie dotykowe",  text: "Wirtualny joystick po lewej, przycisk RZUĆ po prawej — wszystko pod kciukami." },
                { icon: "❤️", title: "Zdrowie i jabłka",     text: "Na ekranie zawsze widzisz poziom zdrowia i liczbę zebranych jabłek." },
                { icon: "📈", title: "Poziom Rodziny",       text: "Pasek pod nazwą lokacji pokazuje, jak daleko zaszedłeś." },
                { icon: "⚔️", title: "DEF, ATK i COMBO",     text: "Dopasuj styl gry do sytuacji i wykorzystaj COMBO, gdy tylko się pojawi." },
                { icon: "📣", title: "Komunikaty z akcji",   text: "„Wsparcie brata!”, „Mama uratowana!” — gra na bieżąco informuje o ważnych momentach." }
            ]
        },

        steps: {
            title: "Misja po misji",
            text:  "Twoja droga przez kolejne lokacje.",
            items: [
                { icon: "🌲", title: "Zacznij w lesie",       text: "W pierwszej lokacji uratuj Denvera." },
                { icon: "⛰️", title: "Przejdź przez góry",    text: "W górach czeka na Ciebie braciszek." },
                { icon: "🕳️", title: "Zejdź do jaskini",      text: "W jaskini uratuj mamę." },
                { icon: "🌋", title: "Dotrzyj do wulkanu",    text: "Na końcu drogi czeka tata. Uratuj całą rodzinę." }
            ]
        },

        cta: {
            title: "Rodzina czeka.",
            text:  "Wyrusz z lasu, przejdź przez góry i jaskinię, aż dotrzesz do wulkanu. Uratuj całą rodzinę."
        },

        contact: {
            text: "Masz pytania lub pomysł, jak ulepszyć Save the Family 3D? Napisz.",
            sideTitle: "Save the Family 3D",
            sideText:  "Tworzymy proste gry na telefon."
        }
    }

    /* ← tutaj wklej kolejną aplikację (nie zapomnij o przecinku po poprzedniej) */
];
