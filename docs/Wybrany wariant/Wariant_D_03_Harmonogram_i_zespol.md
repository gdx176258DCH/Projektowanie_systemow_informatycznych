# Wariant D (Przetarg) — 03. Harmonogram, zespół i model procesu

## 1. Skład zespołu wykonawcy i stawki

Łączna pracochłonność wdrożenia wynosi **105 osobodni (od)** i jest realizowana w horyzoncie **14 tygodni kalendarzowych** (7 dwutygodniowych sprintów) przez zespół 4-osobowy pracujący w niepełnym zaangażowaniu równoległym (dzięki czemu koszt nie rośnie, a czas uwzględnia recenzje i odbiory po stronie Uczelni).

| Rola w zespole | Główne obszary odpowiedzialności | Stawka dzienna (netto) | Alokacja łączna (od) | Koszt łączny (netto) |
| --- | --- | ---: | ---: | ---: |
| **PM / Analityk biznesowy** | Kontakt z Uczelnią, OPZ, priorytetyzacja, odbiory, ryzyka, dokumentacja użytkownika, szkolenie | 1 400 zł/od | 12 od | 16 800 zł |
| **Tech Lead / Architekt Backend** | Architektura PostgreSQL, migracja danych z `localStorage`/SQLite, API, SSO/RBAC, płatności i kurierzy | 1 600 zł/od | 38 od | 60 800 zł |
| **Programista Full-stack (FE / UX / WCAG)** | Interfejs webowy (RWD), katalog, galeria WIP, kalendarz wystaw, certyfikat QR, WCAG 2.1 AA | 1 300 zł/od | 35 od | 45 500 zł |
| **DevOps / QA & Security Specialist** | S3/CI/CD/monitoring, testy integracyjne i E2E, audyt bezpieczeństwa OWASP, testy dostępności | 1 400 zł/od | 20 od | 28 000 zł |
| **RAZEM** | | *1 439,05 zł/od (średnia)* | **105 od** | **151 100 zł** |

**Zaangażowanie wymagane po stronie Zamawiającego (Uczelni):**
- 1 osoba decyzyjna (Product Owner po stronie Uczelni / galerii) — ok. 2–3 godz./tydzień na demo i odbiory etapowe.
- 1 kontakt techniczny z działu IT Uczelni — jednorazowa pomoc przy konfiguracji SSO / domeny uczelnianej.
- 2–3 kuratorów / studentów do testów akceptacyjnych (UAT) w tygodniach 11–13.

---

## 2. Wybór modelu procesu realizacji

**Wybrany model: hybrydowy (iteracyjno-przyrostowy — „Scrum wewnątrz, kamienie milowe i bramki odbiorowe na zewnątrz”).**

| Model | Zaleta | Problem w tym przetargu |
| --- | --- | --- |
| **Czysto kaskadowy (Waterfall)** | Przewidywalna dokumentacja i płatności za etapy wymagane przez instytucje publiczne. | Uczelnia zobaczyłaby działający system dopiero pod koniec projektu — późne wykrycie problemów z SSO, płatnościami lub UX pracowni/WIP. |
| **Czysty zwinny (Scrum / Time & Materials)** | Szybkie zbieranie feedbacku od kuratorów i studentów co 2 tygodnie. | Trudny do przyjęcia w przetargu publicznym, który wymaga **stałego budżetu, zdefiniowanego zakresu i formalnych odbiorów**. |
| **Wybrany: Hybrydowy (iteracyjno-przyrostowy)** | Łączy **stałą cenę i 4 formalne kamienie milowe (odbiory)** z dwutygodniowymi sprintami i demo działającego przyrostu na środowisku testowym (staging). | Wymaga dyscypliny w zarządzaniu zmianą (każde nowe żądanie spoza OPZ wchodzi jako zmiana zakresu / budżet z rezerwy). |

---

## 3. Harmonogram (14 tygodni, 7 sprintów) — wykres Gantta

```text
Zadanie / Etap                          | T1 T2 | T3 T4 | T5 T6 | T7 T8 | T9 T10| T11 T12| T13 T14|
----------------------------------------+-------+-------+-------+-------+-------+--------+--------+
1.1 Analiza, OPZ, makiety, architektura | ██ ██ |       |       |       |       |        |        |
2.1 Migracja DB (PG) + przepisanie API  |       | ██ ██ | ██ ██ |       |       |        |        |
2.2 Magazyn mediów S3 + backupy         |       |       | ██ ██ |       |       |        |        |
3.1 RBAC (4 role) + SSO/domena + audit  |       |       |       | ██ ██ |       |        |        |
4.1 Katalog, filtry, kolekcje, SEO      |       |       |       | ██ ██ |       |        |        |
5.1 Moduł WIP + akceptacja + QR cert.   |       |       |       |       | ██ ██ |        |        |
6.1 Kalendarz wystaw/targów + rezerw.   |       |       |       |       | ██ ██ |        |        |
7.1 Płatności online + eksport księgowy |       |       |       |       |       | ██  ██ |        |
7.2 Etykiety kurierskie + statusy       |       |       |       |       |       | ██  ██ |        |
8.1 Czat/powiadomienia + eksport RODO   |       |       |       |       |       | ██  ██ |        |
9.1 WCAG 2.1 AA, OWASP, testy E2E/UAT   |       |       |       |       |       |        | ██  ██ |
10.1 CI/CD, prod, import, szkolenie     |       |       |       |       |       |        | ██  ██ |
----------------------------------------+-------+-------+-------+-------+-------+--------+--------+
Kamienie milowe (odbiory formalne):           M1            M2            M3                 M4
```

*Legenda: `██` = aktywne prace w danym tygodniu; `T1–T14` = tygodnie kalendarzowe od podpisania umowy.*

---

## 4. Kamienie milowe i odbiory formalne

| Kamień milowy | Termin | Zakres odbioru (Definition of Done) | Powiązane płatności (propozycja) |
| --- | --- | --- | ---: |
| **M1 — Koncepcja i architektura** | Koniec **T2** | Zatwierdzony doprecyzowany OPZ, makiety kluczowych ekranów (katalog, WIP, kalendarz wystaw, panel opiekuna), schemat PostgreSQL i plan integracji SSO/płatności. | **15%** ceny wdrożenia |
| **M2 — Fundament backendowy i dostęp** | Koniec **T6** | Działające środowisko staging: pełna migracja danych z `localStorage`/SQLite do PostgreSQL, magazyn S3 + automatyczne backupy, podstawowe API katalogu i kont. | **25%** ceny wdrożenia |
| **M3 — Komplet funkcji biznesowych (Code Freeze)** | Koniec **T12** | Gotowe RBAC + SSO/domena, galeria WIP + QR certyfikat, kalendarz wystaw z rezerwacjami, płatności online (sandbox → test), etykiety kurierskie, czat/e-mail i eksport RODO. | **35%** ceny wdrożenia |
| **M4 — Odbiór końcowy i uruchomienie (Go-Live)** | Koniec **T14** | Pozytywne testy UAT Uczelni, raport WCAG 2.1 AA i testów bezpieczeństwa (brak błędów krytycznych/wysokich), wdrożenie produkcyjne, import do 100 prac, dokumentacja, szkolenie. | **25%** ceny wdrożenia |

*(Po odbiorze **M4** rozpoczyna się **12-miesięczny okres gwarancji oraz świadczenia SLA**, rozliczany ryczałtowo co miesiąc lub kwartalnie.)*
