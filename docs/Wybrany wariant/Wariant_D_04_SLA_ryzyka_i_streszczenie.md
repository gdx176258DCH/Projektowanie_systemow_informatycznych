# Wariant D (Przetarg) — 04. Streszczenie oferty, SLA i rejestr ryzyk

## 1. Jednostronicowe streszczenie oferty (Executive Summary)

**Przedmiot oferty:** Dostosowanie, rozbudowa i uruchomienie produkcyjne platformy **ArtVint — Uczelniana Galeria i Rynek Prac Studenckich** dla publicznej uczelni artystycznej (Zamawiającego).

**Problem i rozwiązanie:** Uczelnia potrzebuje jednego, zaufanego miejsca, w którym studenci i absolwenci mogą prezentować swoje portfolio („Pracownie”), dokumentować proces powstawania dzieł (**galeria WIP**), otrzymywać weryfikację opiekuna pracowni wraz z **certyfikatem autentyczności (QR)** oraz bezpiecznie sprzedawać lub rezerwować prace (także na wystawach i dyplomach). Bazujemy na działającym prototypie **ArtVint**, który już realizuje m.in. katalog, pracownie, moderację, czat/powiadomienia (SQLite), wizualizator ścienny, negocjacje, zamówienia _custom_ i wyszukiwarkę punktów odbioru (InPost, ORLEN Paczka, DPD Pickup). W ramach projektu przeniesiemy wszystkie dane z lokalnej pamięci przeglądarki (`localStorage`) do produkcyjnej bazy PostgreSQL, wdrożymy role uczelniane (RBAC + SSO/domena), płatności online, etykiety kurierskie, kalendarz wystaw oraz zapewnimy zgodność z RODO i **WCAG 2.1 AA**.

**Kluczowe parametry oferty:**

- **Czas realizacji wdrożenia:** **14 tygodni** (7 sprintów dwutygodniowych, 4 formalne kamienie milowe odbioru `M1–M4`).
- **Pracochłonność:** **105 osobodni (od)** realizowane przez 4-osobowy zespół (PM/Analityk, Tech Lead/Backend, Full-stack/FE & WCAG, DevOps/QA & Security).
- **Model realizacji:** **hybrydowy** — iteracyjno-przyrostowe dostarczanie przyrostów co 2 tygodnie z formalnymi bramkami odbiorowymi i stałym budżetem.
- **Okres gwarancji i utrzymania (SLA):** **12 miesięcy** od odbioru końcowego (`M4`), dostępność docelowa **99,5%** w skali miesiąca.

| Składnik ceny                                        | Kwota netto (PLN) |
| ---------------------------------------------------- | ----------------: |
| Praca wdrożeniowa (105 od)                           |        151 100,00 |
| Infrastruktura chmurowa UE (12 mies. × 800 zł)       |          9 600,00 |
| Utrzymanie powdrożeniowe i SLA (12 mies. × 2 400 zł) |         28 800,00 |
| Rezerwa na ryzyko (15% kosztu pracy wdrożeniowej)    |         22 665,00 |
| **RAZEM NETTO**                                      |    **212 165,00** |
| **VAT 23%**                                          |     **48 797,95** |
| **CENA KOŃCOWA BRUTTO**                              |    **260 962,95** |

**Dlaczego ta oferta jest wiarygodna:**

1. **Nie wyceniamy wszystkiego od zera** — wykorzystujemy działający prototyp ArtVint, jasno wskazując, co jest gotowe, a co wymaga rozbudowy.
2. **Realistycznie wyceniamy najtrudniejszy etap** — migrację z `localStorage`/SQLite do PostgreSQL (`17 od`) i pełną integrację płatności (`12 od`).
3. **Świadomie ograniczamy zakres v1.0** — brak aplikacji natywnych, automatycznego detektora AI (weryfikacja przez kuratorów/opiekunów) i księgowości podatkowej uczelni chroni budżet i termin.
4. **Bezpieczny bufor** — 15% rezerwy na ryzyko (`22 665 zł netto`) jest jawnie wyodrębnione i uruchamiane wyłącznie za zgodą Zamawiającego (niewykorzystana część nie jest fakturowana lub przechodzi na ustalone usprawnienia).

---

## 2. Warunki gwarancji i utrzymania (SLA)

### Gwarancja

- **Okres:** **12 miesięcy** od podpisania protokołu odbioru końcowego (`M4`).
- **Zakres:** bezpłatne usuwanie wad i błędów wynikających z nieprawidłowego działania dostarczonego oprogramowania względem zatwierdzonego OPZ. Gwarancja nie obejmuje awarii dostawców zewnętrznych (bramka płatności, API kurierów, SSO uczelni), błędów wynikających z samodzielnej ingerencji w kod oraz zmian prawnych po odbiorze.

### Poziomy usług (SLA) w ramach pakietu utrzymania (2 400 zł netto / mies.)

