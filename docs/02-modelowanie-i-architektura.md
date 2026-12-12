# Zadanie 2: Modelowanie i architektura — ArtVint

## 1. Cel i zakres modelu

Celem modelowania jest opisanie docelowej wersji ArtVint, która realizuje backlog po rundzie inwestorskiej. Model nie jest kopią obecnego prototypu. Pokazuje, jak aplikacja powinna działać po wdrożeniu wymagań, które w zadaniu 1 mają status „Do zrobienia” lub „Częściowo w MVP”.

Punktem odniesienia są dokładnie identyfikatory **US-01–US-15** i **NFR-01–NFR-04** z przekazanego backlogu. W szczególności model uwzględnia:

- wspólny, serwerowy zapis katalogu, portfolio, zamówień, negocjacji i wiadomości (US-06, NFR-04),
- blokadę konta i czytelny komunikat przy próbie logowania (US-04, US-05, NFR-01),
- konfigurację metod dostawy przez artystę i filtrowanie metod dostępnych w koszyku (US-03, US-07),
- cenę pierwotną i zaakceptowaną cenę negocjowaną (US-09),
- płatność online, prowizję oraz płatne wyróżnianie ofert (US-10, US-11),
- zdjęcia procesu tworzenia, wydarzenia i rezerwacje (US-12, US-13),
- nienachalne reklamy (US-14),
- wymogi szybkości, bezpieczeństwa, dostępności i trwałości danych (NFR-01–NFR-04).

**Poza zakresem bieżącego etapu:** US-15 — automatyczne generowanie etykiet kurierskich ma priorytet *Won't have*. Dlatego nie pojawia się jako przypadek użycia ani jako integracja w architekturze docelowej tego etapu. Ręczne nadanie przesyłki pozostaje po stronie artysty.

## 2. Diagram przypadków użycia

Źródło: [`diagrams/use-case.puml`](../diagrams/use-case.puml).

### Aktorzy

| Aktor | Znaczenie w ArtVint | Dlaczego występuje |
|---|---|---|
| Gość | Osoba niezalogowana | Przeglądanie katalogu, rejestracja i oglądanie oznaczonych reklam |
| Użytkownik | Ogólna rola osoby korzystającej z konta | Wspólne zachowania konta, np. logowanie i aktywacja |
| Kupujący | Przegląda katalog, negocjuje cenę, zamawia dzieło i rezerwuje je na wydarzenie | US-01, US-03, US-09, US-11, US-13 |
| Artysta | Publikuje prace, ustawia metody dostawy, prowadzi negocjacje, promuje oferty i organizuje wydarzenia | US-06, US-07, US-09, US-10, US-12, US-13 |
| Administrator | Moderuje oferty i blokuje konta | US-04, US-05 |
| Usługa e-mail | Wysyła link aktywacyjny | US-02 |
| Operator płatności | Obsługuje płatność za zamówienie lub wyróżnienie | US-10, US-11 |
| API punktów odbioru przewoźników | Dostarcza wyniki wyszukiwania punktów InPost, ORLEN Paczka i DPD Pickup | US-03, NFR-02 |

Kupujący i artysta są specjalizacjami aktora „Użytkownik”. Jedno konto może w praktyce korzystać z funkcji kupującego i artysty, o ile posiada odpowiednio uzupełniony profil pracowni. Administrator jest wyróżniony oddzielnie ze względu na uprawnienia.

### Przypadki użycia i powiązanie z backlogiem

