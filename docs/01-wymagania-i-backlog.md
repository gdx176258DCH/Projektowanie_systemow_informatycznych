# Zadanie 1: Wymagania i backlog po rundzie inwestorskiej – ArtVint

Dokument przekłada pytania z rundy inwestorskiej oraz wnioski z wywiadu z prowadzącym (w roli klienta) na konkretne wymagania produktowe, historyjki użytkownika (User Stories), wymagania niefunkcjonalne oraz spriorytetyzowany backlog MVP/post-MVP.

---

## 1. Pytania i wątpliwości z rundy inwestorskiej

| Pytanie / wątpliwość inwestora | Odpowiedź zespołu | Decyzja produktowa | Uzasadnienie decyzji |
| --- | --- | --- | --- |
| **Jak zamierzacie zarabiać na aplikacji?** | Podbijanie i wyróżnianie ofert artystów, niewielka prowizja od sprzedaży oraz nieprzeszkadzające reklamy. | **Zmieniamy produkt** | Dotychczasowy prototyp MVP nie posiadał mechanizmów monetyzacji. Dodajemy do backlogu funkcje wyróżniania ofert, obsługi prowizji od transakcji oraz nienachalnych reklam, aby potwierdzić model biznesowy produktu. |
| **Dlaczego u każdego artysty można zamówić z odbiorem osobistym (i wszystkimi dostawcami)?** *(nie każdy twórca chce przyjmować w pracowni lub ma w okolicy punkt każdego przewoźnika)* | Powinna istnieć opcja włączenia/wyłączenia odbioru osobistego oraz wyboru obsługiwanych dostawców bezpośrednio na profilu artysty. | **Zmieniamy produkt** | Obecnie odbiór osobisty i wszyscy przewoźnicy są dostępni domyślnie u każdego sprzedawcy. Dodajemy w profilu pracowni konfigurację dostępnych form dostawy (odbiór osobisty, InPost, ORLEN Paczka, DPD), a w koszyku wyświetlamy tylko opcje udostępnione przez artystę. |

---

## 2. Notatki z 15-minutowego wywiadu z prowadzącym (klientem)

Podczas wywiadu zidentyfikowano następujące nowe wymagania:

1. **UI mniej AI** – obecny wygląd strony jest zbyt generyczny i wizualnie przypomina typowe projekty wygenerowane przez AI. Interfejs powinien zyskać bardziej autentyczny, rzemieślniczy i unikalny charakter dopasowany do rynku rękodzieła.
2. **Powiadomienia przy próbie zalogowania na zablokowane konto** – użytkownik próbujący zalogować się na konto, które zostało zablokowane przez administratora, powinien otrzymać czytelny komunikat/powiadomienie o blokadzie (obecnie przy próbie logowania na zablokowane konto nie wyświetla się żaden błąd ani komunikat – po prostu nic się nie dzieje i logowanie nie dochodzi do skutku).
3. **Negocjacja generuje widok przecenionej ceny** – wynegocjowanie niższej ceny dzieła powinno skutkować wyświetleniem widoku ceny promocyjnej: oryginalna cena zostaje przekreślona, a obok niej widoczna jest nowa, wynegocjowana kwota.

---

## 3. Backlog produktu (MoSCoW + status MVP)

Legenda statusów MVP:
- **Zrobione w MVP** – funkcja działa w obecnym prototypie (`index.html`, `server.mjs`).
- **Częściowo w MVP** – istnieje uproszczona wersja demonstracyjna, wymaga dopracowania pod pełny proces.
- **Do zrobienia** – nowe wymaganie do realizacji w kolejnych iteracjach.

