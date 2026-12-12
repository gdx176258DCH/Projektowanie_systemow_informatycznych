# 1. Wymagania i backlog po rundzie inwestorskiej — ArtVint

## 1.1. Kontekst produktu

ArtVint to serwis łączący twórców rękodzieła z osobami kupującymi. Zakres widoczny w README obejmuje katalog prac, portfolio artystów, konta z aktywacją e-mail, ulubione, zamówienia, opinie, zapytania o prace na wymiar, czat, moderację oraz wyszukiwanie punktów odbioru. Obecne MVP jest hybrydowe: konta, sesje, dane resetu, blokady e-mail i czat zapisują się w SQLite, natomiast katalog, zamówienia i portfolio korzystają z lokalnych danych przeglądarki.

**Problem produktowy do rozwiązania:** użytkownik powinien móc bezpiecznie znaleźć unikatową pracę, skontaktować się z twórcą i złożyć zamówienie, a twórca powinien móc zarządzać ofertą i realizacją zamówień niezależnie od urządzenia, na którym się zalogował.

## 1.2. Pytania i wątpliwości po rundzie inwestorskiej

Nie przekazano notatek ani transkrypcji z rundy inwestorskiej. Poniższe punkty są zatem listą **prawdopodobnych pytań do potwierdzenia z zespołem**, nie przypisujemy ich inwestorowi jako dosłownych wypowiedzi.

| Pytanie do wyjaśnienia | Dlaczego ma znaczenie | Decyzja | Sposób postępowania |
|---|---|---|---|
| Czy oferta, koszyk i zamówienia są widoczne po zalogowaniu na innym urządzeniu? | Obecnie część danych jest lokalna dla przeglądarki. | **Zmieniamy produkt** | Przenieść katalog, portfolio i zamówienia do centralnego API i bazy. |
| Jak serwis zapobiega sprzedaży tej samej unikatowej pracy dwóm osobom? | Dzieła rękodzielnicze często mają pojedynczą sztukę. | **Zmieniamy produkt** | Atomowa rezerwacja/zmiana statusu i kontrola dostępności przy składaniu zamówienia. |
| Czy ArtVint sam obsługuje płatność, czy tylko przekazuje zamówienie do twórcy? | Wpływa na model zamówień, bezpieczeństwo i obowiązki prawne. | **Sprawdzamy fakty** | Ustalić zakres MVP, operatora płatności, prowizje i odpowiedzialność stron. Nie przechowywać danych kart. |
| Jakie są zasady dostawy, kosztów, zwrotów i reklamacji? | Kupujący musi znać warunki przed złożeniem zamówienia. | **Sprawdzamy fakty** | Zebrać decyzje biznesowe i skonsultować obowiązki sprzedawcy/platformy. |
| Kto może publikować dzieła i jak przebiega moderacja? | Jakość i wiarygodność katalogu. | **Zmieniamy produkt** | Jawny status oferty, powód odrzucenia i możliwość ponownego przesłania. |
| Jak użytkownik rozpoznaje autentyczność dzieła i certyfikatu? | Zaufanie do rękodzieła i ograniczenie nadużyć. | **Sprawdzamy fakty** | Określić, czy certyfikat jest funkcją rzeczywistą, czy wyłącznie demonstracyjną. |
| Co się dzieje, gdy API operatora punktów odbioru jest niedostępne? | Zewnętrzna zależność może zatrzymać zamówienie. | **Zmieniamy produkt** | Obsłużyć timeout, komunikat i ponowienie; nie udawać aktualności danych. |
| Jakie dane osobowe zbieramy i jak użytkownik może usunąć konto? | RODO, retencja, bezpieczeństwo. | **Sprawdzamy fakty** | Zmapować dane, podstawy prawne, retencję, eksport i usuwanie. |
| Na czym platforma zarabia? | Prowizja, abonament lub opłaty wpływają na architekturę i UX. | **Sprawdzamy fakty** | Wywiad z prowadzącym w roli klienta/właściciela produktu. |
| Jak obsłużymy wzrost liczby użytkowników i wiadomości? | Wydajność oraz koszty hostingu. | **Zmieniamy produkt** | Centralna baza, paginacja, limity, cache i ograniczenie częstotliwości odpytywania czatu. |
| Czy potrzebujemy rekomendacji AI lub automatycznego generowania opisów? | Funkcja kosztowna, ryzyka jakości i przejrzystości AI. | **Świadomie ignorujemy na teraz** | Nie wprowadzać AI do ścieżki zakupu bez potwierdzonej potrzeby; ponownie ocenić po walidacji rynku. |

