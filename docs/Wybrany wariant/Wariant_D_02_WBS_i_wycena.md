# Wariant D (Przetarg) — 02. WBS, szacunki i wycena oferty

> **Założenie metodologiczne:** Szacunki indywidualne (`O1–O4`) reprezentują niezależną wycenę wstępną czterech członków zespołu projektowego.

---

## 1. WBS i szacowanie w osobodniach (od)

**Założenie:** 1 osobodzień (od) = 8 godzin roboczych pracy efektywnej (łącznie z code review, dokumentacją techniczną i testami jednostkowymi zadania).

| Kod WBS  | Zadanie / pakiet prac                                                                                                       |      O1 |     O2 |      O3 |      O4 | Rozrzut (max−min) | Uzgodnione (od) |
| -------- | --------------------------------------------------------------------------------------------------------------------------- | ------: | -----: | ------: | ------: | ----------------: | --------------: |
| **1.1**  | Analiza wymagań, doprecyzowanie OPZ, makiety UX/UI i architektura (PostgreSQL, SSO, RBAC)                                   |      10 |      8 |       9 |       9 |                 2 |           **9** |
| **2.1**  | **Migracja bazy danych** (`localStorage` + SQLite → PostgreSQL) oraz przepisanie API katalogu, portfolio, zamówień i opinii |      18 |     14 |      16 |      20 |                 6 |          **17** |
| **2.2**  | Obiektowy magazyn mediów (S3), kompresja/miniatury obrazów i automatyczne backupy                                           |       6 |      5 |       7 |       6 |                 2 |           **6** |
| **3.1**  | Konta, RBAC (4 role), weryfikacja domeną / integracja SSO uczelni (CAS/OIDC) i audit log                                    |      10 |      8 |      12 |      10 |                 4 |          **10** |
| **4.1**  | Rozbudowa katalogu, filtrowania, paginacji po stronie serwera, kolekcji wydziałowych i SEO                                  |       7 |      8 |       6 |       7 |                 2 |           **7** |
| **5.1**  | Moduł **WIP** (galeria procesu tworzenia), workflow akceptacji opiekuna i kod QR na certyfikacie autentyczności             |       8 |      7 |       9 |       8 |                 2 |           **8** |
| **6.1**  | Kalendarz targów, wystaw i dyplomów + rezerwacja dzieła do obejrzenia na żywo                                               |       7 |      6 |       7 |       8 |                 2 |           **7** |
| **7.1**  | **Integracja płatności online** (BLIK/karta/przelew, webhooki, zwroty) + eksport zestawień dla księgowości fundacji         |       7 |     15 |      12 |      14 |             **8** |          **12** |
| **7.2**  | Automatyzacja etykiet przewozowych (InPost, ORLEN, DPD) i pełne statusy zamówień na backendzie                              |       6 |      7 |       8 |       7 |                 2 |           **7** |
| **8.1**  | Optymalizacja czatu i powiadomień (SSE / e-mail) oraz eksport danych RODO w panelu admina                                   |       6 |      5 |       7 |       6 |                 2 |           **6** |
| **9.1**  | Dostosowanie do **WCAG 2.1 AA**, testy bezpieczeństwa (OWASP) i testy E2E/integracyjne                                      |       9 |      8 |      11 |      12 |                 4 |          **10** |
| **10.1** | Środowisko produkcyjne, CI/CD, monitoring, dokumentacja, import początkowy (do 100 prac) i szkolenie uczelni                |       6 |      7 |       6 |       5 |                 2 |           **6** |
|          | **SUMA PRAC WDROŻENIOWYCH**                                                                                                 | **100** | **98** | **110** | **112** |                 — |      **105 od** |

---

## 2. Największa pozycja i największa rozbieżność (pod prezentację)

### Największa pozycja w wycenie: **WBS 2.1 — Migracja bazy danych i przepisanie API (17 od / 25 900 zł netto)**

- Stanowi **16,2% pracochłonności** i **17,1% kosztu pracy wdrożeniowej**.
- Powód: w obecnym prototypie ArtVint katalog dzieł, portfolio, zamówienia i opinie działają lokalnie w przeglądarce (`localStorage`), a w SQLite są jedynie konta, sesje, czat i powiadomienia. Przejście na jedną relacyjną bazę produkcyjną (PostgreSQL) jest konieczne, aby system był wielostanowiskowy, spójny transakcyjnie i bezpieczny.

### Zadanie o największym rozrzucie szacunków: **WBS 7.1 — Integracja płatności online (rozrzut 8 od: od 7 do 15 od)**

- **Skąd różnica:**
  - `O1` (7 od) założył proste podpięcie gotowej bramki płatności (checkout + status „opłacone”).
  - `O2` i `O4` (15 i 14 od) uwzględnili obsługę webhooków i idempotentności, płatności częściowych/zwrotów, błędów sieciowych, testów na środowisku sandbox oraz uzgodnienie formatu eksportu dla księgowości fundacji/sklepu uczelni.
