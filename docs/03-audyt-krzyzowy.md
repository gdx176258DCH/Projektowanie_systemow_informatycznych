# 3. Audyt krzyżowy kodu — procedura i plan dla ArtVint

## 3.1. Status audytu

**Audyt obcego repozytorium: do wykonania po wymianie repozytoriów.** Nie wskazano repozytorium innego zespołu, dlatego nie wpisujemy fikcyjnych ustaleń ani ocen. Poniżej znajduje się formularz raportu, który należy wypełnić podczas 90-minutowego audytu.

**Przegląd własnego ArtVint:** publiczne README i lista plików potwierdzają architekturę ogólną, ale nie wystarczają do potwierdzenia podatności w kodzie. Nie przypisujemy więc konkretnych błędów liniom, których nie zweryfikowano. Poniższe punkty to rejestr obszarów ryzyka do sprawdzenia w plikach `server.mjs`, `script.js`, testach, historii Git i konfiguracji.

## 3.2. Checklista audytu obcego projektu

Oznaczenia: **P** — wykonane; **N** — niewykonane; **ND** — nie dotyczy; **DO SPRAWDZENIA** — brak dowodu.

| Obszar | Co sprawdzić | Dowód / wynik | Status |
|---|---|---|---|
| Sekrety | `.env`, klucze API, hasła, tokeny, prywatne certyfikaty; także `git log -p`, stare commity i przypadkowe pliki `.env`. | [ścieżka, commit, wynik skanera] | DO SPRAWDZENIA |
| Uwierzytelnianie | Hashowanie haseł, rotacja sesji, ciasteczka `HttpOnly`, `Secure`, `SameSite`, wygasanie i unieważnianie sesji. | [dowód] | DO SPRAWDZENIA |
| Autoryzacja | Czy role i właściciel zasobu są sprawdzane na backendzie przy każdym endpointcie; IDOR/BOLA. | [endpoint + scenariusz] | DO SPRAWDZENIA |
| Walidacja | Typ, długość, zakres i format wszystkich wejść; limity rozmiaru requestu i uploadu. | [pole / endpoint] | DO SPRAWDZENIA |
| SQL injection | Parametryzacja zapytań; brak konkatenacji danych użytkownika do SQL. | [miejsce / dowód] | DO SPRAWDZENIA |
| XSS | Escaping w HTML, bezpieczne renderowanie treści, sanityzacja HTML/URL i CSP, jeśli właściwe. | [widok / payload testowy] | DO SPRAWDZENIA |
| CSRF | Ochrona operacji zmieniających stan, polityka `SameSite`, token CSRF przy cookies, kontrola Origin. | [endpoint] | DO SPRAWDZENIA |
| CORS i transport | Dozwolone originy, HTTPS, nagłówki bezpieczeństwa, brak nadmiernie szerokiego CORS. | [konfiguracja] | DO SPRAWDZENIA |
| Zależności | `npm audit`, aktualność paczek, zależności porzucone, licencje i lockfile. | [wynik, data] | DO SPRAWDZENIA |
| RODO | Kategorie danych, cel/podstawa, retencja, dostęp, usuwanie/eksport, umowy z procesorami. | [mapa danych] | DO SPRAWDZENIA |
| AI Act / przejrzystość AI | Czy produkt używa AI; czy użytkownik jest informowany o interakcji lub treściach AI, gdy jest to wymagane. | [funkcja + komunikat] | DO SPRAWDZENIA |
| Obsługa błędów | Czy odpowiedzi nie ujawniają stack trace, sekretów, tokenów ani szczegółów wewnętrznych. | [endpoint / log] | DO SPRAWDZENIA |
| Logowanie | Brak haseł/tokenów/pełnych danych prywatnych w logach; ślad działań administratora. | [przykład logu] | DO SPRAWDZENIA |
| Jakość kodu | Martwy kod, duplikaty, nieużywane zależności, brak obsługi wyjątków, czytelność modułów. | [pliki / przykłady] | DO SPRAWDZENIA |
| Testy i CI | Testy istotnych zachowań, przypadki negatywne i graniczne, powtarzalność CI. | [test / workflow] | DO SPRAWDZENIA |

## 3.3. Rejestr wstępnych ryzyk do weryfikacji w ArtVint

Poniższe wpisy wynikają z opisu działania MVP, a nie z potwierdzonego odczytu implementacji. „Waga wstępna” jest priorytetem przeglądu, nie stwierdzeniem podatności.

