# ADR-001: PostgreSQL jako wspólna baza danych ArtVint

- **Status:** proponowana decyzja dla architektury docelowej
- **Data:** 2026-12-07
- **Dotyczy:** US-06, US-09, US-11, NFR-01, NFR-04

## Kontekst

W backlogu zadania 1 wskazano, że MVP zapisuje konta po stronie serwera, natomiast katalog/oferty, portfolio i zamówienia wymagają migracji z `localStorage`. NFR-04 wymaga, aby konta, oferty, zamówienia, negocjacje i wiadomości były zapisywane po stronie serwera z zachowaniem spójności transakcyjnej. US-06 wymaga wspólnych danych niezależnie od przeglądarki i urządzenia. US-11 dodatkowo wymaga poprawnego zapisu płatności i prowizji.

Pozostawienie `localStorage` jako źródła prawdy powodowałoby różne stany katalogu i zamówień u różnych użytkowników. Rozbudowanie osobnych lokalnych struktur nie rozwiązuje problemu współdzielenia i atomowego zakupu unikatowego dzieła.

## Decyzja

W architekturze docelowej **PostgreSQL będzie jedynym trwałym źródłem prawdy dla danych domenowych**. Backend Node.js będzie pośredniczył w każdym odczycie i zapisie danych. Migracji podlegają co najmniej: konta/sesje, profile i oferty, portfolio/media (metadane), negocjacje, zamówienia, wiadomości, płatności, prowizje, ustawienia dostawy i rezerwacje wydarzeń.

`localStorage` może pozostać wyłącznie dla niesensytywnych danych pomocniczych interfejsu (np. preferencje widoku), nie dla statusów ofert, zamówień ani płatności. Hasła i tokeny sesyjne przechowujemy jako bezpieczne skróty. Zmiana statusu dzieła, utworzenie zamówienia, zapis płatności i prowizji będą chronione transakcjami oraz ograniczeniami integralności.

## Konsekwencje pozytywne

- dane katalogu i zamówień są wspólne między kupującym i artystą oraz między urządzeniami (US-06),
- możliwe jest wymuszenie kluczy obcych, unikalności i spójności relacji,
- transakcja może atomowo zmieniać status pracy i tworzyć zamówienie, co ogranicza ryzyko podwójnej sprzedaży,
- płatność i prowizja mogą być zapisywane w spójny sposób (US-11),
- można tworzyć indeksy wspierające NFR-02.

## Konsekwencje negatywne / koszty

- trzeba przygotować migrację i walidację danych z `localStorage` oraz istniejącego SQLite,
- dochodzi odpowiedzialność za kopie zapasowe, aktualizacje, monitoring i uprawnienia bazy,
- backend musi obsłużyć błędy sieciowe i transakcje; UI nie może samodzielnie uznawać zakupu za zakończony,
- trzeba zaprojektować mapowanie istniejących struktur na docelowy ERD; backlog nie zawiera pełnego aktualnego schematu.

## Weryfikacja decyzji

1. Dwie różne przeglądarki widzą tę samą nową ofertę po jej opublikowaniu.
2. Odświeżenie strony i ponowne logowanie nie usuwa oferty ani zamówienia.
3. Dwie równoległe próby zakupu jednej unikatowej pracy kończą się najwyżej jednym opłaconym zamówieniem.
4. Powtórzone potwierdzenie operatora płatności nie tworzy drugiej prowizji.
5. Wylogowanie, zmiana hasła lub blokada konta unieważnia odpowiednie sesje (NFR-01).
