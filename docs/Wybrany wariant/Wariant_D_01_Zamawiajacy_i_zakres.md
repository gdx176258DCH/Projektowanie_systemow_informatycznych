# Wariant D (Przetarg) — 01. Zamawiający i zakres oferty

## 1. Opis przedmiotu zamówienia (Zamawiający)

**Zamawiający (założenie symulacyjne):** Publiczna uczelnia artystyczna (np. modelowa **Akademia Sztuk Pięknych** — dalej: **Uczelnia**), prowadząca pracownie malarstwa, rzeźby, grafiki, ceramiki i designu.

### Kontekst i potrzeby Zamawiającego
Uczelnia chce uruchomić oficjalną platformę internetową do **prezentowania dorobku artystycznego studentów i absolwentów oraz sprzedaży wybranych prac**. Dotychczas prace były pokazywane wyłącznie na wystawach stacjonarnych i rozproszonych profilach w mediach społecznościowych, co utrudniało dotarcie do kolekcjonerów, weryfikację autentyczności dzieł i obsługę zapytań o prace na zamówienie.

### Główne cele biznesowe i operacyjne
1. **Wiarygodna prezentacja i portfolio:** ustrukturyzowane profile studentów („Pracownie”) z opisem twórcy, wydziałem, kierunkiem i historią wystaw.
2. **Autentyczność i nadzór uczelni:** weryfikacja prac i autorstwa (zdjęcia procesu tworzenia WIP, akceptacja opiekuna pracowni / kuratora, drukowalny certyfikat autentyczności).
3. **Kanał sprzedaży i kontaktu:** przeglądanie katalogu, ulubione, negocjacje cenowe, zamówienia indywidualne (*custom*), czat między kupującym a twórcą oraz odbiór w automatach paczkowych lub podczas targów/wystaw.
4. **Bezpieczeństwo i zgodność z wymogami instytucji publicznej:** centralna baza danych, kontrola dostępu oparta na rolach (RBAC), zgodność z RODO, dostępność cyfrowa **WCAG 2.1 na poziomie AA** oraz procedury utrzymania i backupu.

### Grupy użytkowników (role docelowe)
- **Gość / Kupujący (niezalogowany i zalogowany):** przegląda katalog, filtruje, zapisuje ulubione, kontaktuje się z twórcą, składa zamówienia, negocjuje cenę, wystawia opinie.
- **Student / Artysta:** zarządza portfolio, dodaje dzieła wraz z dokumentacją WIP, obsługuje zamówienia custom i sprzedaż, zgłasza udział w wystawach/dyplomach.
- **Opiekun pracowni / Kurator:** weryfikuje autorstwo i jakość materiałów, zatwierdza publikację prac oraz wystawia odznakę weryfikacji.
- **Administrator uczelni:** zarządza użytkownikami, rolami, blokadami, kategoriami, wydarzeniami, zgłoszeniami i logami audytowymi.

### Kluczowe ograniczenie formalne (założenie prawno-księgowe)
> **Założenie:** Ze względu na ograniczenia podatkowe i księgowe uczelni publicznej bezpośrednie rozliczanie sprzedaży realizuje **galeria / fundacja przy uczelni** lub **licencjonowany operator płatności (model split/escrow)**. Platforma obsługuje proces zamówienia, statusy płatności i podsumowania, ale nie prowadzi księgowości podatkowej ani obsługi umów przeniesienia praw autorskich.

---

## 2. Zakres oferty (podział na moduły: MVP vs. do dobudowania vs. poza zakresem)

Podstawą oferty jest obecny prototyp **ArtVint** (lekka aplikacja webowa z backendem `node:http` + SQLite dla kont/sesji/czatu/powiadomień oraz `localStorage` dla katalogu, portfolio i zamówień). W wersji produkcyjnej architektura zostanie ujednolicona po stronie backendu.