| ID | Obszar / miejsce do sprawdzenia | Dlaczego warto sprawdzić | Waga wstępna | Jak zweryfikować |
|---|---|---|---|---|
| AV-AUD-01 | `server.mjs`: autoryzacja endpointów kont, czatu, moderacji i zamówień | README opisuje endpointy publiczne i administracyjne oraz sesje; trzeba potwierdzić kontrolę właściciela i roli w każdej operacji. | Krytyczny, jeśli brak kontroli | Testy negatywne: konto A próbuje odczytać/zmienić dane konta B; zwykły użytkownik wywołuje admin API; użytkownik spoza rozmowy odczytuje wiadomości. |
| AV-AUD-02 | `.env`, `.env.example`, historia commitów | Projekt używa haseł admina, SMTP i klucza DPD w zmiennych środowiskowych. Należy potwierdzić, że prawdziwe sekrety nie trafiły do repo/historii. | Krytyczny, jeśli sekret ujawniony | Sprawdzić `.gitignore`, `git log -p`, skaner sekretów; rotować każdy ujawniony klucz. |
| AV-AUD-03 | `server.mjs`: formularze/rejestracja/reset i limity | Endpointy publiczne mogą być celem enumeracji kont i nadużyć; README potwierdza limity ponownej aktywacji, ale nie pełny zakres. | Ważny | Sprawdzić limity, jednolite komunikaty, walidację, hashowanie haseł/tokenów i odporność na brute force. |
| AV-AUD-04 | `script.js`: renderowanie nazw, opisów, wiadomości i opinii | Teksty pochodzące od użytkownika mogą być wektorem XSS, jeśli wstawiane są jako HTML. | Krytyczny, jeśli występuje niebezpieczne wstawianie | Przejrzeć `innerHTML`, `insertAdjacentHTML`, template strings; testować payloady w polach, które trafiają do UI. |
| AV-AUD-05 | Katalog/zamówienia/portfolio w localStorage | Dane lokalne nie zapewniają wspólnej prawdy i nie powinny być traktowane jako autorytatywne dla transakcji. | Ważny — potwierdzony problem architektoniczny | Sprawdzić, czy backend weryfikuje cenę, właściciela i dostępność; docelowo przenieść zapis domenowy do DB. |
| AV-AUD-06 | Czat odpytywany co sekundę | Wzrost liczby otwartych kart może zwiększać liczbę requestów; historia wymaga kontroli dostępu i paginacji. | Ważny | Zmierzyć requesty przy wielu kartach; testować dostęp do cudzej historii; zweryfikować limity i logi. |
| AV-AUD-07 | Integracje InPost / ORLEN / DPD | Niedostępność, timeouty lub błędna odpowiedź zewnętrzna mogą blokować wybór dostawy. | Ważny | Testy kontraktowe i awaryjne, timeout, cache, walidacja odpowiedzi i bezpieczne logi. |
| AV-AUD-08 | Obrazy w ofertach/portfolio | Należy sprawdzić, czy pliki użytkowników mają limity, sprawdzany MIME/typ, losowe nazwy i nie są serwowane jako wykonywalne. | Ważny | Przegląd uploadu i nagłówków; jeśli nie ma uploadu w MVP, odnotować jako ryzyko przy implementacji. |
| AV-AUD-09 | Dane demo i operacje admina | Przykładowe konta/produkty muszą być wyraźnie oddzielone od danych produkcyjnych. | Drobny/Ważny | Sprawdzić, czy seed demo nie uruchamia się w produkcji i czy konta demo są wyłączone. |

## 3.4. Szablon raportu z audytu obcego repozytorium

Wypełnić podczas rzeczywistego audytu. Każdy problem powinien mieć lokalizację i dowód, nie tylko ogólną opinię.

| ID | Lokalizacja (plik/linia/endpoint) | Problem i dowód | Dlaczego to problem | Waga (krytyczny/ważny/drobny) | Zalecenie | Status po omówieniu |
|---|---|---|---|---|---|---|
| EXT-01 | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] |
| EXT-02 | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] |
| EXT-03 | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] | [do uzupełnienia] |

**Dane spotkania:** repozytorium audytowane: [link]; data; audytorzy; czas 90 min; osoby omawiające; data przekazania raportu.

## 3.5. Plan poprawek ArtVint po audycie własnego kodu

1. Natychmiast: usunąć/rotować ujawnione sekrety; naprawić brak autoryzacji lub XSS/SQL injection, jeśli zostaną potwierdzone.
2. Wysoki priorytet: dodać negatywne testy uprawnień, limity, walidację i bezpieczne komunikaty błędów.
3. Wysoki priorytet produktowy: przenieść zapis katalogu i zamówień na serwer oraz wymusić atomową kontrolę dostępności.
4. Średni priorytet: ograniczyć polling czatu i dodać paginację; dodać obsługę awarii dostawców.
5. Przed produkcją: zakończyć analizę danych osobowych, retencji, podstaw prawnych i procesu obsługi żądań osób.

## 3.6. Decyzje po otrzymaniu raportu

| Problem z raportu | Issue w repo | Priorytet | Osoba odpowiedzialna | Test regresyjny | Status |
|---|---|---|---|---|---|
| [do uzupełnienia] | [link] | [P0–P3] | [osoba] | [nazwa testu] | [status] |