## 1.3. Wywiad 15-minutowy z prowadzącym w roli klienta

**Status:** do przeprowadzenia. Nie zastępujemy prawdziwego wywiadu wymyślonymi odpowiedziami.

### Proponowany przebieg

| Czas | Pytanie / aktywność | Co zanotować |
|---|---|---|
| 0–2 min | „Proszę opowiedzieć, jak obecnie kupuje lub sprzedaje Pan/Pani rękodzieło”. | Kontekst i obecne obejścia. |
| 2–5 min | „Co jest najtrudniejsze w znalezieniu wiarygodnej pracy i twórcy?” | Najważniejsze problemy i częstotliwość. |
| 5–8 min | „Co musi być jasne przed wysłaniem zamówienia?” | Informacje o cenie, dostępności, dostawie, zwrocie i płatności. |
| 8–11 min | „Jak twórca powinien zarządzać ofertą i kontaktem z kupującym?” | Potrzeby sprzedawcy i statusy. |
| 11–13 min | „Co zbudowałoby lub zniszczyło zaufanie do platformy?” | Moderacja, opinie, autentyczność, prywatność. |
| 13–15 min | „Gdybyśmy mogli poprawić tylko jedną rzecz, co dałoby największą wartość?” | Priorytet klienta i cytat za zgodą. |

### Notatka z wywiadu — do uzupełnienia

- Data / osoba prowadząca:
- Rola rozmówcy:
- Najważniejszy problem klienta:
- Cytaty (bez danych wrażliwych):
- Nowe wymagania:
- Co zmieniamy w backlogu:
- Co wymaga weryfikacji:
- Co świadomie odkładamy:

## 1.4. Backlog user stories

Status MVP ustalono na podstawie opisu README. „Częściowo” oznacza, że funkcja występuje w wersji demo lub jest rozproszona między przeglądarką a backendem. Nie jest to wynik testu akceptacyjnego.

### US-01 — przeglądanie katalogu

**Jako** gość, **chcę** przeglądać dostępne rękodzieło bez zakładania konta, **aby** ocenić ofertę przed rejestracją.

- **MoSCoW:** Must have. **MVP:** Tak.
- **Given** użytkownik nie jest zalogowany, **When** otwiera katalog, **Then** widzi listę opublikowanych prac i ich podstawowe informacje.
- **Given** katalog zawiera prace sprzedane, **When** użytkownik ogląda ofertę, **Then** status dostępności jest wyraźnie odróżniony od oferty dostępnej.

### US-02 — wyszukiwanie i filtrowanie

**Jako** kupujący, **chcę** filtrować katalog po kategorii, cenie i dostępności, **aby** szybciej znaleźć odpowiednią pracę.

- **MoSCoW:** Should have. **MVP:** Niepotwierdzone w README — sprawdzić w UI.
- **Given** katalog zawiera prace o różnych kategoriach i cenach, **When** ustawiam filtry, **Then** widzę tylko prace spełniające wszystkie wybrane warunki.
- **Given** żaden wynik nie spełnia filtrów, **When** zatwierdzam wyszukiwanie, **Then** widzę pusty stan z możliwością wyczyszczenia filtrów.

### US-03 — rejestracja i aktywacja konta

**Jako** nowy użytkownik, **chcę** założyć konto i potwierdzić adres e-mail, **aby** bezpiecznie korzystać z funkcji wymagających logowania.

- **MoSCoW:** Must have. **MVP:** Tak.
- **Given** podaję poprawne dane i unikalny adres e-mail, **When** wysyłam formularz rejestracji, **Then** konto oczekuje na aktywację, a system wysyła link aktywacyjny.
- **Given** używam ważnego tokenu aktywacyjnego, **When** potwierdzam konto, **Then** konto zostaje aktywowane i mogę się zalogować.
- **Given** token jest niepoprawny, wygasł lub był użyty, **When** próbuję aktywować konto, **Then** system odmawia aktywacji i wyświetla bezpieczny komunikat.