| Przypadek użycia | Aktor główny | Powiązanie | Wyjaśnienie |
|---|---|---|---|
| Przeglądaj, wyszukuj i filtruj katalog | Gość / kupujący | US-01 | Wyszukiwanie prac po kategorii, cenie i frazie |
| Zarejestruj i aktywuj konto | Użytkownik, usługa e-mail | US-02 | Rejestracja i potwierdzenie adresu e-mail |
| Zaloguj się | Użytkownik | US-02, NFR-01 | Weryfikacja danych i utworzenie sesji |
| Pokaż komunikat o blokadzie | Użytkownik | US-05 | Rozszerzenie logowania tylko wtedy, gdy konto jest zablokowane; sesja nie powstaje |
| Zarządzaj ofertami i portfolio | Artysta | US-06 | Dane oferty i portfolio są zapisywane po stronie serwera i wspólne między urządzeniami |
| Przeglądaj i obsługuj zamówienia | Kupujący, artysta | US-06 | Kupujący i sprzedawca widzą aktualny stan zamówienia niezależnie od urządzenia |
| Ustaw dostępne metody dostawy | Artysta | US-07 | Włączenie/wyłączenie odbioru osobistego i przewoźników |
| Wybierz metodę dostawy i punkt odbioru | Kupujący, API przewoźników | US-03, US-07 | Kupujący widzi tylko metody udostępnione przez danego artystę |
| Negocjuj cenę dzieła | Kupujący, artysta | US-09 | Złożenie propozycji i jej akceptacja albo odrzucenie |
| Wyświetl cenę po negocjacji | Kupujący | US-09 | Rozszerza widok oferty/koszyka, gdy negocjacja została zaakceptowana |
| Złóż i opłać zamówienie | Kupujący, operator płatności | US-03, US-06, US-09, US-11 | Zakup dzieła, obsługa płatności i zapis zamówienia |
| Zarejestruj prowizję platformy | System ArtVint | US-11 | Następuje po potwierdzonej, udanej płatności |
| Wyróżnij ofertę | Artysta, operator płatności | US-10 | Opłacenie czasowego wyróżnienia i podniesienie widoczności oferty |
| Moderuj oferty i blokuj konta | Administrator | US-04 | Kontrola ofert i kont naruszających zasady |
| Dodaj zdjęcia procesu tworzenia (WIP) | Artysta | US-12 | Dodanie od 1 do 3 zdjęć etapów powstawania dzieła |
| Zarządzaj kalendarzem wydarzeń | Artysta | US-13 | Dodawanie targów i wystaw |
| Zarezerwuj dzieło do obejrzenia na wydarzeniu | Kupujący, artysta | US-13 | Prośba o rezerwację i jej potwierdzenie |
| Wyświetl oznaczoną reklamę | Gość / kupujący | US-14 | Reklama w wydzielonym miejscu bez pop-upów i blokowania nawigacji |
| Wysyłaj i odczytuj wiadomości | Kupujący, artysta | NFR-04 | Funkcja wspierająca istniejącą komunikację; NFR-04 wymaga trwałego zapisu wiadomości, choć nie ma dla niej osobnej US w przekazanym backlogu |

### Relacje `include` i `extend`

- **`include`** oznacza zachowanie obowiązkowe jako część danego przypadku. Przykład: złożenie zamówienia obejmuje wybór metody dostawy oraz obsługę płatności online.
- **`extend`** oznacza zachowanie warunkowe. Przykład: komunikat o blokadzie rozszerza logowanie tylko wtedy, gdy konto ma status zablokowanego.
- Wybór punktu odbioru rozszerza wybór dostawy tylko wtedy, gdy kupujący wybrał wysyłkę kurierską. Przy odbiorze osobistym punkt przewoźnika nie jest wymagany.
- Wyświetlenie przekreślonej ceny rozszerza widok dzieła/koszyka tylko wtedy, gdy negocjacja została zaakceptowana.
- Rejestracja prowizji następuje wyłącznie po potwierdzeniu skutecznej płatności; nie jest naliczana przy płatności odrzuconej.

### Pełny scenariusz kluczowego przypadku: „Złóż i opłać zamówienie”

**Cel:** kupujący chce kupić dostępne, unikatowe dzieło i opłacić je online. Scenariusz łączy US-01, US-03, US-06, US-07, US-09 i US-11 oraz NFR-01, NFR-02 i NFR-04.

**Warunki wstępne:**

1. Kupujący ma aktywne konto i jest zalogowany.
2. Dzieło jest opublikowane i dostępne do sprzedaży.
3. Artysta ma skonfigurowane przynajmniej jedną metodę dostawy zgodnie z US-07.
4. Jeżeli kupujący wynegocjował cenę, negocjacja ma status „zaakceptowana”.

**Scenariusz główny:**

