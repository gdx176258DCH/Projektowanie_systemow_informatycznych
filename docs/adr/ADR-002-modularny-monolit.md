# ADR-002: Modularny monolit Node.js zamiast mikroserwisów

- **Status:** proponowana decyzja dla architektury docelowej
- **Data:** 2026-12-07
- **Dotyczy:** US-03, US-07, US-11, NFR-01, NFR-02, NFR-04

## Kontekst

MVP ma pojedynczy backend Node.js (`server.mjs`). Backlog po rundzie inwestorskiej rozszerza produkt o konfigurację dostawy, negocjacje, płatności i prowizje, wyróżnienia ofert, WIP, wydarzenia i reklamy. Jednocześnie NFR-04 wymaga trwałości i spójności danych, a zakup unikatowego dzieła łączy kilka kroków, które muszą być obsłużone w spójny sposób. NFR-02 wymaga szybkiego katalogu i wyników punktów odbioru.

Wprowadzenie mikroserwisów na obecnym etapie oznaczałoby więcej wdrożeń, komunikacji sieciowej, monitoringu i problemów z transakcjami rozproszonymi. Zespół rozwija jeden produkt i potrzebuje architektury, którą może samodzielnie utrzymać.

## Decyzja

Utrzymujemy **jeden backend Node.js jako modularny monolit**, z jasno oddzielonymi modułami domenowymi:

1. `auth` — rejestracja, aktywacja, logowanie, sesje i blokady,
2. `catalog` — kategorie, oferty, wyszukiwanie i portfolio,
3. `delivery` — ustawienia artysty, wybór przewoźnika i punktów odbioru,
4. `negotiation` — propozycje, akceptacja i cena negocjowana,
5. `orders` — koszyk, zamówienia i status dostępności dzieła,
6. `payments` — komunikacja z operatorem, status płatności i idempotencja,
7. `monetization` — prowizje i płatne wyróżnienia,
8. `moderation` — kontrola ofert i kont,
9. `media` — metadane zdjęć i WIP,
10. `events` — targi, wystawy i rezerwacje,
11. `advertising` — oznaczone sloty reklamowe,
12. `messaging` — rozmowy i wiadomości.

Moduły komunikują się przez jasno nazwane usługi/interfejsy wewnętrzne. Integracje z e-mailem, operatorem płatności i API przewoźników są izolowane w adapterach, aby można było je wymieniać bez przebudowy logiki domenowej. Wspólna transakcja zakupu jest obsługiwana w ramach backendu i PostgreSQL.

## Konsekwencje pozytywne

- zachowana zostaje prostota uruchomienia, testowania i wdrożenia jednego backendu,
- łatwiej zachować jedną transakcję dla rezerwacji dzieła, zamówienia, płatności i prowizji (NFR-04, US-11),
- moduły można testować niezależnie na poziomie jednostkowym i integracyjnym,
- adaptery odcinają logikę biznesową od szczegółów API przewoźników/operatora płatności,
- w razie wzrostu obciążenia można skalować bezstanowy backend poziomo, a później wydzielić najbardziej obciążony moduł na podstawie pomiarów.

## Konsekwencje negatywne / koszty

- granice modułów trzeba konsekwentnie utrzymywać; bez dyscypliny monolit może stać się silnie sprzężonym kodem,
- awaria całego procesu backendu może wpływać na kilka funkcji równocześnie,
- skalowanie pojedynczych modułów jest ograniczone, dopóki działają w jednym procesie,
- wspólna baza wymaga jasnych reguł dostępu do tabel i migracji schematu.

## Związek z wymaganiami niefunkcjonalnymi

- **NFR-01:** centralne egzekwowanie autoryzacji i blokad kont w jednym backendzie ogranicza ryzyko rozbieżnych reguł dostępu.
- **NFR-02:** moduł katalogu/dostawy może korzystać z indeksów i cache; integracje zewnętrzne można ograniczyć timeoutami i adapterami.
- **NFR-04:** jeden backend i jedna baza ułatwiają transakcyjne zapisy zamówień, płatności, prowizji i wiadomości.

## Weryfikacja decyzji

1. Moduły mają oddzielne katalogi/warstwy i nie odwołują się bezpośrednio do prywatnych szczegółów innych modułów.
2. Test integracyjny potwierdza zakup i naliczenie prowizji w jednym poprawnym przepływie.
3. Testy adapterów potwierdzają obsługę timeoutu i błędów API przewoźnika oraz operatora płatności.
4. Pomiar obciążeniowy identyfikuje rzeczywiste wąskie gardło przed decyzją o wydzieleniu mikroserwisu.