| ID | Źródło | Tytuł / Zakres | Priorytet (MoSCoW) | Status w MVP | Uzasadnienie priorytetu |
| --- | --- | --- | --- | --- | --- |
| **US-01** | Rdzeń MVP | Przeglądanie, wyszukiwanie i filtrowanie katalogu rękodzieła | **Must have** | Zrobione w MVP | Podstawowa funkcja marketplace'u – bez niej kupujący nie znajdzie żadnej pracy. |
| **US-02** | Rdzeń MVP | Rejestracja z aktywacją e-mail i bezpieczne logowanie | **Must have** | Zrobione w MVP | Warunek konieczny do budowania zaufania, składania zamówień i prowadzenia pracowni. |
| **US-03** | Rdzeń MVP | Wybór automatu lub punktu odbioru w koszyku (InPost, ORLEN, DPD) | **Must have** | Zrobione w MVP | Bezpieczna i wygodna dostawa jest podstawą procesu zakupowego w e-commerce. |
| **US-04** | Rdzeń MVP | Moderacja ofert i blokowanie kont przez administratora | **Must have** | Zrobione w MVP | Chroni platformę przed masową produkcją, dropshippingiem i nieuczciwymi sprzedawcami. |
| **US-05** | Wywiad (klient) | Wyraźne powiadomienie przy próbie logowania na zablokowane konto | **Must have** | Do zrobienia | Zwiększa przejrzystość bezpieczeństwa i eliminuje dezorientację użytkownika (obecnie przy próbie logowania na zablokowane konto nie wyświetla się żaden błąd ani komunikat – po prostu nic się nie dzieje). |
| **US-06** | Rozwój MVP | Współdzielenie katalogu, portfolio i zamówień między urządzeniami | **Must have** | Do zrobienia | Obecnie oferty zapisują się lokalnie w przeglądarce; do realnego działania między kupującym a artystą dane muszą być wspólne. |
| **US-07** | Runda inwestorska | Konfiguracja dostępnych metod dostawy i odbioru osobistego na profilu artysty | **Should have** | Do zrobienia | Zapobiega wybieraniu przez kupujących odbioru osobistego lub przewoźników, których punktów nadania twórca nie ma w swojej okolicy. |
| **US-08** | Wywiad (klient) | Odświeżenie wyglądu aplikacji na bardziej rzemieślniczy („UI mniej AI”) | **Should have** | Do zrobienia | Buduje wiarygodność marki rękodzielniczej i wyróżnia ArtVint na tle generycznych stron. |
| **US-09** | Wywiad (klient) | Widok przecenionej ceny po negocjacji (przekreślona cena pierwotna) | **Should have** | Częściowo w MVP | W prototypie przekreślenie działa przy automatycznym progu demo; brakuje pełnego zatwierdzania przez artystę i natychmiastowego odświeżenia widoku. |
| **US-10** | Runda inwestorska | Wyróżnianie i podbijanie ofert przez artystów | **Should have** | Do zrobienia | Pierwszy filar monetyzacji platformy – daje twórcom realną wartość (większą widoczność). |
| **US-11** | Runda inwestorska | Płatności online i niewielka prowizja od sfinalizowanej sprzedaży | **Should have** | Do zrobienia | Główny, powtarzalny przychód z transakcji (w MVP płatności są celowo pominięte jako demo). |
| **US-12** | Wizja ArtVint | Galeria zdjęć procesu tworzenia (WIP) przy ofercie dzieła | **Should have** | Do zrobienia | Wyróżnik anty-AI i anty-dropshippingowy budujący zaufanie do autentyczności rękodzieła. |
| **US-13** | Wizja ArtVint | Kalendarz targów i wystaw z rezerwacją dzieła do obejrzenia na żywo | **Could have** | Do zrobienia | Silny wyróżnik rynkowy łączący świat online i offline, ale nieblokujący podstawowej sprzedaży. |
| **US-14** | Runda inwestorska | Nieprzeszkadzające reklamy dopasowane do rękodzieła | **Could have** | Do zrobienia | Dodatkowe źródło przychodu; wymaga ostrożnego wdrożenia, by nie pogorszyć doświadczenia użytkownika. |
| **US-15** | Zakres przyszły | Automatyczne generowanie etykiet kurierskich po zakupie | **Won't have** *(na ten etap)* | Do zrobienia | Przydatne przy dużej skali zamówień, ale na obecnym etapie sprzedawcy mogą nadawać paczki ręcznie u wybranych przewoźników. |