1. Kupujący otwiera katalog i wyszukuje dzieło, korzystając z kategorii, ceny lub frazy (US-01).
2. System pokazuje kartę i szczegóły dzieła. Jeżeli istnieje zaakceptowana negocjacja, pokazuje cenę pierwotną jako przekreśloną i zaakceptowaną cenę jako aktualną (US-09).
3. Kupujący wybiera „Dodaj do koszyka” / „Kup teraz” i przechodzi do wyboru dostawy.
4. Backend pobiera konfigurację dostawy przypisaną do profilu artysty (US-07). Interfejs prezentuje wyłącznie dostępne opcje: odbiór osobisty i/lub przewoźników włączonych przez artystę.
5. Kupujący wybiera jedną z dostępnych metod. Jeśli wybiera przewoźnika, system umożliwia wyszukanie punktu odbioru (US-03). Wyniki są pobierane z API przewoźnika lub z ważnego cache; wyszukiwanie powinno spełniać NFR-02.
6. Kupujący wybiera punkt odbioru. System zapisuje wybraną metodę i dane punktu z zamówieniem.
7. Backend ponownie sprawdza aktualny status dzieła, cenę, zaakceptowaną negocjację i zgodność dostawy z konfiguracją artysty. Nie ufa wyłącznie danym przesłanym przez przeglądarkę.
8. Backend tworzy zamówienie w stanie oczekującym na płatność i rezerwuje dzieło w sposób atomowy, aby dwóch kupujących nie mogło skutecznie kupić tej samej unikatowej pracy (US-06, NFR-04).
9. Kupujący rozpoczyna płatność online. ArtVint przekazuje operatorowi płatności identyfikator zamówienia i kwotę do zapłaty (US-11).
10. Operator płatności zwraca wynik płatności, a backend weryfikuje potwierdzenie.
11. Przy potwierdzeniu sukcesu backend zapisuje płatność, zmienia status zamówienia na „opłacone”, oznacza dzieło jako sprzedane i nalicza prowizję platformy zgodnie z obowiązującą stawką (US-11).
12. System wyświetla kupującemu potwierdzenie i udostępnia aktualny status zamówienia. Dane pozostają dostępne po odświeżeniu strony i na innym urządzeniu (US-06, NFR-04).

**Scenariusze alternatywne:**

- **A1 — brak metody dostawy dostępnej dla danego artysty:** w kroku 4 lista nie zawiera metody, której kupujący oczekuje. System nie pozwala wybrać niedostępnego przewoźnika ani odbioru osobistego; pokazuje dostępne opcje albo informację, że artysta nie oferuje tej formy dostawy. Zamówienie nie jest finalizowane.
- **A2 — brak wyników punktów odbioru lub niedostępność API przewoźnika:** w kroku 5 system informuje, że nie może pobrać punktów. Może użyć tylko nieprzeterminowanych danych z cache. Jeżeli nie ma poprawnych wyników, kupujący nie może przejść do płatności z niezweryfikowanym punktem. Błąd nie może zawieszać całego interfejsu.
- **A3 — dzieło zostało kupione przez inną osobę:** kontrola w kroku 7 wykrywa, że praca nie jest już dostępna. System nie tworzy opłaconego zamówienia, informuje kupującego i odświeża status oferty.
- **A4 — operator odrzuca płatność albo nie potwierdza jej:** zamówienie nie otrzymuje statusu „opłacone”, prowizja nie jest naliczana, a użytkownik otrzymuje czytelny komunikat. Dzieło pozostaje zarezerwowane tylko zgodnie z przyjętą polityką czasu rezerwacji; po jej wygaśnięciu wraca do dostępności. Czas rezerwacji jest parametrem do ustalenia przy implementacji.
- **A5 — sesja kupującego wygasła:** backend odrzuca żądanie wymagające zalogowania, nie ujawnia danych zamówienia i kieruje użytkownika do ponownego logowania (NFR-01).

**Warunki końcowe:** przy sukcesie zamówienie, płatność i prowizja mają trwałe rekordy, a praca jest oznaczona jako sprzedana. Przy błędzie płatności nie powstaje potwierdzona sprzedaż ani prowizja.

## 3. Diagram ERD — docelowy model danych

Źródło: [`diagrams/erd.puml`](../diagrams/erd.puml).

ERD przedstawia proponowany logiczny model relacyjny. Nazwy tabel i pól są nazwami projektowymi, a nie deklaracją, że istnieją już w tej postaci w bazie MVP.

### Encje i ich odpowiedzialność

