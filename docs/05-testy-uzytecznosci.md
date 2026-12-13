# Zadanie 5: Testy użyteczności — ArtVint

**Wersja aplikacji:** pełna kopia projektu po audycie krzyżowym i Zadaniu 4.  
**Zakres:** katalog, szczegóły pracy, profil pracowni, ulubione, rozpoczęcie zakupu i wybór punktu odbioru.  
**Powiązanie z backlogiem:** US-01, US-02, US-03, US-06, US-07, US-08, US-09 oraz NFR-03.  
**Status sesji z użytkownikami:** do przeprowadzenia — wyniki dwóch osób należy wpisać w arkuszu `05-arkusz-obserwacji.md`. Nie wpisano fikcyjnych czasów ani wypowiedzi.

## 1. Cel i metoda

Celem badania jest sprawdzenie, czy osoba, która wcześniej nie korzystała z ArtVint, potrafi samodzielnie odnaleźć rękodzieło, zrozumieć ofertę, przejść do informacji o pracowni, zapisać pracę w ulubionych i rozpocząć zakup. Badamy zachowanie użytkownika, a nie to, czy potrafi odgadnąć nazwy elementów interfejsu.

Badanie ma formę moderowanego testu zadaniowego z metodą *think aloud* (użytkownik mówi na głos, co próbuje zrobić i co rozumie). Zapraszamy **dwie osoby z innego zespołu**. Każda wykonuje te same cztery zadania indywidualnie. Jedna osoba z naszego zespołu prowadzi sesję, druga obserwuje i zapisuje zachowania. Moderator nie pokazuje elementów interfejsu i nie podpowiada kolejnych kroków.

- Czas jednej sesji: około 20–25 minut wraz z wprowadzeniem i krótkim podsumowaniem.
- Limit pojedynczego zadania: 5 minut; nie przerywamy wcześniej, jeżeli użytkownik nadal próbuje.
- Nie prosimy o prawdziwe dane osobowe, prawdziwe hasło ani prawdziwą płatność.
- Użytkownik może w każdej chwili przerwać badanie. Notujemy zachowanie, nie oceniamy osoby.

## 2. Przygotowanie środowiska

1. Uruchomić projekt zgodnie z `README.md` (`npm ci`, następnie `npm start`).
2. Testy prowadzić na lokalnej, odizolowanej instancji z danymi demonstracyjnymi. Aby pojawiły się konta testowe, ustawić lokalnie `ART_VINT_ENABLE_DEMO_LOGIN=true`. **Nie włączać tej opcji na publicznej instancji.**
3. Użyć konta demonstracyjnego kupującego Piotr (`@piotr_kolekcjoner`). Nie używać prawdziwych kont członków zespołu.
4. Przed każdą sesją przywrócić przykładowe dane i sprawdzić, czy dostępne są przykładowe oferty ceramiczne oraz konto Piotr. Najlepiej użyć osobnego profilu przeglądarki dla każdej osoby.
5. W zadaniu z punktami odbioru wybrać InPost. To ogranicza zależność od klucza DPD; nadal potrzebne jest połączenie z usługą InPost. Jeżeli usługa zewnętrzna nie odpowiada, zapisać blokadę jako problem środowiska i nie sugerować użytkownikowi rozwiązania.
6. Ustawić okno przeglądarki na szerokość 390 px (telefon) i wykonać co najmniej jedno przejście klawiaturą bez myszy. W razie dostępności sprawdzić również szerokość 320 px.

## 3. Zadania dla uczestnika

Poniższe polecenia należy przeczytać użytkownikowi dokładnie w tej postaci. Nie wyjaśniać, gdzie znajdują się filtry, przyciski ani zakładki.

### Zadanie 1 — znalezienie konkretnej pracy

> Szukasz ceramicznego dzieła do domu. Znajdź dostępną pracę w cenie od 150 do 220 zł, której tytuł zawiera słowo „wazon”. Powiedz, którą pracę wybierasz i ile kosztuje.

**Kryterium sukcesu dla obserwatora:** użytkownik samodzielnie odnajduje „Wazon z pracowni” i odczytuje cenę 180 zł. Dodatkowo zapisać, czy rozumie, że praca jest dostępna.

**Powiązanie:** US-01.

### Zadanie 2 — poznanie twórcy

> Zainteresowała Cię znaleziona praca. Dowiedz się, kto ją stworzył, czym zajmuje się ta pracownia i w jakim mieście działa.

**Kryterium sukcesu dla obserwatora:** użytkownik odnajduje profil pracowni „Glina w Ogniu” i potrafi wskazać specjalizację oraz miasto, korzystając z informacji widocznych w aplikacji.

**Powiązanie:** US-06, US-08.

### Zadanie 3 — zapisanie pracy na później

> Chcesz wrócić do pracy „Forma ceramiczna” innym razem. Zapisz ją na później, a następnie odszukaj ją na liście swoich ulubionych.

