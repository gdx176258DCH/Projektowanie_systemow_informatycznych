# Wariant D (Przetarg) — 05. Dziennik decyzji, użycie AI i wnioski pod prezentację

## 1. Role w zespole

| Rola (wg instrukcji zadania)            | Osoba     | Zakres odpowiedzialności                                                                      |
| --------------------------------------- | --------- | --------------------------------------------------------------------------------------------- |
| **Moderator**                           | Michał    | Prowadzi dyskusję, pilnuje planu pracy i dba o głos każdego członka zespołu.                  |
| **Strażnik czasu**                      | Dominik   | Kontroluje czas na każdy z 5 kroków Wariantu D i bufor na podsumowanie.                       |
| **Protokolant**                         | Sebastian | Prowadzi dziennik decyzji, zapisuje założenia, rozbieżności i użycie AI.                      |
| **Pozostali członkowie / współautorzy** | Mateusz   | Weryfikują zakres MVP vs. prod, szacują WBS (`O1–O4`), dopracowują harmonogram, SLA i ryzyka. |

---

## 2. Dziennik decyzji i założeń

| Nr     | Typ                    | Decyzja / Założenie                                                                                                                                                                                                                                                                                     | Uzasadnienie / status                                                                                                                                                                                                                |
| ------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **D1** | Decyzja                | Wybrano **Wariant D (Przetarg)** oraz jako Zamawiającego przyjęto modelową **publiczną uczelnię artystyczną (np. Akademię Sztuk Pięknych)**.                                                                                                                                                            | Najlepiej łączy obecny zakres prototypu ArtVint (Pracownie, moderacja, certyfikat autentyczności, wystawy, dostawy) z wymogami instytucji publicznej (WCAG, RODO, SLA, budżet).                                                      |
| **D2** | Założenie              | **Założenie:** Sprzedaż prac studentów rozlicza **galeria/fundacja przy uczelni lub operator płatności (model split/escrow)**. Platforma nie prowadzi księgowości podatkowej ani umów przeniesienia praw autorskich.                                                                                    | Uczelnie publiczne mają ograniczenia formalno-podatkowe przy bezpośredniej sprzedaży dzieł; takie założenie chroni spójność oferty i ogranicza ryzyko prawne.                                                                        |
| **D3** | Założenie              | **Założenie:** Wersja 1.0 jest **responsywną aplikacją webową (PL / PLN)**. Aplikacje mobilne (iOS/Android) oraz automatyczny detektor AI (ML) świadomie pozostają **poza zakresem**.                                                                                                                   | Ogranicza koszt, termin i ryzyko prawne (AI Act / fałszywe odrzucenia autentycznych prac studenckich); weryfikację wykonuje człowiek na podstawie galerii WIP i jakości zdjęcia.                                                     |
| **D4** | Założenie              | **Założenie:** 1 osobodzień (od) = **8 godzin** efektywnej pracy, a stawki dzienne netto to: PM 1 400 zł, Backend/Tech Lead 1 600 zł, Full-stack/FE & WCAG 1 300 zł, DevOps/QA & Security 1 400 zł.                                                                                                     | Realistyczne rynkowe stawki netto dla małego zespołu software house / zespołu wdrożeniowego w Polsce (średnia ważona 1 439,05 zł/od).                                                                                                |
| **D5** | Założenie              | **Założenie:** Koszt infrastruktury chmurowej w UE wynosi **800 zł netto/mies.** (9 600 zł/rok), a pakiet utrzymania i SLA **2 400 zł netto/mies.** (28 800 zł/rok).                                                                                                                                    | Wystarczające dla skali uczelnianej (do kilku tys. prac, kilkaset–kilka tys. odwiedzających miesięcznie); opłaty transakcyjne operatorów płatności i kurierów są kosztem zmiennym po stronie Zamawiającego.                          |
| **D6** | Założenie              | **Założenie:** Rezerwa na ryzyko wynosi **15% kosztu pracy wdrożeniowej** (`22 665 zł netto`) i jest uruchamiana wyłącznie po akceptacji Zamawiającego.                                                                                                                                                 | Zwiększa wiarygodność oferty (zamiast nierealistycznie zaniżać wycenę) i zabezpiecza niepewności integracyjne (SSO, płatności, WCAG).                                                                                                |
| **D7** | Decyzja                | Wybrano **model hybrydowy** realizacji (dwutygodniowe sprinty + 4 formalne bramki odbiorowe `M1–M4` w horyzoncie 14 tygodni).                                                                                                                                                                           | Przetarg wymaga stałego budżetu i odbiorów etapowych, a iteracyjne demo ogranicza ryzyko, że kuratorzy zobaczą system dopiero na końcu.                                                                                              |
| **D8** | Decyzja (spór zespołu) | **Rozstrzygnięcie rozbieżności przy `WBS 7.1` (płatności online):** szacunki wahały się od **7 do 15 od** (rozrzut 8 od). Uzgodniono **12 od** (plus bufor z rezerwy 15%).                                                                                                                              | `O1` wycenił sam checkout („happy path”), a `O2`/`O4` doliczyli webhooki, idempotentność, zwroty, sandbox i eksport księgowy. Odrzucono minimalny wariant `7 od`, ale uproszczono model rozliczeń w v1.0 (brak własnej księgowości). |
| **D9** | Użycie AI              | **Zapis użycia AI:** Asystent AI (Antigravity / Gemini) został użyty do: analizy dopasowania Wariantu D do projektu ArtVint, wygenerowania roboczych szablonów dokumentów `Wariant_D_01`–`05`, propozycji struktury WBS, ryzyk, SLA oraz sprawdzenia spójności obliczeń. | **Odpowiedzialność zespołu:** przed prezentacją zespół musi zweryfikować indywidualne szacunki `O1–O4`, wpisać prawdziwe role/imiona oraz upewnić się, że każdy członek potrafi obronić każdą liczbę i decyzję.                      |

