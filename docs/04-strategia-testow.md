# Zadanie 4: Testy i jakość — ArtVint

**Zakres:** testy dla obecnego MVP oraz wymagań Must have z backlogu Zadania 1.  
**Uruchomienie lokalne:** `npm test`  
**Środowisko testowe:** Node.js 22.x, w testach API wbudowana baza SQLite `:memory:`.

## 1. Strategia testów

Testujemy przede wszystkim zachowania, które są podstawą korzystania z ArtVint i mają wpływ na bezpieczeństwo danych oraz możliwość zakupu rękodzieła. Stosujemy piramidę testów: najwięcej jest szybkich testów jednostkowych czystych reguł (filtrowanie katalogu, walidacja adresów zdjęć, escapowanie HTML, wybór punktu odbioru i dane demonstracyjne), mniej testów integracyjnych API z izolowaną bazą SQLite i atrapami usług zewnętrznych. Nie dodajemy na tym etapie pełnych testów przeglądarkowych E2E, ponieważ repozytorium nie ma narzędzia ani konfiguracji browser automation; nie udajemy więc, że testy funkcji lub endpointu sprawdzają cały przebieg wizualny w przeglądarce.

Testy integracyjne sprawdzają kod odpowiedzi oraz skutek operacji: czy konto wymaga aktywacji, czy token jest jednorazowy, czy po blokadzie nie powstaje sesja, czy użytkownik nie odczyta cudzej rozmowy i czy wyszukiwanie punktu zwraca wyłącznie pasujące rekordy. Usługi InPost i poczta są zastępowane atrapami, aby testy nie zależały od internetu, prawdziwych skrzynek i sekretów. Przypadki jednostkowe obejmują wartości poprawne, puste, błędne, graniczne oraz bardzo duże. Każdy test ma opisywać oczekiwane zachowanie; samo sprawdzenie, że funkcja zwróciła tablicę lub że endpoint odpowiedział kodem 200, nie jest wystarczające.

CI uruchamia `npm ci` i `npm test` przy każdym `push` oraz `pull_request`. Testy wykonujemy na Node.js 22.x, zgodnie z wymaganiem `engines` z `package.json`. Testy wydajności mierzą lokalną logikę filtrowania katalogu (10 000 rekordów) oraz wyszukiwanie punktu na kontrolowanej atrapie operatora; nie są pomiarem rzeczywistego czasu odpowiedzi zewnętrznych operatorów ani pełnym potwierdzeniem NFR-02. Dostępność WCAG wymaga również kontroli ręcznej. NFR-04 pozostaje częściowo niespełnione: katalog, portfolio i zamówienia są nadal lokalne w przeglądarce, więc testy nie mogą potwierdzić ich współdzielenia między urządzeniami przed realizacją US-06.

## 2. Trzy główne User Stories i testy akceptacyjne

Wybrano trzy historie Must have, które reprezentują kluczowe ścieżki produktu: znalezienie pracy, utworzenie konta oraz odbiór przesyłki. Dodatkowo dodano test regresyjny US-05, ponieważ ta historia została dopisana po wywiadzie i była przedmiotem audytu krzyżowego.

### US-01 — przeglądanie, wyszukiwanie i filtrowanie katalogu

**Jako kupujący chcę filtrować katalog po kategorii i słowie kluczowym, aby znaleźć pasujące, dostępne dzieło.**

| Given | When | Then | Automatyczny test |
|---|---|---|---|
| W katalogu są prace z kilku kategorii, w tym dostępne i sprzedane prace z kategorii „Ceramika i Szkło”. | Użytkownik wybiera „Ceramika i Szkło”, wpisuje „wazon” i pozostawia filtr dostępności „Tylko dostępne”. | Wynik zawiera tylko dostępne prace tej kategorii, w których słowo występuje w tytule lub opisie. Prace sprzedane i z innych kategorii nie są zwracane. | `security-utils.test.mjs` — `US-01: category and phrase filters...` |

Wartość kategorii w teście jest zgodna z etykietą używaną w aktualnym interfejsie (`categoriesList` w `index.html`). Funkcja filtrowania została wydzielona do `security-utils.cjs` i jest używana przez `renderItems()`, więc test sprawdza tę samą logikę co aplikacja.

### US-02 — rejestracja i aktywacja konta

**Jako nowy użytkownik chcę założyć konto i potwierdzić adres e-mail, aby bezpiecznie korzystać z funkcji wymagających logowania.**