---

## 4. User Stories z kryteriami akceptacji (Given / When / Then)

### US-01: Przeglądanie i filtrowanie katalogu rękodzieła
**Jako** kupujący **chcę** przeglądać katalog prac oraz filtrować je po kategorii, cenie i słowach kluczowych, **aby** szybko znaleźć unikatowe dzieło pasujące do moich oczekiwań.  
*Priorytet:* **Must have** | *Status:* **Zrobione w MVP**

- **Scenariusz 1 (Filtrowanie po kategorii i frazie):**
  - **Given** jestem na stronie głównej katalogu ArtVint i widzę listę dostępnych dzieł z różnych kategorii.
  - **When** wybieram kategorię „Ceramika” i wpisuję w wyszukiwarkę słowo „wazon”.
  - **Then** lista ofert aktualizuje się i wyświetla wyłącznie dostępne prace z kategorii „Ceramika”, których tytuł lub opis zawiera słowo „wazon”.

---

### US-02: Rejestracja i aktywacja konta
**Jako** nowy użytkownik **chcę** założyć konto i potwierdzić swój adres e-mail, **aby** bezpiecznie korzystać z zakupów, wystawiania prac i komunikacji z innymi użytkownikami.  
*Priorytet:* **Must have** | *Status:* **Zrobione w MVP**

- **Scenariusz 1 (Aktywacja konta):**
  - **Given** wypełniłem formularz rejestracji poprawnym adresem e-mail, nazwą użytkownika i hasłem.
  - **When** otwieram link aktywacyjny otrzymany na skrzynkę e-mail przed upływem jego ważności.
  - **Then** moje konto zostaje aktywowane i mogę się na nie zalogować, podając swoje dane logowania.

---

### US-03: Wybór punktu odbioru paczki w koszyku
**Jako** kupujący **chcę** wyszukać i wybrać paczkomat lub punkt odbioru (InPost, ORLEN Paczka, DPD Pickup) podczas składania zamówienia, **aby** odebrać przesyłkę z dziełem w dogodnym dla mnie miejscu i czasie.  
*Priorytet:* **Must have** | *Status:* **Zrobione w MVP**

- **Scenariusz 1 (Wyszukanie i wybór punktu):**
  - **Given** mam dodane dzieło w koszyku i przechodzę do wyboru sposobu dostawy.
  - **When** wybieram przewoźnika, wpisuję miasto lub kod pocztowy i klikam wybrany punkt z listy wyników.
  - **Then** wybrany punkt zostaje przypisany do mojego zamówienia przed jego finalizacją.

---

### US-04: Moderacja prac i blokowanie kont przez administratora
**Jako** administrator platformy **chcę** przeglądać zgłoszone lub oczekujące prace oraz blokować konta naruszające regulamin, **aby** utrzymać wysoką jakość i autentyczność rękodzieła w serwisie.  
*Priorytet:* **Must have** | *Status:* **Zrobione w MVP**

- **Scenariusz 1 (Zablokowanie konta naruszającego zasady):**
  - **Given** jestem zalogowany jako administrator w panelu moderacji i widzę listę kont użytkowników.
  - **When** wybieram konto naruszające regulamin i uruchamiam blokadę jego adresu e-mail.
  - **Then** konto zostaje oznaczone jako zablokowane i traci możliwość dalszego korzystania z funkcji wymagających logowania.

---