### US-04 — odzyskiwanie dostępu

**Jako** użytkownik, **chcę** zresetować zapomniane hasło, **aby** odzyskać dostęp do konta.

- **MoSCoW:** Must have. **MVP:** Tak.
- **Given** podaję adres e-mail, **When** proszę o reset hasła, **Then** system nie ujawnia, czy konto istnieje, i stosuje limit żądań.
- **Given** używam ważnego linku resetującego, **When** zapisuję nowe hasło, **Then** hasło zostaje zmienione, token unieważniony, a dotychczasowe sesje konta zakończone.
- **Given** link jest starszy niż 10 minut lub został wykorzystany, **When** próbuję go użyć, **Then** reset jest odrzucony.

### US-05 — zarządzanie profilem twórcy

**Jako** artysta, **chcę** edytować opis i portfolio, **aby** zaprezentować swoją twórczość kupującym.

- **MoSCoW:** Must have. **MVP:** Częściowo (portfolio opisane jako dane lokalne przeglądarki).
- **Given** jestem zalogowany jako właściciel profilu, **When** zapisuję poprawne dane profilu, **Then** zmiany są widoczne po ponownym zalogowaniu na innym urządzeniu.
- **Given** próbuję edytować cudzy profil, **When** wysyłam żądanie, **Then** system odmawia dostępu.

### US-06 — dodawanie i edycja pracy

**Jako** artysta, **chcę** dodawać i edytować ofertę rękodzieła, **aby** prezentować aktualnie dostępne prace.

- **MoSCoW:** Must have. **MVP:** Częściowo (lokalne dane katalogu/portfolio; zakres publikacji wymaga sprawdzenia).
- **Given** podaję tytuł, opis, cenę i wymagane zdjęcie, **When** zapisuję ofertę, **Then** system waliduje pola i zapisuje pracę przypisaną do mojego konta.
- **Given** cena jest ujemna, opis pusty albo plik ma niedozwolony typ/rozmiar, **When** wysyłam formularz, **Then** oferta nie zostaje opublikowana i otrzymuję wskazanie błędnych pól.
- **Given** oferta została sprzedana lub wycofana, **When** zmieniam jej status, **Then** kupujący nie może złożyć nowego zamówienia na tę pracę.

### US-07 — moderacja ofert

**Jako** administrator, **chcę** zatwierdzać lub odrzucać zgłoszone prace, **aby** katalog spełniał standardy jakości i bezpieczeństwa.

- **MoSCoW:** Must have. **MVP:** Częściowo (README opisuje przykłady stanów i konta do moderacji; pełny proces wymaga weryfikacji).
- **Given** oferta oczekuje na moderację, **When** administrator ją zatwierdza, **Then** otrzymuje status opublikowanej.
- **Given** administrator odrzuca ofertę, **When** zapisuje decyzję, **Then** oferta otrzymuje status odrzuconej, a twórca widzi powód.
- **Given** zwykły użytkownik próbuje wykonać decyzję moderacyjną, **When** wysyła żądanie, **Then** system odmawia dostępu.

### US-08 — zapisywanie ulubionych

**Jako** kupujący, **chcę** zapisywać prace jako ulubione, **aby** wrócić do nich później.

- **MoSCoW:** Should have. **MVP:** Częściowo (konto demonstracyjne pokazuje ulubione; trwałość centralna wymaga potwierdzenia).
- **Given** jestem zalogowany i oglądam dostępną pracę, **When** dodaję ją do ulubionych, **Then** pojawia się na mojej liście.
- **Given** wylogowuję się i loguję na innym urządzeniu, **When** otwieram ulubione, **Then** lista jest taka sama.

### US-09 — zapytanie o pracę na wymiar

**Jako** kupujący, **chcę** wysłać twórcy zapytanie o wykonanie pracy na zamówienie, **aby** uzgodnić szczegóły przed zakupem.