| Given | When | Then | Automatyczny test |
|---|---|---|---|
| Nie istnieje konto z podanym adresem, a wysyłka aktywacji jest zastąpiona transportem testowym. | Użytkownik rejestruje się, następnie otwiera otrzymany link aktywacyjny. | Rejestracja nie tworzy sesji, logowanie przed aktywacją jest odrzucone, poprawny token aktywuje konto, a następnie logowanie jest możliwe. Token nie może być użyty drugi raz. | `server.test.mjs` — `US-02: registration and one-time email activation...` |

Test korzysta z losowego hasła oraz bazy SQLite `:memory:`. Wiadomość nie jest wysyłana do prawdziwej skrzynki — test przechwytuje link aktywacyjny.

### US-03 — wybór punktu odbioru w koszyku

**Jako kupujący chcę wyszukać punkt odbioru, aby wybrać wygodne miejsce odbioru przesyłki.**

| Given | When | Then | Automatyczny test |
|---|---|---|---|
| Katalog InPost zawiera punkty z Gdańska i Gdyni. | Kupujący wyszukuje „dluga gdansk”. | API zwraca tylko punkt pasujący do miasta i ulicy; pusty wynik jest poprawną odpowiedzią. Wybór w UI jest akceptowany tylko wtedy, gdy kod punktu należy do aktualnie wybranego przewoźnika. | `pickup-points.test.mjs` — `US-03: buyer can search...`; `security-utils.test.mjs` — test `findPickupPoint` |

Test API podstawia przykładową odpowiedź operatora przez atrapę `fetch`, nie łączy się z InPost. Osobny test helpera potwierdza, że kod punktu dostępny u innego przewoźnika nie zostanie omyłkowo wybrany. Jest to test integracyjny API i reguły wyboru, a nie pełny test klikania w koszyku w prawdziwej przeglądarce.

## 3. Dodatkowy test regresyjny po wywiadzie — US-05

**Jako użytkownik zablokowanego konta chcę zobaczyć komunikat o blokadzie, aby wiedzieć, dlaczego nie mogę się zalogować.**

Test w `server.test.mjs` zakłada konto, aktywuje je, blokuje je przez konto administratora i sprawdza, że poprawne hasło daje komunikat o blokadzie oraz nie tworzy sesji. Błędne hasło nadal daje ogólny komunikat logowania — informacja o blokadzie jest ujawniana dopiero po poprawnym zweryfikowaniu hasła, aby nie ułatwiać enumeracji kont.

## 4. Testy jednostkowe i przypadki brzegowe

| Obszar | Puste / brak danych | Błędne dane | Graniczne / bardzo duże wartości | Plik testowy |
|---|---|---|---|---|
| Filtrowanie katalogu | Pusta fraza i brak tablicy ofert | Nienumeryczna cena, błędny rekord | Cena rzędu `1e250`; 10 000 ofert i limit 1,5 s dla lokalnego filtrowania | `security-utils.test.mjs` |
| Bezpieczny tekst HTML | `null` / pusty tekst | Znaki HTML i cudzysłowy | Długi tekst i duże dane lokalne | `security-utils.test.mjs` |
| Adres zdjęcia | Pusty adres | `javascript:`, SVG data URL, adres względny do obcej domeny | Adres ponad limit 3 000 000 znaków | `security-utils.test.mjs` |
| Wybór punktu odbioru | Pusta lista / pusty kod | Kod z innego przewoźnika | Nieprawidłowa strona, `page=10001`, fraza ponad 80 znaków | `security-utils.test.mjs`, `pickup-points.test.mjs` |
| Konto i aktywacja | Brak wymaganych pól / tokenu | Niepoprawny, ponownie użyty lub unieważniony token; złe hasło | Długości pól i ograniczenia walidatora API | `server.test.mjs` |
| Dane demo | Puste klucze localStorage | Niepoprawny/niezgodny stan i powtórne seedowanie | Brak duplikatów po ponownym uruchomieniu | `demo-data.test.mjs` |

Testy wydzielonej logiki katalogu sprawdzają rzeczywistą funkcję produkcyjną, a nie kopię jej implementacji w teście. `index.html` korzysta z `window.ArtVintSecurity.filterArtworkItems()` oraz `findPickupPoint()`.

## 5. Powiązanie z wymaganiami niefunkcjonalnymi