### US-05: Powiadomienie przy próbie logowania na zablokowane konto
**Jako** użytkownik, którego konto zostało zablokowane, **chcę** zobaczyć wyraźne powiadomienie o blokadzie podczas próby logowania, **aby** wiedzieć, dlaczego nie mogę uzyskać dostępu do serwisu, zamiast błędnie podejrzewać pomyłkę w haśle.  
*Priorytet:* **Must have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Próba logowania na zablokowane konto):**
  - **Given** moje konto zostało wcześniej zablokowane przez administratora.
  - **When** wpisuję poprawne lub przypisane do tego konta dane na ekranie logowania i klikam „Zaloguj się”.
  - **Then** system nie tworzy sesji logowania i wyświetla czytelne powiadomienie informujące wprost, że konto zostało zablokowane (wraz ze wskazaniem możliwości kontaktu z administracją).

---

### US-06: Współdzielenie katalogu i zamówień między urządzeniami
**Jako** artysta i kupujący **chcę**, aby wystawione prace, portfolio i złożone zamówienia były widoczne dla innych użytkowników niezależnie od przeglądarki i urządzenia, **aby** móc realnie sprzedawać i kupować dzieła między różnymi osobami.  
*Priorytet:* **Must have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Widoczność nowej oferty na innym urządzeniu):**
  - **Given** jestem zalogowanym artystą na komputerze i dodaję nową pracę do katalogu.
  - **When** inny użytkownik otwiera katalog ArtVint na swoim telefonie lub w innej przeglądarce.
  - **Then** widzi nowo dodaną pracę z jej aktualną ceną, zdjęciami i statusem dostępności.

---

### US-07: Konfiguracja dostępnych metod dostawy i odbioru osobistego na profilu artysty
**Jako** artysta **chcę** wskazać na moim profilu pracowni, czy udostępniam odbiór osobisty oraz z jakich dostawców (np. InPost, ORLEN Paczka, DPD) mogę nadawać paczki, **aby** kupujący wybierali wyłącznie formy dostawy realnie dostępne w mojej okolicy i pracowni.  
*Priorytet:* **Should have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Wyłączenie odbioru osobistego na profilu artysty):**
  - **Given** jestem zalogowanym artystą w ustawieniach mojego profilu pracowni i wyłączam opcję „Odbiór osobisty”.
  - **When** kupujący dodaje moje dzieło do koszyka i wybiera metodę dostawy.
  - **Then** opcja „Odbiór osobisty” nie jest dostępna do wyboru dla tego zamówienia.
- **Scenariusz 2 (Wybór obsługiwanych dostawców):**
  - **Given** w ustawieniach profilu pracowni zaznaczam jako dostępnego wyłącznie przewoźnika „InPost” (bez „ORLEN Paczka” i „DPD”).
  - **When** kupujący przechodzi do wyboru dostawy w koszyku dla mojego dzieła.
  - **Then** na liście form dostawy widzi wyłącznie „InPost” i nie może wybrać nieobsługiwanych przez mnie przewoźników.

---

### US-08: Rzemieślniczy, mniej „AI-owy” interfejs użytkownika
**Jako** odwiedzający miłośnik rękodzieła **chcę**, aby strona miała spójny, ciepły i autorski wygląd inspirowany pracownią artystyczną, **aby** od razu czuć zaufanie do autentyczności serwisu zamiast wrażenia kolejnej generycznej strony wygenerowanej przez AI.  
*Priorytet:* **Should have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Spójność odświeżonej identyfikacji wizualnej):**
  - **Given** otwieram stronę główną katalogu, kartę dzieła oraz profil pracowni na komputerze i urządzeniu mobilnym.
  - **When** przeglądam układ kart, typografię, paletę kolorów oraz elementy graficzne interfejsu.
  - **Then** wszystkie główne widoki stosują nową, spójną stylistykę rzemieślniczą zdefiniowaną w wytycznych wizualnych projektu, bez generycznych gradientowych banerów i powtarzalnych układów szablonowych.

---

### US-09: Widok przecenionej ceny po negocjacji
**Jako** kupujący **chcę**, aby po wynegocjowaniu nowej ceny za dzieło przy ofercie wyświetlała się przekreślona cena pierwotna oraz nowa cena po obniżce, **aby** mieć jasność, ile oszczędzam i za jaką kwotę finalnie kupuję pracę.  
*Priorytet:* **Should have** | *Status:* **Częściowo w MVP**