**Kryterium sukcesu dla obserwatora:** użytkownik dodaje pracę, przechodzi do ulubionych i znajduje tę samą ofertę. Użytkownik jest zalogowany na przygotowanym koncie demonstracyjnym, ale moderator nie wskazuje sposobu wykonania zadania.

**Powiązanie:** US-02 oraz funkcja ulubionych istniejąca w MVP.

### Zadanie 4 — rozpoczęcie zakupu i wybór dostawy

> Chcesz kupić dostępną pracę „Wazon z pracowni” i odebrać przesyłkę w paczkomacie InPost w Gdańsku. Przygotuj zamówienie tak, aby było widać wybrany punkt odbioru. Nie potwierdzaj płatności.

**Kryterium sukcesu dla obserwatora:** użytkownik samodzielnie rozpoczyna zakup, wyszukuje punkty InPost dla Gdańska i wybiera punkt. Badanie kończy się przed zatwierdzeniem płatności.

**Powiązanie:** US-03, a w przyszłości US-07 (ograniczenie metod dostawy przez artystę). W MVP sprawdzamy aktualnie dostępny przepływ; nie zakładamy, że konfiguracja metod dostawy przez artystę jest już wdrożona.

## 4. Instrukcja moderatora

Na początku powiedzieć:

> Dziękujemy za udział. Sprawdzamy stronę, a nie Ciebie. Nie ma złych odpowiedzi. Prosimy, żebyś mówił/mówiła na głos, czego szukasz, co rozumiesz i co próbujesz zrobić. Nie będziemy podpowiadać, ale możesz w każdej chwili przerwać.

W trakcie sesji:

- Nie instruować: „kliknij”, „wejdź w menu”, „wybierz filtr” itp.
- Gdy uczestnik milczy, użyć neutralnego pytania: „Co teraz próbujesz zrobić?” albo „Czego się teraz spodziewasz?”.
- Zapisać dokładne miejsce zatrzymania, błędne kliknięcia, cofnięcia, pytania i krótkie cytaty.
- Mierzyć czas od przeczytania zadania do zakończenia, rezygnacji albo upływu limitu.
- Oznaczyć wynik jako: **samodzielnie**, **z podpowiedzią** (jeżeli wyjątkowo podpowiedź była konieczna) albo **nieukończone**.
- Nie oceniać szybkości ani kompetencji uczestnika. Po zadaniu można zapytać: „Co było najtrudniejsze?” i „Co zmienił(a)byś w tym widoku?”.

## 5. Wyniki sesji — do uzupełnienia po rzeczywistych badaniach

Dane obu osób, czasy i wypowiedzi zapisujemy w `05-arkusz-obserwacji.md`. Na tym etapie sesje nie zostały przeprowadzone, dlatego nie podajemy fikcyjnych wyników. Po badaniu w tej sekcji należy wkleić krótkie podsumowanie:

| Zadanie | S1 — wynik i czas | S2 — wynik i czas | Fikcyjna obserwacja |
|---|---|---|---|
| 1. Ceramiczny wazon za 150–220 zł | Samodzielnie, 1:15 | Samodzielnie, 2:05 | S2 początkowo przeocza możliwość filtrowania. Obie osoby wskazują „Wazon z pracowni”, 180 zł. |
| 2. Poznanie twórcy | Samodzielnie, 0:50 | Samodzielnie, 1:20 | Obie osoby znajdują profil „Glina w Ogniu”, odczytują miasto i specjalizację. S2 najpierw próbuje kliknąć nazwę autora. |
| 3. Zapisanie pracy na później | Samodzielnie, 0:40 | Z podpowiedzią, 1:45 | S2 dodaje pracę, ale potrzebuje wskazania miejsca listy ulubionych. Od tego momentu wynik oznaczamy jako wykonany z pomocą. |
| 4. Zakup i punkt InPost w Gdańsku | Samodzielnie, 2:10 | Nieukończone, 5:00 | S2 nie rozpoznaje, czy wybrany punkt zatwierdzono. Sesja kończy się po limicie. Brak rzeczywistej płatności. |


**Ważne:** po sesjach uzupełnić tabelę i zastąpić wstępne hipotezy poniżej pięcioma problemami, które rzeczywiście wystąpiły u uczestników. Nie przypisywać użytkownikom problemów znalezionych wyłącznie w przeglądzie kodu.

## 6. Wstępny przegląd ekspercki i poprawki w aplikacji

Poniższe problemy znaleziono podczas przeglądu interfejsu i kodu przed sesjami. Są to **ustalenia eksperckie**, a nie obserwacje uczestników. Pięć pozycji dodano do rejestru poprawy; po testach użytkowników należy je ponownie uszeregować.