| Encja | Najważniejsze dane | Dlaczego jest potrzebna |
|---|---|---|
| `User` | e-mail, `password_hash`, status konta, rola | Rejestracja, logowanie i blokowanie kont (US-02, US-04, US-05, NFR-01) |
| `Session` | identyfikator użytkownika, skrót tokenu, daty ważności/unieważnienia | Izolacja i unieważnianie sesji zgodnie z NFR-01 |
| `EmailActivationToken` | skrót tokenu, użytkownik, termin ważności, data użycia | Aktywacja e-mail z US-02 |
| `ArtistProfile` | nazwa pracowni, opis | Profil artysty i punkt konfiguracji dostawy (US-06, US-07) |
| `DeliveryMethod` | kod metody: odbiór osobisty, InPost, ORLEN Paczka, DPD | Słownik dostępnych metod dostawy (US-03, US-07) |
| `ArtistDeliveryOption` | artysta, metoda, flaga włączenia | Określa, które metody kupujący może zobaczyć dla prac danego artysty (US-07) |
| `Category` | nazwa kategorii | Filtrowanie katalogu (US-01) |
| `Artwork` | artysta, kategoria, opis, cena pierwotna, aktualna cena, status | Główna oferta rękodzieła, jej dostępność i cena po negocjacji (US-01, US-06, US-09) |
| `ArtworkMedia` | dzieło, typ zdjęcia, adres pliku, kolejność, alt | Zdjęcia oferty i galeria WIP (US-12, NFR-03) |
| `Negotiation` | dzieło, kupujący, proponowana cena, status, daty | Historia ofert cenowych i informacja o zaakceptowanej cenie (US-09, NFR-04) |
| `Order` | kupujący, artysta, status, metoda dostawy, kwoty | Trwały zapis transakcji (US-06, US-11, NFR-04) |
| `OrderItem` | zamówienie, dzieło, cena pierwotna i cena z chwili zakupu | Zachowanie informacji, jaką pracę kupiono i jaka kwota obowiązywała przy zakupie |
| `Payment` | zamówienie lub promocja, operator, kwota, status, referencja | Płatność za zamówienie i wyróżnienie (US-10, US-11) |
| `Commission` | zamówienie, stawka i kwota prowizji, status | Rozliczenie przychodu platformy (US-11) |
| `Promotion` | oferta, artysta, okres wyróżnienia, status płatności | Odpłatne podbijanie i wyróżnianie oferty (US-10) |
| `Conversation`, `ConversationParticipant`, `Message` | rozmowa, uczestnicy, treść, nadawca, czas | Trwały zapis wiadomości wymagany przez NFR-04 |
| `Event` | artysta, tytuł, miejsce, termin | Kalendarz targów i wystaw (US-13) |
| `Reservation` | wydarzenie, dzieło, kupujący, status | Rezerwacja dzieła do obejrzenia na wydarzeniu (US-13) |
| `Advertisement` | treść/kreacja, miejsce, link, okres emisji, status | Kontrolowane i oznaczone reklamy (US-14) |

### Najważniejsze reguły integralności

1. Każdy profil pracowni należy do jednego konta użytkownika; konto może nie mieć profilu artysty.
2. Każde dzieło ma jednego właściciela-artystę i jedną kategorię główną w przedstawionym modelu. Jeżeli zespół zdecyduje o wielu kategoriach na dzieło, relację `Artwork–Category` należy zmienić na M:N przez tabelę łącznikową.
3. Dla jednego artysty może istnieć wiele konfiguracji metod dostawy, ale ten sam kod metody powinien występować u niego tylko raz.
4. Dla każdego dzieła można przechowywać wiele negocjacji; tylko zaakceptowana propozycja może stanowić aktualną cenę negocjowaną.
5. `OrderItem` zachowuje migawkę ceny z chwili zakupu. Późniejsza zmiana ceny oferty nie zmienia historii zamówienia.
6. W jednym `Order` znajdują się pozycje jednego artysty. Koszyk zawierający prace wielu artystów powinien być dzielony na osobne zamówienia sprzedawców, ponieważ każdy artysta może mieć inne metody dostawy. To jawne założenie modelu docelowego; jeśli aplikacja ma obsługiwać jedno wspólne zamówienie wielosprzedawcy, potrzebny będzie osobny model przesyłek/podzamówień.
7. Dla dzieła unikatowego zapis zamówienia i zmiana statusu dostępności muszą być wykonywane transakcyjnie. Baza ma uniemożliwić dwóm równoległym kupującym skuteczne nabycie tej samej pracy.
8. Prowizja jest zapisywana tylko dla opłaconego zamówienia. Potwierdzenia operatora płatności muszą być obsługiwane idempotentnie, żeby ponowne wysłanie webhooka nie naliczyło prowizji drugi raz.
9. Dane punktu odbioru w zamówieniu są zapisywane jako migawka (np. identyfikator przewoźnika/punktu i adres w chwili zakupu). Cache wyników wyszukiwania nie jest źródłem prawdy o zamówieniu.
10. Hasło nigdy nie jest polem tekstowym w bazie — przechowujemy wyłącznie bezpieczny skrót z solą. Token sesji również powinien być przechowywany w postaci skrótu.
11. `ArtworkMedia` rozróżnia zdjęcie główne i zdjęcia WIP; dla WIP aplikacja waliduje zakres 1–3 zdjęć zgodnie z US-12. Pole `alt_text` wspiera NFR-03.