- **MoSCoW:** Should have. **MVP:** Częściowo (README potwierdza zapytania Custom kierowane do czatu; trwałość i walidacja do sprawdzenia).
- **Given** jestem zalogowany na koncie kupującego, **When** wysyłam opis zapytania do twórcy, **Then** zapytanie trafia do właściwego wątku rozmowy.
- **Given** nie jestem zalogowany lub opis jest pusty, **When** próbuję wysłać zapytanie, **Then** system blokuje wysłanie i wyświetla komunikat.

### US-10 — komunikacja z twórcą

**Jako** kupujący lub twórca, **chcę** prowadzić rozmowę w aplikacji, **aby** uzgadniać szczegóły pracy bez ujawniania prywatnych danych kontaktowych.

- **MoSCoW:** Should have. **MVP:** Tak w trybie serwerowym.
- **Given** jestem zalogowany, **When** wysyłam wiadomość do uprawnionego rozmówcy, **Then** wiadomość zostaje zapisana i widoczna w historii właściwej rozmowy.
- **Given** próbuję odczytać rozmowę, której nie jestem uczestnikiem, **When** wysyłam żądanie, **Then** system odmawia dostępu.
- **Given** serwer jest niedostępny, **When** próbuję wysłać wiadomość, **Then** widzę informację o błędzie, a aplikacja nie pokazuje niepotwierdzonego wysłania.

### US-11 — składanie zamówienia z punktem odbioru

**Jako** kupujący, **chcę** złożyć zamówienie i wybrać punkt odbioru, **aby** kupić wybraną pracę z dogodną dostawą.

- **MoSCoW:** Must have. **MVP:** Częściowo (zamówienia lokalne; backend pobiera punkty InPost, ORLEN Paczka i DPD Pickup).
- **Given** jestem zalogowany, a praca jest dostępna, **When** wybieram punkt odbioru i potwierdzam zamówienie, **Then** zamówienie zostaje zapisane centralnie z kopią ceny i danych pracy z chwili zakupu.
- **Given** praca została w międzyczasie sprzedana, **When** zatwierdzam zamówienie, **Then** system odrzuca zamówienie i nie tworzy drugiej sprzedaży.
- **Given** katalog punktów odbioru jest niedostępny, **When** wyszukuję punkt, **Then** dostaję komunikat o chwilowym problemie i mogę ponowić próbę.

### US-12 — obsługa statusu zamówienia przez twórcę

**Jako** twórca, **chcę** aktualizować status zamówienia, **aby** kupujący wiedział, na jakim etapie jest realizacja.

- **MoSCoW:** Must have. **MVP:** Częściowo (zamówienia są w danych lokalnych; centralna obsługa do wykonania).
- **Given** zamówienie należy do mojego konta, **When** zmieniam status na do realizacji/wysłane/zrealizowane, **Then** system zapisuje zmianę i udostępnia ją kupującemu.
- **Given** nie jestem sprzedawcą przypisanym do zamówienia, **When** próbuję zmienić status, **Then** system odmawia dostępu.

### US-13 — wystawienie opinii po zakupie

**Jako** kupujący, **chcę** wystawić opinię po zakończonym zakupie, **aby** pomóc innym ocenić wiarygodność oferty.

- **MoSCoW:** Could have. **MVP:** Częściowo (opinie występują w danych demonstracyjnych; reguły wiarygodności do potwierdzenia).
- **Given** zamówienie jest zrealizowane i należy do mnie, **When** wystawiam ocenę, **Then** opinia zostaje powiązana z zamówieniem i pracą.
- **Given** zamówienie nie zostało zrealizowane lub nie należy do mnie, **When** próbuję dodać opinię, **Then** system odrzuca operację.

### US-14 — zarządzanie kontami i blokadami

**Jako** administrator, **chcę** przeglądać konta i blokować nadużywające adresy e-mail, **aby** chronić użytkowników i serwis.

- **MoSCoW:** Should have. **MVP:** Tak dla wybranych operacji kont administratora opisanych w README.
- **Given** jestem administratorem, **When** blokuję adres e-mail, **Then** system zapisuje blokadę i stosuje ją podczas właściwych operacji rejestracyjnych.
- **Given** nie mam roli administratora, **When** wywołuję endpoint administracyjny, **Then** otrzymuję odmowę dostępu.

