# Strona PachCorp

Strona statyczna — działa na każdym hostingu (GitHub Pages, Netlify, zwykły serwer) i po otwarciu `index.html` z dysku. Nie wymaga instalowania niczego.

## Jak to jest zbudowane

```
index.html, spontan.html, kolekcjoner.html, …   cienkie „wtyczki” (kilkanaście linii)
Spontan policy privacy.html, SpontanSecurityCenter.html   dokumenty prawne (treść ręcznie w HTML)

data/
  site.js      dane firmy + teksty strony głównej
  apps.js      KATALOG aplikacji i gier  ← tu dodajesz nowe
js/
  templates.js szablony HTML (jak wygląda strona aplikacji)
  behaviors.js menu, animacje, podświetlanie sekcji
  main.js      uruchomienie
css/
  style.css    punkt wejścia
  base.css     kolory (zmienne :root), reset, typografia
  effects.css  tło i animacje
  layout.css   nagłówek, hero, stopka
  components.css  przyciski, karty, galeria, oś czasu, dokumenty
assets/
  brand/       logo PachCorp
  apps/<id>/   icon.png + screens/*.jpg każdej aplikacji
```

**Zasada:** wygląd żyje w `css/` i `js/templates.js`, treść w `data/`. Dodając aplikację dotykasz tylko treści.

## Dodawanie nowej aplikacji lub gry (3 kroki)

**1. Grafiki.** Utwórz folder `assets/apps/<id>/` (np. `assets/apps/mojagra/`) i wrzuć:
- `icon.png` — ikona (kwadrat),
- `screens/1.jpg`, `screens/2.jpg`, … — zrzuty ekranu.

**2. Dane.** W `data/apps.js` skopiuj dowolny istniejący blok (np. Ski Jump), wklej na końcu tablicy (pamiętaj o przecinku) i zmień:
`id`, `type` (`"app"` lub `"game"`), `name`, `summary` oraz teksty sekcji.
Pełna lista pól jest w komentarzu na początku pliku. **Każda sekcja jest opcjonalna** — usuń pole, a sekcja zniknie ze strony.

**3. Strona.** Skopiuj `skijump.html` jako `<id>.html` i zmień w nim:
- `data-app="skijump"` → `data-app="<id>"`,
- `<title>` i `<meta name="description">` (ważne dla Google).

Gotowe. Nowy projekt pojawi się sam na stronie głównej, w stopce i będzie miał własną stronę.

### Przydatne

- `layout: "portrait"` w galerii — zrzuty pionowe (aplikacje), `"landscape"` — poziome (gry).
- `playStoreUrl: "https://play.google.com/…"` — dodaje przycisk „Pobierz z Google Play”.
- `legal: { privacy: "plik.html", security: "plik.html" }` — podlinkuje dokumenty w stopce i kontakcie.
- W tytułach `[[tak]]` wyróżnia fragment kolorem.
- Zmiana kolorów całej strony: sekcja `:root` w `css/base.css`.

## Uwaga: nazwy plików dokumentów

`Spontan policy privacy.html` i `SpontanSecurityCenter.html` mają celowo zachowane nazwy — adresy mogą być podlinkowane w Google Play. Nie zmieniaj ich, jeśli nie masz pewności.