| Moduł | Już w MVP (ArtVint) | Do dobudowania (wersja produkcyjna) |
| --- | --- | --- |
| **M1. Konta, uwierzytelnianie i role** | Rejestracja z aktywacją e-mail (`/activate-account`), logowanie, reset hasła (`/reset-password`), sesje w ciasteczkach (SQLite), blokowanie e-maili i usuwanie kont przez `@admin`. | Rozbudowany RBAC (Gość / Student / Opiekun-Kurator / Admin), weryfikacja domeną uczelnianą i/lub integracja SSO uczelni (CAS/OIDC/SAML), dziennik zdarzeń bezpieczeństwa (audit log). |
| **M2. Centralna baza danych i media** | Dane kont, czatu i powiadomień w SQLite. Katalog dzieł, portfolio, zamówienia i opinie działają obecnie lokalnie w `localStorage`. | Migracja katalogu, portfolio, zamówień i opinii z `localStorage` do relacyjnej bazy produkcyjnej (PostgreSQL), obiektowy magazyn zdjęć (S3-compatible), automatyczne skalowanie/kompresja obrazów i backupy. |
| **M3. Katalog, wyszukiwanie i Pracownie** | Przeglądanie dzieł, kategorie, wyszukiwanie, ulubione, profile twórców („Pracownie”), historia wystaw, wizualizator ścienny z doborem ramy. | Zaawansowane filtrowanie (wydział, rok, technika, cena, dostępność na wystawie), paginacja po stronie serwera, SEO/OpenGraph, moderowane profile wydziałowe i kolekcje dyplomowe. |
| **M4. Weryfikacja autentyczności i WIP** | Moderacja prac (`@admin`), blokada zdjęć niespełniających jakości (np. `80 × 80 px`), certyfikat autentyczności do wydruku (`#certificate-printable`). | Dedykowana galeria **WIP (Work in Progress)** przypisana do oferty, wieloetapowy workflow akceptacji przez opiekuna pracowni, unikalny numer i kod QR na certyfikacie prowadzący do publicznej weryfikacji dzieła. |
| **M5. Targi, wystawy i rezerwacje na żywo** | Lista wystaw w profilu twórcy. | Centralny **kalendarz targów, wystaw i pokazów dyplomowych** z filtrowaniem oraz opcją **rezerwacji dzieła do obejrzenia na żywo** (blokada statusu na czas wydarzenia, potwierdzenia e-mail). |
| **M6. Transakcje, negocjacje, custom i dostawa** | Koszyk, wyszukiwarka rzeczywistych punktów odbioru (InPost, ORLEN Paczka, DPD Pickup proxy), modale negocjacji ceny i zamówień *custom*, oceny po zakupie. | Integracja bramki płatności online (BLIK/karta/przelew, webhooki, zwroty), automatyczne generowanie etykiet przewozowych (sandbox → produkcja), statusy zamówienia w bazie, eksport zestawień do księgowości fundacji/sklepu uczelni. |
| **M7. Czat, powiadomienia i panel administracyjny** | Wątki czatu między użytkownikami (SQLite, polling 1 s), powiadomienia, panel `Moderacja` dla `@admin`. | Zastąpienie pollingu lżejszym mechanizmem (SSE lub WebSocket) albo optymalizacja pollingu, powiadomienia e-mail dla kluczowych zdarzeń (nowa oferta, akceptacja pracy, rezerwacja), zgłoszenia nadużyć i eksport danych RODO. |
| **M8. Bezpieczeństwo, WCAG, testy i wdrożenie** | Testy integracyjne API (`server.test.mjs`) i spójności danych demo (`demo-data.test.mjs`). | Audyt i dostosowanie do **WCAG 2.1 AA**, testy bezpieczeństwa (OWASP ASVS / podstawowe testy penetracyjne), hardening serwera, CI/CD, monitoring/logi, dokumentacja techniczna i instrukcja użytkownika oraz szkolenie dla administracji uczelni. |

---

## 3. Świadomie poza zakresem (Out of Scope)

Aby oferta była wiarygodna budżetowo i terminowo, poniższe elementy **nie wchodzą** w zakres zamówienia podstawowego (mogą zostać wycenione jako osobne zlecenie po uruchomieniu v1.0):

1. **Natywne aplikacje mobilne (iOS / Android)** — system powstaje jako responsywna aplikacja webowa (RWD) dostosowana do smartfonów i tabletów.
2. **Obsługa księgowa, podatkowa i prawna sprzedaży** — wystawianie pełnych faktur VAT po stronie uczelni, rozliczenia PIT/CIT twórców, doradztwo prawne i tworzenie umów przeniesienia praw autorskich.
3. **Automatyczny detektor dzieł generowanych przez AI (ML)** — w wersji 1.0 autentyczność weryfikowana jest przez człowieka (opiekuna/kuratora) w oparciu o galerię WIP, historię pracowni i kontrolę jakości zdjęcia. Automatyczna klasyfikacja AI może być osobnym etapem v2.0 (ze względu na ryzyko fałszywych odrzuceń i wymogi AI Act).
4. **Fizyczna logistyka, pakowanie i ubezpieczenie przesyłek** — system integruje się z operatorami i generuje etykiety, ale za spakowanie, wysyłkę i obsługę szkód odpowiada twórca / galeria.
5. **Obsługa wielojęzyczna (poza PL)** i sprzedaż transgraniczna poza Polską (wersja 1.0 jest w języku polskim i w PLN).
6. **Bieżąca moderacja treści po odbiorze** — po szkoleniu i wdrożeniu moderacją zajmują się pracownicy i kuratorzy wyznaczeni przez Uczelnię.
7. **Migracja historycznych danych z arkuszy Excel / dysków uczelni** (poza jednorazowym importem początkowym do 100 przykładowych profili/prac z uzgodnionego szablonu CSV).