### Porównanie modelu docelowego ze stanem MVP

Poniższe porównanie opiera się na informacji zapisanej w backlogu zadania 1. Backlog wskazuje miejsce przechowywania głównych grup danych, ale nie zawiera pełnego schematu aktualnych tabel SQLite ani nazw kluczy `localStorage`.

| Obszar | Stan MVP opisany w zadaniu 1 | Model docelowy | Różnica / działanie |
|---|---|---|---|
| Konta i logowanie | Konta obsługiwane po stronie serwera; NFR-01 oznaczony jako zrobiony | `User`, `Session`, `EmailActivationToken` w bazie serwerowej | Zachować istniejące zabezpieczenia; sprawdzić, czy blokada unieważnia sesje i czy tokeny są skracane/mają termin ważności |
| Oferty i katalog | Oferty/katalog zapisują się w `localStorage` | `Artwork`, `Category`, `ArtworkMedia` w PostgreSQL | Migracja z przeglądarki do API i wspólnej bazy; użytkownicy widzą te same dane |
| Portfolio | Portfolio jest lokalne w przeglądarce | `ArtistProfile`, `Artwork`, `ArtworkMedia` po stronie serwera | Przeniesienie profilu i zdjęć do wspólnego modelu |
| Zamówienia | Zamówienia wymagają migracji z `localStorage` | `Order`, `OrderItem`, `Payment`, `Commission` | Serwer staje się źródłem prawdy; transakcyjny zapis i historia ceny |
| Negocjacje | Prototyp ma uproszczony próg demo dla przekreślenia ceny; pełne zatwierdzanie i odświeżenie widoku są brakujące | `Negotiation`, `Artwork` (cena pierwotna/aktualna), migawka ceny w `OrderItem` | Zastąpić automatyczny próg procesem propozycja → akceptacja/odrzucenie → aktualizacja ceny i widoku |
| Wiadomości / czat | Wymienione w NFR-04 jako dane, które muszą być trwałe; opis MVP wskazuje ich zapis serwerowy | `Conversation`, `ConversationParticipant`, `Message` w PostgreSQL | Utrzymać trwałość i powiązać wiadomości z użytkownikami; zweryfikować schemat i retencję |
| Metody dostawy | W MVP odbiór osobisty i przewoźnicy dostępni domyślnie u każdego artysty | `DeliveryMethod`, `ArtistDeliveryOption` | Dodać ustawienia artysty; koszyk musi filtrować metody według profilu sprzedawcy |
| Punkty odbioru | Wyszukiwanie przewoźników jest częścią MVP; NFR-02 wskazuje cache backendu | Integracja z API przewoźnika + cache odpowiedzi; migawka wybranego punktu w zamówieniu | Pilnować limitu 1,5 s; nie dopuszczać do wyboru punktu, którego nie można potwierdzić |
| Moderacja / blokady | Moderacja ofert i blokowanie kont są zrobione w MVP | Statusy `Artwork` i `User`; autoryzacja w backendzie | Zachować funkcję; dodać wymagane zachowanie US-05 z jasnym komunikatem dla użytkownika |
| Wyróżnienia i płatności | Brak pełnego modelu monetyzacji i płatności online | `Promotion`, `Payment`, `Commission` + zewnętrzny operator płatności | Nowe moduły i obsługa potwierdzeń płatności |
| WIP i wydarzenia | Nie wskazano jako istniejących w MVP | `ArtworkMedia`, `Event`, `Reservation` | Nowe funkcje US-12 i US-13 |
| Reklamy | Brak w MVP | `Advertisement` i oznaczone sloty w interfejsie | Nowa funkcja US-14; bez pop-upów |
| Etykiety kurierskie | Nie są częścią MVP | Brak w modelu tego etapu | US-15 pozostaje świadomie poza zakresem |

**Ważne:** przed migracją należy porównać powyższy model logiczny z rzeczywistymi tabelami SQLite, kodem `server.mjs` i kluczami `localStorage`. Nie należy zakładać, że istniejące tabele mają nazwy lub pola identyczne z ERD.

## 4. Diagram C4 — poziom 1: kontekst systemu

Źródło: [`diagrams/c4-context.puml`](../diagrams/c4-context.puml).