### US-15 — prywatność i usunięcie konta

**Jako** użytkownik, **chcę** uzyskać informację o swoich danych i zażądać usunięcia konta, **aby** kontrolować swoje dane osobowe.

- **MoSCoW:** Must have przed uruchomieniem produkcyjnym. **MVP:** Niepotwierdzone w README.
- **Given** jestem zalogowany, **When** składam wniosek o kopię danych, **Then** otrzymuję dane powiązane z moim kontem w uzgodnionym formacie.
- **Given** składam wniosek o usunięcie konta, **When** system rozpoczyna proces, **Then** usuwa lub anonimizuje dane zgodnie z polityką retencji i obowiązkami prawnymi, a wynik jest odnotowany.

## 1.5. Wymagania niefunkcjonalne

| ID | Obszar | Wymaganie mierzalne / kryterium weryfikacji | Priorytet |
|---|---|---|---|
| NFR-01 | Wydajność | Dla 95% żądań API odczytujących dane katalogu czas odpowiedzi powinien wynosić poniżej 500 ms przy 100 równoczesnych użytkownikach w środowisku testowym, bez czasu odpowiedzi zewnętrznych operatorów. | Must |
| NFR-02 | Bezpieczeństwo | Hasła są przechowywane wyłącznie jako bezpieczne hashe; tokeny aktywacyjne/resetujące są losowe, jednorazowe i wygasają; operacje prywatne i administracyjne sprawdzają uprawnienia po stronie serwera. | Must |
| NFR-03 | Prywatność | Zespół prowadzi rejestr kategorii danych, celu, podstawy prawnej, czasu retencji i odbiorców; logi nie zapisują haseł, tokenów ani pełnej treści prywatnych wiadomości. | Must |
| NFR-04 | Dostępność | Kluczowe ścieżki (katalog, rejestracja, logowanie, zamówienie) obsługiwane klawiaturą; fokus widoczny; kontrast tekstu zgodny z WCAG 2.2 AA; etykiety formularzy i teksty alternatywne. | Must |
| NFR-05 | Niezawodność | Błąd integracji operatora punktów odbioru nie powoduje utraty koszyka ani niepotwierdzonego utworzenia zamówienia; timeout i możliwość ponowienia są obsłużone. | Should |
| NFR-06 | Skalowalność | Dane domenowe są centralne, odczyty katalogu paginowane, a intensywne operacje i integracje zewnętrzne ograniczane limitami/cache. | Must |
| NFR-07 | Utrzymywalność | Moduły domenowe mają testy jednostkowe, krytyczne API testy integracyjne, a `npm test` uruchamia się automatycznie przy pushu i pull requeście. | Should |

## 1.6. Priorytety wdrożenia

1. **Must:** centralizacja katalogu, portfolio i zamówień; integralność sprzedaży unikatowych prac; bezpieczne konta i uprawnienia; zamówienie i statusy; prywatność przed produkcją.
2. **Should:** wyszukiwanie i filtrowanie; ulubione synchronizowane między urządzeniami; moderacja z informacją zwrotną; obsługa błędów dostawców; ograniczenie obciążenia czatu.
3. **Could:** opinie oparte o zrealizowane zamówienia; bardziej zaawansowane narzędzia promocji i rekomendacji.
4. **Won't (na ten etap):** generowanie opisów przez AI i mikroserwisy. Wrócić do oceny po walidacji biznesowej i pomiarach.

## 1.7. Uwagi drugiego zespołu

**Status: do zebrania po wymianie backlogów.** Nie wpisano fikcyjnych uwag jako opinii drugiego zespołu.

| Nr | Uwaga drugiego zespołu (wpisać dosłownie lub wiernie streścić) | Odpowiedź ArtVint | Zmiana w backlogu |
|---|---|---|---|
| 1 | [do uzupełnienia] | [do uzupełnienia] | [ID story / brak zmiany + powód] |
| 2 | [do uzupełnienia] | [do uzupełnienia] | [ID story / brak zmiany + powód] |
| 3 | [do uzupełnienia] | [do uzupełnienia] | [ID story / brak zmiany + powód] |