- **Scenariusz 1 (Wyświetlenie przekreślonej ceny po akceptacji negocjacji):**
  - **Given** oglądam dostępną pracę z ceną pierwotną 400 zł i możliwością negocjacji.
  - **When** proponuję cenę 340 zł i oferta negocjacyjna zostaje zaakceptowana.
  - **Then** na karcie dzieła, w szczegółach oferty oraz w podsumowaniu koszyka widzę przekreśloną kwotę „400 zł” oraz aktywną cenę „340 zł”.

---

### US-10: Wyróżnianie i podbijanie ofert przez artystów
**Jako** artysta **chcę** mieć możliwość odpłatnego wyróżnienia lub podbicia wybranej pracy w katalogu, **aby** zwiększyć jej widoczność wśród kupujących i szybciej znaleźć nabywcę.  
*Priorytet:* **Should have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Wyróżnienie oferty):**
  - **Given** jestem zalogowanym artystą posiadającym aktywną ofertę w katalogu.
  - **When** wybieram opcję wyróżnienia oferty na określony czas i zatwierdzam wydatek.
  - **Then** oferta otrzymuje subtelne oznaczenie „Wyróżnione” i pojawia się wyżej na liście wyników w swojej kategorii przez opłacony okres.

---

### US-11: Płatności online i prowizja od sprzedaży
**Jako** kupujący i właściciel platformy **chcę**, aby finalizacja zakupu odbywała się przez bezpieczną płatność online z automatycznym naliczeniem niewielkiej prowizji, **aby** transakcja była wygodna, a platforma mogła się utrzymywać i rozwijać.  
*Priorytet:* **Should have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Zakup z naliczeniem prowizji):**
  - **Given** kupujący ma w koszyku dzieło o wartości 300 zł i wybrany sposób dostawy.
  - **When** opłaca zamówienie przez zintegrowaną bramkę płatności i płatność kończy się sukcesem.
  - **Then** zamówienie zmienia status na opłacone, kupujący otrzymuje potwierdzenie zakupu, a system rejestruje należną prowizję platformy zgodnie z obowiązującą stawką.

---

### US-12: Galeria procesu tworzenia (WIP) przy ofercie
**Jako** kupujący **chcę** zobaczyć zdjęcia z procesu powstawania dzieła (np. szkice, etapy rzeźbienia lub wypalania) na stronie oferty, **aby** mieć pewność, że kupuję autentyczne rękodzieło, a nie produkt z masowej produkcji lub wygenerowany przez AI.  
*Priorytet:* **Should have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Dodanie i wyświetlenie zdjęć WIP):**
  - **Given** artysta wystawia nową pracę lub edytuje istniejącą ofertę.
  - **When** dodaje od 1 do 3 zdjęć dokumentujących proces powstawania dzieła i zapisuje ofertę.
  - **Then** w szczegółach oferty pojawia się sekcja „Proces tworzenia (WIP)”, w której kupujący może obejrzeć dodane etapy pracy.

---

### US-13: Kalendarz targów i rezerwacja dzieła na żywo
**Jako** kupujący **chcę** sprawdzić w kalendarzu, na jakich targach lub wystawach pojawi się artysta, i zarezerwować wybrane dzieło do obejrzenia na miejscu, **aby** ocenić je na żywo przed podjęciem decyzji o zakupie.  
*Priorytet:* **Could have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Rezerwacja na targi):**
  - **Given** artysta dodał nadchodzące wydarzenie targowe do swojego kalendarza i włączył przy pracy opcję obejrzenia na targach.
  - **When** wybieram to wydarzenie przy ofercie i wysyłam prośbę o rezerwację dzieła na czas targów.
  - **Then** artysta otrzymuje zgłoszenie rezerwacji, a po potwierdzeniu terminu praca jest oznaczona jako zarezerwowana na czas trwania wydarzenia.