ArtVint jest jednym systemem marketplace. Z systemu korzystają goście, kupujący, artyści i administratorzy. Na zewnątrz znajdują się tylko usługi, z którymi ArtVint musi się komunikować:

- **usługa e-mail** — dostarcza wiadomości aktywacyjne (US-02),
- **operator płatności** — przetwarza płatność za dzieło i wyróżnienie (US-10, US-11),
- **API przewoźników** — wyszukuje punkty InPost, ORLEN Paczka i DPD Pickup (US-03, NFR-02).

Reklamy z US-14 są na tym poziomie funkcją zarządzaną przez ArtVint. Backlog nie wymaga zewnętrznej sieci reklamowej, więc nie dodajemy takiej zależności bez potrzeby.

## 5. Diagram C4 — poziom 2: kontenery

Źródło: [`diagrams/c4-containers.puml`](../diagrams/c4-containers.puml).

| Kontener | Odpowiedzialność | Powiązane wymagania |
|---|---|---|
| Aplikacja webowa w przeglądarce | Interfejs katalogu, profilu artysty, logowania, koszyka, panelu administratora, negocjacji i wydarzeń | US-01–US-14, NFR-03 |
| Backend API Node.js (`server.mjs` jako punkt wyjścia) | Autoryzacja, logika katalogu, zamówienia, dostawy, negocjacje, płatności/prowizje, promocje, moderacja, wiadomości, wydarzenia i reklamy | US-01–US-14, NFR-01, NFR-04 |
| PostgreSQL | Wspólne, trwałe źródło prawdy dla kont i danych domenowych; transakcje i relacje | US-06, US-11, NFR-01, NFR-04 |
| Redis / cache backendowy | Krótkotrwały cache wyszukiwania punktów odbioru i opcjonalnie gorących wyników katalogu; dane cache nie zastępują bazy | NFR-02 |
| Magazyn obiektowy zdjęć | Pliki zdjęć dzieł i WIP; baza przechowuje metadane i adresy plików | US-12, NFR-03 |

Połączenia z usługami zewnętrznymi: backend wysyła e-maile aktywacyjne, komunikuje się z operatorem płatności oraz pobiera punkty odbioru od przewoźników. Frontend komunikuje się wyłącznie z API ArtVint, a nie bezpośrednio z bazą danych.

### Dlaczego nie ma mikroserwisów?

Wymagania są na tym etapie częścią jednego spójnego procesu: oferta → negocjacja → dostawa → zamówienie → płatność → prowizja. Rozdzielenie tego na mikroserwisy zwiększyłoby liczbę wdrożeń i trudność utrzymania transakcji. Dlatego proponujemy modularny monolit z jasnymi granicami modułów. To nie wyklucza późniejszego wydzielenia modułu płatności lub integracji przewoźników, gdy pojawią się dane potwierdzające taką potrzebę.

## 6. Dwie decyzje architektoniczne (ADR)

### ADR-001 — PostgreSQL jako wspólna baza danych

**Problem:** stan MVP jest rozdzielony między serwerową obsługę kont/czatu a lokalne dane katalogu, portfolio i zamówień w przeglądarce. Taki model nie spełnia docelowo US-06 i NFR-04. Szczegóły decyzji: [`ADR-001-postgresql.md`](adr/ADR-001-postgresql.md).

**Decyzja:** przenieść dane domenowe do PostgreSQL i uczynić backend jedynym źródłem prawdy. `localStorage` może przechowywać ustawienia interfejsu lub cache niesensytywny, ale nie ofertę, zamówienie ani status płatności.

**Wymagania uzasadniające:** US-06, US-09, US-11, NFR-01, NFR-04.

### ADR-002 — modularny monolit Node.js

**Problem:** ArtVint ma kilka obszarów biznesowych i integracje zewnętrzne, ale zespół rozwija jeden produkt i musi zachować spójność transakcji oraz prostotę wdrożenia. Szczegóły decyzji: [`ADR-002-modularny-monolit.md`](adr/ADR-002-modularny-monolit.md).

**Decyzja:** utrzymać jeden backend Node.js, ale rozdzielić kod na moduły domenowe i adaptery integracji. Nie wdrażać mikroserwisów na tym etapie.

**Wymagania uzasadniające:** NFR-01, NFR-02, NFR-04 oraz US-03, US-07, US-11.

## 7. Spójność backlogu z diagramami i wymaganiami niefunkcjonalnymi