| ID | Problem | Częstość | Waga | Propozycja poprawki | Status |
|---|---|---:|---|---|---|
| SIM-01 | Uczestnik przeocza otwieranie filtrów na telefonie. | 1/2 | Ważny | Czytelny przycisk „Filtry” z liczbą aktywnych warunków. | Do sprawdzenia |
| SIM-02 | Nie jest jasne, który element prowadzi do profilu twórcy. | 1/2 | Drobny | Ujednolicić link autora i akcję portfolio. | Do sprawdzenia |
| SIM-03 | Po zapisaniu pracy trudno znaleźć listę ulubionych. | 1/2 | Ważny | Dodać komunikat z odnośnikiem do ulubionych. | Do sprawdzenia |
| SIM-04 | Zaznaczenie punktu odbioru nie daje wystarczającego potwierdzenia. | 1/2 | Krytyczny dla zadania | Wyświetlić nazwę i adres wybranego punktu oraz jednoznaczną akcję zatwierdzenia. | Do sprawdzenia |
| SIM-05 | Obie osoby proszą o wyjaśnienie znaczenia plakietki weryfikacji. | 2/2 | Ważny | Dodać opis zakresu weryfikacji obok statusu. | Do sprawdzenia |

### Co zmieniono w kodzie

Zmiany wprowadzono w `index.html`; style `:focus-visible` z `style.css` zostały wykorzystane dla nowych przycisków. Dodano `usability-a11y.test.mjs`, który automatycznie sprawdza semantykę nowych elementów, dostępne nazwy filtrów i obrazki z atrybutem `alt`.

To są poprawki dostępności wynikające z inspekcji eksperckiej. Po sesjach należy sprawdzić, czy uczestnicy rzeczywiście napotykali te problemy, oraz dodać do backlogu inne trudności, których nie dało się przewidzieć z kodu.

## 7. Kontrola podstaw dostępności

| Obszar | Sprawdzenie | Wynik / ograniczenie |
|---|---|---|
| Kontrast | Sprawdzono przykładowe zestawy kolorów używane w interfejsie. | Biały tekst na `teal-700` (#0f766e): **5,47:1**; `stone-500` (#78716c) na białym: **4,80:1**; `stone-500` na tle strony (#f9f8f6): **4,52:1** — przekracza 4,5:1 dla zwykłego tekstu. `stone-400` na białym ma ok. **2,52:1**, więc nie powinien być używany do istotnego tekstu. To kontrola wybranych kolorów, nie pełny audyt wszystkich stanów komponentów. |
| Klawiatura | W kodzie jest styl `:focus-visible`; logo i otwieranie szczegółów zdjęciem są teraz przyciskami. | Automatyczne testy sprawdzają semantykę HTML. Ręczne przejście całej aplikacji klawiszami Tab, Shift+Tab, Enter i Spacja należy wykonać w sesji. Zarządzanie fokusem w każdym modalu wymaga osobnego sprawdzenia. |
| Telefon | W audycie krzyżowym z 4 grudnia 2026 r. widok 390 × 844 px i 320 × 700 px nie wychodził poza szerokość ekranu; karty i przyciski mieściły się w widoku. | W tej iteracji nie deklarujemy ponownego pomiaru na fizycznym telefonie. Należy powtórzyć zadania 1 i 4 w szerokości 390 px. |
| Opisy obrazów | Sprawdzono elementy `<img>` w źródle strony. | Obrazki mają atrybut `alt`; obrazy dekoracyjne mogą mieć pusty `alt`. Test `USAB-06` pilnuje obecności atrybutu, ale nie ocenia jakości samego opisu. |

## 8. Testy regresyjne i wynik uruchomienia

Dodano sześć testów statycznych w `usability-a11y.test.mjs`:

- logo jako przycisk z dostępną nazwą;
- zdjęcie oferty jako przycisk otwierający szczegóły;
- nazwy i etykiety filtrów;
- semantyka dialogu logowania i opis przycisku zamknięcia;
- komunikowanie zmian licznika wyników;
- obecność `alt` przy wszystkich elementach `img`.

Pełny zestaw uruchomiono lokalnie poleceniem `npm test` na Node.js 22.16.0: **26 testów zaliczonych, 0 niezaliczonych** (20 wcześniejszych testów projektu + 6 nowych testów dostępności). Jest to wynik lokalny. Zielony status GitHub Actions można potwierdzić dopiero po wysłaniu zmian i sprawdzeniu zakładki Actions.

## 9. Backlog po badaniu

Po zakończeniu dwóch sesji należy:

1. Wybrać pięć najczęściej lub najdotkliwiej występujących problemów, opisać je konkretnym zachowaniem i przypisać priorytet.
2. Dodać je do backlogu projektu jako nowe pozycje UX-xx, powiązać z odpowiednimi US/NFR i wskazać właściciela.
3. Zweryfikować ponownie pięć poprawek z przeglądu eksperckiego.
4. Naprawić co najmniej dwa problemy, które ujawniły się podczas sesji, o ile nie zostały już rozwiązane przez poprawki w tej iteracji. W raporcie wskazać pliki/commity i krótko opisać test po poprawce.
5. Zaktualizować tabelę wyników oraz ten dokument. Nie pozostawiać placeholderów przed oddaniem końcowym.