---

### US-14: Nieprzeszkadzające reklamy dopasowane do rękodzieła
**Jako** właściciel platformy **chcę** wyświetlać nienachalne reklamy materiałów plastycznych lub wydarzeń artystycznych w wydzielonych miejscach serwisu, **aby** dywersyfikować przychody aplikacji bez zniechęcania użytkowników.  
*Priorytet:* **Could have** | *Status:* **Do zrobienia**

- **Scenariusz 1 (Wyświetlanie nienachalnej reklamy):**
  - **Given** użytkownik przegląda katalog prac na komputerze lub smartfonie.
  - **When** wczytuje się lista ofert.
  - **Then** reklama pojawia się wyłącznie w dedykowanym, wyraźnie oznaczonym miejscu (np. między sekcjami siatki), nie zasłania zdjęć dzieł, nie otwiera wyskakujących okienek (pop-up) i nie blokuje nawigacji.

---

### US-15: Automatyczne generowanie etykiet kurierskich
**Jako** artysta sprzedający dzieła **chcę** wygenerować gotową etykietę nadawczą jednym kliknięciem po opłaceniu zamówienia, **aby** zaoszczędzić czas podczas pakowania i wysyłki paczki.  
*Priorytet:* **Won't have** *(na ten etap)* | *Status:* **Do zrobienia**

- **Scenariusz 1 (Pobranie etykiety po opłaceniu zamówienia):**
  - **Given** zamówienie zostało opłacone i ma wybrany punkt odbioru.
  - **When** sprzedawca klika przycisk wygenerowania etykiety w panelu sprzedaży.
  - **Then** system pobiera numer przesyłki od przewoźnika i udostępnia gotowy plik etykiety do wydruku.

---

## 5. Wymagania niefunkcjonalne (NFR)

| ID | Kategoria | Opis wymagania i mierzalne kryterium akceptacji | Priorytet (MoSCoW) | Status w MVP |
| --- | --- | --- | --- | --- |
| **NFR-01** | **Bezpieczeństwo** | Hasła użytkowników muszą być przechowywane wyłącznie w formie bezpiecznego skrótu kryptograficznego z solą (nigdy w postaci jawnej), a sesje zalogowanych użytkowników muszą być izolowane i unieważniane po wylogowaniu, zmianie hasła lub zablokowaniu konta. | **Must have** | Zrobione w MVP |
| **NFR-02** | **Wydajność** | Lista ofert w katalogu oraz wyniki wyszukiwania punktów odbioru (InPost, ORLEN, DPD) powinny ładować się i odpowiadać w czasie poniżej **1,5 sekundy** w standardowych warunkach sieciowych, bez blokowania przewijania strony. | **Must have** | Częściowo w MVP *(katalog lokalny natychmiastowy; wyszukiwarka punktów korzysta z cache backendu)* |
| **NFR-03** | **Dostępność (Accessibility)** | Kluczowe elementy interfejsu (formularze logowania/rejestracji, przyciski koszyka, nawigacja, komunikaty o błędach i powiadomienia) muszą być w pełni obsługiwane klawiaturą, posiadać czytelny kontrast tekstu (min. poziom **WCAG 2.1 AA**) oraz opisy alternatywne (`alt`) dla zdjęć dzieł. | **Should have** | Częściowo w MVP *(do weryfikacji i uzupełnienia przy odświeżaniu UI)* |
| **NFR-04** | **Niezawodność i trwałość danych** | Dane o kontach, ofertach, zamówieniach, negocjacjach i wiadomościach muszą być zapisywane po stronie serwera z zachowaniem spójności transakcyjnej, tak aby odświeżenie strony lub zmiana urządzenia przez użytkownika nie powodowały utraty danych. | **Must have** | Częściowo w MVP *(konta, czat i powiadomienia są w SQLite; katalog, portfolio i zamówienia wymagają migracji z `localStorage`)* |