| Wymaganie z Zadania 1 | Pokrycie testami | Ograniczenie / dalsza praca |
|---|---|---|
| NFR-01 Bezpieczeństwo | Testy aktywacji, sesji, blokowania kont, izolacji czatu, escapowania HTML i walidacji URL obrazów. | Dodatkowy audyt konfiguracji produkcyjnej, sekretów i uprawnień jest nadal potrzebny. |
| NFR-02 Wydajność poniżej 1,5 s | Test lokalny 10 000 ofert oraz wyszukiwanie punktu na kontrolowanej atrapie operatora; oba sprawdzają limit 1,5 s. | Test lokalny nie mierzy czasu sieci zewnętrznej. W środowisku testowym/produkcyjnym trzeba zmierzyć pełny czas odpowiedzi operatorów. |
| NFR-03 WCAG 2.1 AA | Test statyczny sprawdza `alt` przy każdym obrazku, etykietę wyszukiwarki i komunikaty `role=status` / `aria-live`. | Kontrast, kolejność fokusu, pełną obsługę klawiaturą i czytnik ekranu należy sprawdzić ręcznie; test statyczny nie certyfikuje zgodności WCAG. |
| NFR-04 Trwałość i spójność danych | Testy serwera sprawdzają skutki rejestracji, aktywacji, blokad i wiadomości w izolowanej bazie; testy seedowania sprawdzają brak duplikatów. | Katalog, portfolio i zamówienia nadal bazują na `localStorage`. Współdzielenie między urządzeniami wymaga US-06 i migracji do backendu; nie deklarujemy pełnej realizacji NFR-04. |

## 6. CI — GitHub Actions

Workflow znajduje się w `.github/workflows/ci.yml`. Uruchamia się dla `push` oraz `pull_request`, konfiguruje Node.js 22.x, wykonuje `npm ci` i `npm test`. Nie wymaga sekretów SMTP ani klucza DPD, ponieważ odpowiednie usługi są atrapami w testach.

Aby zweryfikować CI po dodaniu zmian do GitHub:

1. Wypchnąć commit na `main` lub otworzyć Pull Request.
2. Otworzyć zakładkę **Actions** w repozytorium.
3. Sprawdzić przebieg **CI** — oczekiwany status to zielony check po wykonaniu wszystkich testów.

## 7. Krytyczna ocena testu wygenerowanego przez AI

Podczas przygotowania Zadania 4 powstał następujący słaby szkic testu. Został odrzucony i **nie jest częścią uruchamianego zestawu**:

```js
test('katalog zwraca wyniki', () => {
  const result = filterArtworkItems(artworks, { query: 'wazon' });
  assert.ok(Array.isArray(result));
});
```

**Czego w nim brakowało:** test sprawdzał jedynie typ wyniku. Przejdzie zarówno wtedy, gdy filtr zwróci właściwe oferty, jak i wtedy, gdy zwróci pustą tablicę albo oferty z innych kategorii. Nie sprawdzał kryterium użytkownika, dostępności pracy ani zawartości wyników.

**Poprawka:** zastąpiono go testem US-01, który przygotowuje prace z dwóch kategorii, w tym ofertę sprzedaną, wyszukuje frazę występującą w tytule i opisie oraz porównuje dokładną listę identyfikatorów oczekiwanych ofert. Ten test obleje się, gdy filtr pominie kategorię, dostępność albo wyszukiwanie po opisie.

**Przegląd człowieka:** przed oddaniem członek zespołu powinien przejrzeć testy i dopisać potwierdzenie:

- Osoba przeglądająca: _do uzupełnienia przez zespół_
- Data przeglądu: _do uzupełnienia_
- Zakres: asercje, przypadki negatywne, brak prawdziwych sekretów, deterministyczność i zgodność z US/NFR.

## 8. Wynik uruchomienia

W lokalnej kopii projektu uruchomiono `npm test` na Node.js **v22.16.0**. Wynik końcowy po poprawieniu testów: **20 testów zaliczonych, 0 niezaliczonych**. Wśród nich są testy demonstracyjnych danych, narzędzi bezpieczeństwa, US-01, US-02, US-03, US-05, izolacji czatu i ciasteczek sesyjnych.

To jest wynik lokalnego uruchomienia. Zielony build zdalnego GitHub Actions można potwierdzić dopiero po wypchnięciu workflow i zmian na GitHub.

# Przegląd testu wygenerowanego przez AI

## Test odrzucony
Poniższy test wygenerowany przez AI został odrzucony

```js
test('katalog zwraca wyniki', () => {
  const result = filterArtworkItems(artworks, { query: 'wazon' });
  assert.ok(Array.isArray(result));
});
```

Asercja sprawdza wyłącznie, czy funkcja zwraca tablicę. Pusta tablica, niepasujące oferty i poprawne wyniki spełniają ten sam warunek. Test nie sprawdza kryterium z US-01: kategorii, frazy w tytule/opisie ani dostępności pracy.

Zamiast tego, w `security-utils.test.mjs` dodano test US-01 z czterema rekordami: pracą pasującą tytułem, pracą pasującą opisem, pracą sprzedaną i pracą z innej kategorii. Test porównuje dokładne identyfikatory wyników. Obejmuje zatem również dwa negatywne przypadki.