| Element backlogu | Use Case | ERD | C4 | Uzasadnienie / NFR |
|---|---|---|---|---|
| US-01 katalog i filtry | Przeglądaj/wyszukuj/filtruj | `Artwork`, `Category` | Web, API, PostgreSQL, cache | NFR-02: indeksy i cache dla szybkiego katalogu |
| US-02 rejestracja i aktywacja | Rejestruj/aktywuj, zaloguj | `User`, `Session`, `EmailActivationToken` | Web, API, PostgreSQL, e-mail | NFR-01: skrót hasła i kontrola sesji |
| US-03 punkt odbioru | Wybierz dostawę/punkt | `DeliveryMethod`, `Order`, migawka punktu w zamówieniu | API, Redis, API przewoźników | NFR-02: poniżej 1,5 s |
| US-04 moderacja | Moderuj oferty/blokuj konta | `User`, `Artwork` | Web, API, PostgreSQL | NFR-01: blokada musi być egzekwowana po stronie serwera |
| US-05 komunikat o blokadzie | `extend` logowania | `User.account_status`, `Session` | Web, API, PostgreSQL | NFR-01: brak sesji po blokadzie; czytelny komunikat |
| US-06 dane między urządzeniami | Zarządzaj ofertami/portfolio; przeglądaj i obsługuj zamówienia | `Artwork`, `ArtistProfile`, `Order`, `OrderItem`, `Message` itd. | API, PostgreSQL | NFR-04: serwerowy zapis i transakcje |
| US-07 konfiguracja dostaw | Ustaw metody dostawy | `ArtistDeliveryOption`, `DeliveryMethod` | Web, API, PostgreSQL | Reguła filtruje metody w checkout |
| US-08 interfejs rzemieślniczy | Nie jest osobnym celem funkcjonalnym | Brak nowej encji | Web | Wymóg przekrojowy; wraz z NFR-03 obejmuje wszystkie kluczowe widoki |
| US-09 cena po negocjacji | Negocjuj i pokaż cenę | `Negotiation`, `Artwork`, `OrderItem` | Web, API, PostgreSQL | NFR-04: zaakceptowana cena i historia zamówienia są trwałe |
| US-10 wyróżnienia | Wyróżnij ofertę | `Promotion`, `Payment` | Web, API, PostgreSQL, operator płatności | Bezpieczna aktywacja tylko po płatności |
| US-11 płatności i prowizja | Złóż/opłać, zarejestruj prowizję | `Order`, `Payment`, `Commission` | API, PostgreSQL, operator płatności | NFR-04: atomowy zapis i idempotencja |
| US-12 WIP | Dodaj zdjęcia procesu | `ArtworkMedia` | Web, API, magazyn obiektowy | NFR-03: `alt` dla zdjęć; walidacja liczby zdjęć |
| US-13 kalendarz i rezerwacje | Zarządzaj wydarzeniem/rezerwuj | `Event`, `Reservation` | Web, API, PostgreSQL | NFR-04: trwały status rezerwacji |
| US-14 reklamy | Wyświetl oznaczoną reklamę | `Advertisement` | Web, API, PostgreSQL | NFR-03: reklama nie może blokować nawigacji; UI oznacza reklamę |
| US-15 etykiety kurierskie | Nie modelowano | Nie dodano encji etykiet | Brak integracji etykiet | *Won't have* na ten etap — zgodnie z backlogiem |
| NFR-01 bezpieczeństwo | Logowanie i blokada | `User`, `Session`, `EmailActivationToken` | API, PostgreSQL | Hasła/tokeny jako skróty, unieważnianie sesji |
| NFR-02 wydajność | Katalog i punkty odbioru | Indeksy w modelu danych; cache poza ERD | API, Redis, API przewoźników | Cel: poniżej 1,5 s |
| NFR-03 dostępność | Przekrojowo wszystkie widoki | `ArtworkMedia.alt_text` | Web | WCAG 2.1 AA, klawiatura, kontrast, alt |
| NFR-04 trwałość | Operacje na danych | Wszystkie encje domenowe, w tym `Message` | API, PostgreSQL | Serwerowe źródło prawdy i transakcje |

### Jak wyjaśnić elementy podczas prezentacji