- **Jak rozstrzygnięto:** po krótkiej dyskusji zespół odrzucił wariant „tylko happy path”, ale uprościł model rozliczeń (bez własnej księgowości i automatycznego split payment w v1.0 — przelew/rozliczenie realizuje operator płatności i fundacja uczelni). Uzgodniono **12 od** (z czego część niepewności pokrywa dodatkowo rezerwa na ryzyko 15%).

---

## 3. Podział pracochłonności na role i koszty pracy

| Kod WBS                      | PM / Analityk (1 400 zł/od) | Tech Lead / Backend (1 600 zł/od) | Full-stack / FE & WCAG (1 300 zł/od) | DevOps / QA & Security (1 400 zł/od) | Razem (od) | Koszt netto (zł) |
| ---------------------------- | --------------------------: | --------------------------------: | -----------------------------------: | -----------------------------------: | ---------: | ---------------: |
| **1.1**                      |                           4 |                                 3 |                                    2 |                                    0 |          9 |           13 000 |
| **2.1**                      |                           0 |                                12 |                                    3 |                                    2 |         17 |           25 900 |
| **2.2**                      |                           0 |                                 2 |                                    1 |                                    3 |          6 |            8 700 |
| **3.1**                      |                           1 |                                 6 |                                    2 |                                    1 |         10 |           15 000 |
| **4.1**                      |                           0 |                                 2 |                                    5 |                                    0 |          7 |            9 700 |
| **5.1**                      |                           1 |                                 2 |                                    5 |                                    0 |          8 |           11 100 |
| **6.1**                      |                           1 |                                 2 |                                    4 |                                    0 |          7 |            9 800 |
| **7.1**                      |                           2 |                                 5 |                                    3 |                                    2 |         12 |           17 500 |
| **7.2**                      |                           0 |                                 3 |                                    3 |                                    1 |          7 |           10 100 |
| **8.1**                      |                           0 |                                 1 |                                    4 |                                    1 |          6 |            8 200 |
| **9.1**                      |                           1 |                                 0 |                                    3 |                                    6 |         10 |           13 700 |
| **10.1**                     |                           2 |                                 0 |                                    0 |                                    4 |          6 |            8 400 |
| **SUMA (od)**                |                      **12** |                            **38** |                               **35** |                               **20** |    **105** |      **151 100** |
| **Koszt wg roli (zł netto)** |                  **16 800** |                        **60 800** |                           **45 500** |                           **28 000** |          — |      **151 100** |

_Średnia ważona stawka zespołu: 151 100 zł / 105 od = **1 439,05 zł netto / od**._

---

## 4. Cena końcowa oferty (rozbicie)

| Pozycja                                   | Założenie / podstawa kalkulacji                                                                                                       | Kwota netto (PLN) | Udział w cenie netto |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------: | -------------------: |
| **1. Praca wdrożeniowa**                  | 105 od według tabeli WBS i stawek ról                                                                                                 |    **151 100,00** |                71,2% |
| **2. Infrastruktura chmurowa (12 mies.)** | Hosting UE: aplikacja + zarządzany PostgreSQL + S3 (media/backupy) + SSL/CDN + monitoring (**800 zł/mies.**)                          |      **9 600,00** |                 4,5% |
| **3. Utrzymanie i SLA (12 mies.)**        | Wsparcie operacyjne, aktualizacje bezpieczeństwa, monitoring, drobne poprawki (**2 400 zł/mies.** ≈ 1,5–1,7 od/mies.)                 |     **28 800,00** |                13,6% |
| **4. Rezerwa na ryzyko (15%)**            | 15% wartości prac wdrożeniowych (`151 100 × 0,15`) na nieprzewidziane problemy integracyjne (SSO, płatności, kurierzy, poprawki WCAG) |     **22 665,00** |                10,7% |
| **CENA KOŃCOWA NETTO**                    | _(12-miesięczny pakiet: wdrożenie + hosting + SLA + rezerwa)_                                                                         |    **212 165,00** |           **100,0%** |
| **VAT (23%)**                             | Standardowa stawka VAT dla usług IT w Polsce                                                                                          |     **48 797,95** |                    — |
| **CENA KOŃCOWA BRUTTO**                   |                                                                                                                                       |    **260 962,95** |                    — |

> **Uwaga do kosztu infrastruktury:** Po stronie Zamawiającego pozostają ewentualne zmienne opłaty zewnętrzne uzależnione od skali sprzedaży: prowizja operatora płatności od transakcji oraz koszty nadawania przesyłek u operatorów (InPost, ORLEN Paczka, DPD).