---

## 3. Ściąga na prezentację (wszystkie wymagane punkty z PDF)

1. **Wybrany wariant, scenariusz i założenia:**
   - Wariant **D — Przetarg**; Zamawiający: publiczna uczelnia artystyczna (ASP) szukająca platformy do prezentacji i sprzedaży prac studentów.
   - Kluczowe założenia: rozliczenia przez fundację/sklep uczelni (operator płatności), weryfikacja autentyczności przez człowieka + WIP (bez detektora AI w v1.0), web RWD w PL/PLN.
2. **Streszczenie oferty i cena końcowa:**
   - Wdrożenie w **14 tygodni** (`105 od`, 4 role, model hybrydowy, 4 odbiory `M1–M4`) + **12 mies. hostingu i SLA** (uptime 99,5%, P1 reakcja 2 h / naprawa 6 h).
   - Cena końcowa: **212 165,00 zł netto** (`260 962,95 zł brutto`), w tym:
     - praca: **151 100 zł** (71,2%),
     - utrzymanie i SLA: **28 800 zł** (13,6%),
     - rezerwa na ryzyko (15% pracy): **22 665 zł** (10,7%),
     - infrastruktura chmurowa UE: **9 600 zł** (4,5%).
3. **Największa pozycja w wycenie:**
   - **`WBS 2.1` — Migracja bazy danych (`localStorage` + SQLite → PostgreSQL) i przepisanie API: `17 od` / `25 900 zł netto`** (16,2% czasu, 17,1% kosztu pracy).
4. **Zadanie, przy którym szacunki najbardziej się różniły (i jak rozstrzygnęliście):**
   - **`WBS 7.1` — Integracja płatności online: rozrzut `8 od` (`O1 = 7 od` vs. `O2 = 15 od`) → uzgodniono `12 od`.**
   - Powód: różnica między samym checkoutem a obsługą webhooków, zwrotów, błędów, sandboxu i eksportu dla księgowości fundacji.
5. **Jeden wniosek dla naszej aplikacji ArtVint (co zmienimy po tym ćwiczeniu):**
   - **Priorytetem technicznym nr 1** jest **przeniesienie katalogu dzieł, portfolio, zamówień i opinii z `localStorage` do bazy danych na backendzie** (oraz wydzielenie modułu mediów) — dopóki te dane siedzą w przeglądarce, stanowią największy koszt i ryzyko przed jakimkolwiek realnym wdrożeniem (nawet pilotażowym na jednej uczelni).
   - Dodatkowo: warto jak najwcześniej dodać **dedykowaną galerię WIP** i prostą **rolę kuratora/opiekuna**, bo to one budują największą przewagę ArtVint nad zwykłym sklepem czy Vinted.