- **Aktor** to rola zewnętrzna wobec systemu, która ma cel do osiągnięcia; nie jest to moduł backendu.
- **Przypadek użycia** opisuje cel aktora, a nie ekran ani funkcję techniczną.
- **`include`** pokazuje obowiązkowy krok wspólny dla danego procesu; **`extend`** pokazuje zachowanie zależne od warunku.
- **Encja** reprezentuje trwały obiekt domenowy. Klucz główny (`PK`) jednoznacznie identyfikuje rekord, klucz obcy (`FK`) wiąże go z innym rekordem.
- **Relacja 1:N** oznacza, że jeden rekord po stronie „1” może mieć wiele rekordów po stronie „N”; **M:N** wymaga tabeli łącznikowej.
- **C4 kontekst** odpowiada na pytanie „kto i z jakimi systemami współpracuje z ArtVint?”; **C4 kontenery** pokazuje uruchamialne części rozwiązania i kanały komunikacji.
- **PostgreSQL** przechowuje dane trwałe; **Redis** przyspiesza odczyt i może utracić cache bez utraty zamówienia; **magazyn obiektowy** przechowuje pliki, a nie relacje biznesowe.
- **Operator płatności** i **API przewoźników** są poza granicą ArtVint. ArtVint nie przechowuje danych karty płatniczej; przechowuje identyfikator i status transakcji.

## 8. Co zepsuje się jako pierwsze przy 100 razy większej liczbie użytkowników?

Nie wykonano testu obciążeniowego, więc poniższa kolejność jest analizą ryzyka na podstawie modelu i ograniczeń MVP, a nie wynikiem pomiaru.

1. **Dane trzymane w `localStorage` (ograniczenie MVP):** problem występuje już przed wzrostem ruchu — katalog i zamówienia zapisane w przeglądarce nie są wspólne dla użytkowników. Przy większej liczbie kupujących i artystów rozbieżności staną się krytyczne. Dlatego migracja z US-06/NFR-04 ma pierwszeństwo przed optymalizacją skalowania.
2. **Współbieżne zapisy zamówień i statusów dzieł:** przy większej liczbie kupujących wzrośnie ryzyko równoczesnej próby zakupu tego samego unikatowego dzieła. Bez transakcji i blokady/warunkowej aktualizacji powstaną podwójne sprzedaże lub niespójne statusy.
3. **Jedna instancja backendu i baza danych:** pojedynczy proces Node.js oraz baza mogą stać się wąskim gardłem CPU, pamięci i liczby zapisów. SQLite ma ograniczenia przy współbieżnych zapisach; dlatego docelowo proponujemy PostgreSQL.
4. **Zewnętrzne API przewoźników:** opóźnienie, limity zapytań lub awaria dostawcy mogą przekroczyć NFR-02 (1,5 s). Redis i krótki TTL cache ograniczą powtarzające się zapytania, a timeout i czytelny błąd zapobiegną zawieszaniu checkoutu.
5. **Zdjęcia prac i WIP:** rosnący transfer dużych plików może obciążyć backend. Pliki powinny być serwowane z magazynu obiektowego/CDN, a backend powinien przekazywać tylko metadane i uprawnienia.
6. **Obsługa webhooków płatniczych:** przy większej liczbie płatności mogą pojawić się powtórzone lub opóźnione powiadomienia. Konieczna jest weryfikacja podpisu, idempotencja i transakcyjne naliczanie prowizji.

**Kolejność działań:** najpierw migracja źródła prawdy do bazy (US-06/NFR-04), potem transakcyjność zakupu i płatności (US-11/NFR-04), następnie cache/integracje zewnętrzne (NFR-02), a dopiero po pomiarach — skalowanie poziome backendu i optymalizacja magazynu zdjęć.

## 9. Ograniczenia i założenia do potwierdzenia

1. Backlog nie podaje dokładnych tabel SQLite ani kluczy `localStorage`; przed migracją trzeba przejrzeć aktualną implementację i przygotować mapowanie pól.
2. W ERD przyjęto jedną kategorię główną dla dzieła oraz osobne zamówienie dla jednego artysty. Jeśli obecna logika koszyka zakłada wiele kategorii lub jedno zamówienie dla wielu artystów, model należy odpowiednio rozszerzyć.
3. Czas rezerwacji dzieła podczas płatności nie jest ustalony w zadaniu 1. Należy go określić w implementacji i testach.
4. Nie wybrano konkretnego operatora płatności, dostawcy e-mail ani szczegółowego API przewoźników — na diagramach pozostają neutralnymi systemami zewnętrznymi.
5. PostgreSQL, Redis i magazyn obiektowy są rekomendacją architektury docelowej, a nie twierdzeniem, że są już wdrożone.
6. US-08 jest wymaganiem dotyczącym wyglądu i doświadczenia, dlatego nie tworzy encji ERD ani osobnego biznesowego przypadku użycia. Realizuje się je w web UI i weryfikuje wraz z NFR-03.
