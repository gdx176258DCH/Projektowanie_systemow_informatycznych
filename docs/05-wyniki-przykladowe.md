# Zadanie 5 — przykładowe wyniki testów użyteczności

> **SYMULACJA — DANE FIKCYJNE.** Materiał pokazuje sposób opracowania wyników. Nie przeprowadzono opisanych sesji. Czasy, zachowania i wypowiedzi wymyślono na potrzeby przykładu. Nie stanowią dowodu wykonania badań ani rzeczywistych usterek aplikacji.

Scenariusz: [plan testów](05-testy-uzytecznosci.md). Rzeczywiste obserwacje należy zapisać w [arkuszu obserwacji](05-arkusz-obserwacji.md). Status rzeczywistych sesji pozostaje bez zmian.

## Założenia przykładu

Dwie fikcyjne osoby: S1 na komputerze i S2 w widoku telefonu 390 px. Obie korzystają z odizolowanej instancji demonstracyjnej. Przykład nie potwierdza testu na konkretnym urządzeniu ani wersji aplikacji. Limit zadania: 5 minut.

## Przykładowy przebieg czterech zadań

| Zadanie | S1 — wynik i czas | S2 — wynik i czas | Fikcyjna obserwacja |
|---|---|---|---|
| 1. Ceramiczny wazon za 150–220 zł | Samodzielnie, 1:15 | Samodzielnie, 2:05 | S2 początkowo przeocza możliwość filtrowania. Obie osoby wskazują „Wazon z pracowni”, 180 zł. |
| 2. Poznanie twórcy | Samodzielnie, 0:50 | Samodzielnie, 1:20 | Obie osoby znajdują profil „Glina w Ogniu”, odczytują miasto i specjalizację. S2 najpierw próbuje kliknąć nazwę autora. |
| 3. Zapisanie pracy na później | Samodzielnie, 0:40 | Z podpowiedzią, 1:45 | S2 dodaje pracę, ale potrzebuje wskazania miejsca listy ulubionych. Od tego momentu wynik oznaczamy jako wykonany z pomocą. |
| 4. Zakup i punkt InPost w Gdańsku | Samodzielnie, 2:10 | Nieukończone, 5:00 | S2 nie rozpoznaje, czy wybrany punkt zatwierdzono. Sesja kończy się po limicie. Brak rzeczywistej płatności. |

## Przykładowe podsumowanie

| Miara | S1 | S2 |
|---|---:|---:|
| Samodzielnie ukończone zadania | 4/4 | 2/4 |
| Zadania z podpowiedzią | 0 | 1 |
| Zadania nieukończone | 0 | 1 |
| Łączny czas zadań | 4:55 | 10:10 |
| Fikcyjna ocena łatwości 1–5 | 4 | 3 |

W symulacji ukończono samodzielnie 6 z 8 prób, czyli 75%. To wyłącznie ilustracja obliczenia. Przy dwóch osobach wynik rzeczywistego badania również nie pozwala wnioskować o całej populacji użytkowników.

## Pięć hipotetycznych problemów

Identyfikatory SIM odróżniają te hipotezy od potwierdzonych problemów UX. Częstość dotyczy wyłącznie wymyślonych sesji.

| ID | Hipotetyczny problem | Częstość | Waga | Propozycja poprawki | Status |
|---|---|---:|---|---|---|
| SIM-01 | Uczestnik przeocza otwieranie filtrów na telefonie. | 1/2 | Ważny | Czytelny przycisk „Filtry” z liczbą aktywnych warunków. | Do sprawdzenia |
| SIM-02 | Nie jest jasne, który element prowadzi do profilu twórcy. | 1/2 | Drobny | Ujednolicić link autora i akcję portfolio. | Do sprawdzenia |
| SIM-03 | Po zapisaniu pracy trudno znaleźć listę ulubionych. | 1/2 | Ważny | Dodać komunikat z odnośnikiem do ulubionych. | Do sprawdzenia |
| SIM-04 | Zaznaczenie punktu odbioru nie daje wystarczającego potwierdzenia. | 1/2 | Krytyczny dla zadania | Wyświetlić nazwę i adres wybranego punktu oraz jednoznaczną akcję zatwierdzenia. | Do sprawdzenia |
| SIM-05 | Obie osoby proszą o wyjaśnienie znaczenia plakietki weryfikacji. | 2/2 | Ważny | Dodać opis zakresu weryfikacji obok statusu. | Do sprawdzenia |

### Przykładowe wypowiedzi — wymyślone

- S1: „Nie wiem, co dokładnie potwierdza ta plakietka”.
- S2: „Zapisałem pracę, ale gdzie mam ją teraz znaleźć?”.
- S2: „Kliknąłem punkt, tylko nie wiem, czy już jest wybrany”.

## Proponowana kolejność dalszych działań

1. Przeprowadzić rzeczywiste sesje i zapisać zachowania bez sugerowania odpowiedzi.
2. Sprawdzić, czy którykolwiek z problemów SIM faktycznie występuje. Dopiero wtedy dodać potwierdzoną pozycję do backlogu UX.
3. W przykładzie pierwszeństwo miałyby SIM-04 i SIM-03: blokada dostawy oraz trudność powrotu do zapisanej oferty.
4. Po rzeczywistej poprawce powtórzyć odpowiednie zadania i wskazać commit oraz wynik ponownego testu.

**W tym pliku nie deklarujemy wykonania poprawek, ponownego badania ani zaliczenia wymagań dotyczących dwóch rzeczywistych uczestników.**