- **Docelowa dostępność systemu (uptime):** **99,5% miesięcznie** (z wyłączeniem planowanych okien serwisowych do 2 godz./mies. w porze nocnej, zgłaszanych z 48-godzinnym wyprzedzeniem).
- **Godziny wsparcia:** dni robocze **08:00–17:00** (zgłoszenia **P1** — dyżur awaryjny także poza standardowymi godzinami, z wyłączeniem świąt ustawowych).
- **Kopie zapasowe (backup):** codzienny automatyczny backup bazy PostgreSQL i metadanych mediów (retencja 30 dni), **RPO ≤ 24 h**, **RTO ≤ 4 h**.

| Priorytet          | Opis incydentu                                                                                                  |        Czas reakcji | Czas obejścia / naprawy |
| ------------------ | --------------------------------------------------------------------------------------------------------------- | ------------------: | ----------------------: |
| **P1 — Krytyczny** | Całkowita niedostępność platformy, brak możliwości zakupu lub naruszenie bezpieczeństwa / wyciek danych.        |      **do 2 godz.** |          **do 6 godz.** |
| **P2 — Wysoki**    | Nie działa kluczowy moduł (np. logowanie SSO, płatności, dodawanie prac, generowanie etykiet) bez obejścia.     | **do 4 godz. rob.** |    **do 16 godz. rob.** |
| **P3 — Średni**    | Błąd w funkcji drugorzędnej lub usterka UX, istnieje obejście (np. błąd filtrowania, literówka w certyfikacie). |  **do 1 dnia rob.** |       **do 5 dni rob.** |
| **P4 — Niski**     | Pytania eksploatacyjne, drobne poprawki wizualne, prośby o konfigurację.                                        |   **do 2 dni rob.** |      **do 10 dni rob.** |

_Uwaga: Pakiet utrzymania obejmuje aktualizacje bezpieczeństwa zależności oraz do 4 godz./mies. drobnych zmian redakcyjno-konfiguracyjnych. Nowe funkcje rozliczane są osobno według stawek z umowy._

---

## 3. Rejestr 5 głównych ryzyk i plan reakcji

Skala: **P** (prawdopodobieństwo 1–5) × **W** (wpływ 1–5) = **Wynik** (1–25).

| ID     | Ryzyko                                                                                                                          |  P |  W |  Wynik | Właściciel         | Plan zapobiegania i reakcji                                                                                                                                                                                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------- | -: | -: | -----: | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **R1** | **Opóźnienie integracji z uczelnianym SSO / brak wsparcia działu IT Uczelni**                                                   |  4 |  4 | **16** | Tech Lead          | **Zapobieganie:** start uzgodnień technicznych już w T1–T2 (`M1`). **Reakcja (plan B):** wdrożenie v1.0 na weryfikacji e-mail w domenie uczelnianej (rozszerzenie obecnego mechanizmu aktywacji z ArtVint) i późniejsze wpięcie SSO bez blokowania startu.                                                                                |
| **R2** | **Niejasne wymogi prawno-księgowe sprzedaży prac studentów** (kto wystawia dokument, prowizje, prawa autorskie, RODO)           |  3 |  5 | **15** | PM / Zamawiający   | **Zapobieganie:** wpisanie modelu fundacji/sklepu uczelnianego jako założenia w OPZ i zatwierdzenie go na etapie `M1`. **Reakcja:** jeśli formalności się przeciągną, start systemu w trybie **katalog + rezerwacja na wystawę / zapytanie custom**, a włączenie płatności online jako aktywacja modułu po podpisaniu umowy z operatorem. |
| **R3** | **Niedoszacowanie migracji danych z `localStorage`/SQLite oraz wydajności i kosztów przechowywania zdjęć dużej rozdzielczości** |  3 |  4 | **12** | Tech Lead / DevOps | **Zapobieganie:** wydzielenie `WBS 2.1` jako największego pakietu (17 od), automatyczna kompresja i miniatury w S3 (`WBS 2.2`). **Reakcja:** limity rozmiaru/formatu plików przy uploadzie i użycie rezerwy 15% na optymalizację zapytań.                                                                                                 |
| **R4** | **Niespełnienie wymogów WCAG 2.1 AA lub uwagi z audytu bezpieczeństwa (OWASP)** podczas odbioru końcowego `M4`                  |  3 |  4 | **12** | Full-stack / QA    | **Zapobieganie:** uwzględnienie kontrastu, klawiatury i ARIA już przy makietach i developmentcie (`WBS 4.1–6.1`), nie dopiero na końcu. **Reakcja:** dedykowany pakiet `WBS 9.1` (10 od) na poprawki przed `M4` + lista kontrolna WCAG do każdego sprintu.                                                                                |
| **R5** | **Pełzanie zakresu (scope creep)** — dodatkowe oczekiwania wydziałów/kuratorów w trakcie sprintów                               |  4 |  3 | **12** | PM                 | **Zapobieganie:** jasna lista **„Poza zakresem”**, formalny proces zmiany (Change Request) z wyceną wpływu na budżet/termin. **Reakcja:** przenoszenie nowych pomysłów do backlogu v1.1/v2.0 bez naruszania terminu `M4`.                                                                                                                 |
