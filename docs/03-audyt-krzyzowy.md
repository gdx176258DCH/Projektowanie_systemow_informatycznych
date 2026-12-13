# Zadanie 3: Audyt krzyżowy kodu – SafeSpot

**Projekt audytowany:** SafeSpot („Dziki w Gdańsku”)  
**Data audytu:** 4 grudnia 2026 r.  
**Zakres technologiczny:** Android (Kotlin, Jetpack Compose), Firebase / Cloud Functions  
**Źródło:** raport audytowy przekazany przez drugi zespół  
**Ogólna ocena:** bardzo dobra – dojrzałe MVP, wymagające kilku punktowych poprawek przed wdrożeniem produkcyjnym.

---

## 1. Podsumowanie wykonawcze

SafeSpot jest aplikacją mobilną służącą do zgłaszania obserwacji dzikich zwierząt i monitorowania wybranych obszarów. Według audytu projekt ma przejrzystą architekturę, korzysta z nowoczesnego stosu technologicznego i zawiera dobrze zaprojektowane reguły walidacji danych w Firestore.

Audytujący pozytywnie ocenili przede wszystkim:

- brak zakodowanych na stałe kluczy API, haseł i tokenów w sprawdzonym kodzie źródłowym;
- prawidłowe wykluczenie wrażliwych plików konfiguracyjnych i kluczy podpisujących z repozytorium;
- walidację pól, typów danych, współrzędnych i znaczników czasu w regułach Firestore;
- brak klasycznych wektorów SQL injection i XSS w przeanalizowanym stosie (brak SQL i WebView, renderowanie przez Jetpack Compose);
- ograniczony zakres danych kont użytkowników – aplikacja nie wymaga tradycyjnej rejestracji;
- czytelny podział kodu, reaktywne zarządzanie stanem przez StateFlow oraz synchronizację zapisu ustawień z użyciem Mutex;
- istnienie testów jednostkowych oraz obsługę podstawowych stanów błędów interfejsu.

W raporcie wskazano **jeden problem krytyczny**, **cztery problemy ważne** i **trzy problemy drobne**. Najpilniejszy problem dotyczy braku uwierzytelniania przy zapisie i aktualizacji dokumentów w kolekcji `watches`. Pozostałe uwagi dotyczą konfiguracji Firebase App Check, kopii zapasowych Androida, ochrony kodu release, informacji o prywatności, usuwania danych oraz higieny zależności i zasobów.

### 1.1. Zestawienie ustaleń

| Waga | Liczba | Najważniejszy zakres |
|---|---:|---|
| **Krytyczny** | 1 | Brak uwierzytelniania operacji na `watches` |
| **Ważny** | 4 | App Check w release, backup danych, minifikacja release, prywatność i usuwanie danych |
| **Drobny** | 3 | Lockfile i licencje, martwe zasoby, duplikacja konfiguracji |

---

## 2. Zakres i ograniczenia audytu

Drugi zespół przeprowadził przegląd według obszarów wymaganych w zadaniu:

1. klucze API, hasła i tokeny;
2. walidacja danych wejściowych i bezpieczeństwo;
3. zależności i licencje;
4. dane osobowe i RODO;
5. wykorzystanie AI i obowiązki informacyjne;
6. czytelność kodu, martwy kod, duplikaty i obsługa błędów.

**Ograniczenia:** audytujący otrzymali archiwum ZIP bez katalogu `.git`. Z tego powodu nie zweryfikowali historii commitów. Nie należy zatem traktować pozytywnego wyniku sprawdzenia aktualnego kodu jako potwierdzenia, że sekrety nigdy nie znalazły się w historii repozytorium. Przekazany raport nie zawiera również wyników rozmowy z autorami SafeSpot ani potwierdzenia wdrożenia poprawek.

---

## 3. Wyniki szczegółowe

### 3.1. Klucze API, hasła i tokeny

**Ocena obszaru: pozytywna, z jednym zaleceniem konfiguracyjnym.**

#### Mocne strony

- W sprawdzonym kodzie źródłowym nie znaleziono zakodowanych na stałe kluczy API, haseł ani tokenów.
- `.gitignore` wyklucza m.in. `google-services.json`, `local.properties`, `signing.properties`, pliki `.keystore` / `.jks` oraz `.env`.
- W repozytorium udostępniono szablony plików konfiguracyjnych `*.example`.

**Ograniczenie:** z uwagi na brak katalogu `.git` historia commitów nie została sprawdzona.

#### [WAŻNY-01] Zależność debugowa Firebase App Check dołączana do builda release

- **Lokalizacja:** `app/build.gradle.kts`
- **Element:** `implementation("com.google.firebase:firebase-appcheck-debug")`
- **Problem:** biblioteka przeznaczona do debugowania jest deklarowana jako zwykła zależność `implementation`, więc jest dołączana również do wariantu release.
- **Ryzyko:** niepotrzebne udostępnianie komponentu debugowego w produkcyjnym artefakcie i osłabienie rozdzielenia konfiguracji deweloperskiej od produkcyjnej.
- **Rekomendacja:** przenieść zależność do `debugImplementation`, a wariant release skonfigurować wyłącznie z produkcyjnym dostawcą App Check. Zachować istniejące sprawdzenie `debuggable && emulator` w `SafeSpotApp.kt`.

### 3.2. Walidacja danych wejściowych i bezpieczeństwo

**Ocena obszaru: bardzo dobra, z jednym problemem krytycznym i jednym ważnym.**

#### Mocne strony

- W przeanalizowanym stosie nie zidentyfikowano klasycznych podatności SQL injection ani XSS: aplikacja nie korzysta z bazy SQL ani WebView, a tekst jest renderowany przez Jetpack Compose.
- Reguły `firebase/firestore.rules` stosują ścisłą listę dozwolonych pól (`hasOnly`), sprawdzają typy danych, zakresy współrzędnych oraz znaczniki czasu z użyciem `nearNow`.
- Projekt wykorzystuje Firebase App Check z Play Integrity.

#### [KRYTYCZNY-01] Brak uwierzytelniania przy zapisie do kolekcji `watches`

- **Lokalizacja:** `firebase/firestore.rules`, `match /watches/{installId}`
- **Problem:** zapis i aktualizacja dokumentu `watches/{installId}` wymagają poprawnego formatu identyfikatora, ale nie sprawdzają tożsamości użytkownika. Brakuje Firebase Anonymous Authentication i warunku wiążącego dokument z uwierzytelnionym identyfikatorem.
- **Ryzyko:** według audytu `installId` jest widoczny jako prefiks publicznych identyfikatorów zgłoszeń (`sightings`). Może to umożliwić osobie postronnej nadpisanie ustawień powiadomień innej instalacji.
- **Rekomendacja:** wdrożyć Firebase Anonymous Auth, powiązać identyfikator dokumentu z UID uwierzytelnionego użytkownika i wymagać warunku `request.auth.uid == installId` w odpowiednich operacjach Firestore.
- **Priorytet:** naprawić przed kolejnym publicznym wdrożeniem.

#### [WAŻNY-02] Włączony automatyczny backup danych aplikacji

- **Lokalizacja:** `app/src/main/AndroidManifest.xml`
- **Element:** `android:allowBackup="true"`
- **Problem:** w `SharedPreferences` przechowywane są `installation_id` oraz współrzędne obserwowanego obszaru (`watch_lat`, `watch_lng`). Automatyczna kopia zapasowa może przenosić te informacje poza pierwotną instalację urządzenia.
- **Ryzyko:** zwiększenie zakresu miejsc, w których mogą znaleźć się identyfikator instalacji i dane lokalizacyjne.
- **Rekomendacja:** rozważyć i – zgodnie z rekomendacją audytujących – ustawić `android:allowBackup="false"`, a następnie sprawdzić, czy zachowanie aplikacji po przywróceniu urządzenia jest zgodne z wymaganiami produktu.

### 3.3. Zależności i licencje

**Ocena obszaru: dobra, z zaleceniami dotyczącymi konfiguracji release i powtarzalności wdrożeń.**

#### Mocne strony

- Projekt korzysta z nowoczesnych wersji bibliotek, m.in. Compose BOM, Firebase BOM, MapLibre Compose, Kotlin Coroutines i JTS.
- Cloud Functions korzystają ze środowiska Node.js 22.
- Zależności są pobierane z oficjalnych repozytoriów `google()` i `mavenCentral()`.

#### [WAŻNY-03] Wyłączona minifikacja i obfuskacja w wersji release

- **Lokalizacja:** `app/build.gradle.kts`
- **Element:** `isMinifyEnabled = false`
- **Problem:** build release nie korzysta z R8/ProGuard.
- **Ryzyko:** większy rozmiar artefaktu, pozostawienie nieużywanego kodu zależności i łatwiejsza analiza kodu aplikacji po jej opublikowaniu.
- **Rekomendacja:** włączyć minifikację i obfuskację dla release, przygotować odpowiednie reguły zachowania klas wymaganych przez biblioteki i przetestować kompletny wariant produkcyjny. Nie włączać tej opcji bez testów regresyjnych.

#### [DROBNY-01] Brak `package-lock.json` i noty licencyjnej

- **Lokalizacja:** `firebase/functions/` oraz katalog główny repozytorium
- **Problem:** brak pliku blokady zależności dla Cloud Functions oraz brak widocznego pliku `LICENSE` i atrybucji danych OpenStreetMap.
- **Ryzyko:** instalacje zależności mogą nie być w pełni powtarzalne, a informacje o licencjach i źródłach danych mogą być niekompletne.
- **Rekomendacja:** wygenerować i commitować `firebase/functions/package-lock.json`, dodać odpowiednią licencję projektu oraz widoczną atrybucję `© OpenStreetMap contributors`, zgodnie z warunkami wykorzystania danych i map.

### 3.4. Dane osobowe i RODO

**Ocena obszaru: dobre założenia Privacy by Design, ale brak wystarczającej informacji dla użytkownika i brak pełnego usuwania obserwacji.**

#### Mocne strony

- Aplikacja działa bez tradycyjnego konta użytkownika.
- Nie zbiera imienia, nazwiska, adresu e-mail ani numeru telefonu – według zakresu opisanego w audycie.
- Zgłoszenia automatycznie wygasają po dwóch godzinach.

#### [WAŻNY-04] Brak informacji o przetwarzaniu lokalizacji i tokena FCM oraz brak usuwania wyłączonej obserwacji

- **Lokalizacja:** `StartScreen.kt`, `strings.xml`, `WatchRepository.kt`, `firebase/firestore.rules`
- **Problem:** mimo braku konta aplikacja przetwarza w chmurze dokładną lokalizację GPS oraz token FCM. W interfejsie brakuje krótkiej informacji o prywatności, a wyłączenie obserwacji powoduje jedynie ustawienie `enabled: false`, zamiast usunięcia dokumentu z kolekcji `watches`.
- **Ryzyko:** użytkownik może nie wiedzieć, jakie dane są przetwarzane, w jakim celu i jak może zakończyć ich przetwarzanie. Pozostawienie wyłączonego dokumentu oznacza dalsze przechowywanie danych, które mogą nie być już potrzebne do działania funkcji.
- **Rekomendacja:** dodać łatwo dostępny link do informacji o prywatności, opisać faktycznie przetwarzane dane, cele i okresy przechowywania oraz wdrożyć usuwanie dokumentu `watches` po rezygnacji z obserwacji. Reguły Firestore muszą dopuszczać usuwanie wyłącznie dokumentu należącego do danej instalacji/użytkownika.

**Uwaga dotycząca podstawy prawnej:** przekazany audyt wskazuje potrzebę uzupełnienia informacji RODO, ale nie ustala konkretnej podstawy prawnej dla poszczególnych operacji. Nie należy wpisywać jej do dokumentacji jako rozstrzygniętej bez analizy administratora danych.

### 3.5. Funkcje AI i AI Act

**Status: brak uwag – według audytu obszar nie dotyczy aplikacji.**

Aplikacja nie wykorzystuje modeli AI w interakcji z użytkownikiem końcowym ani nie generuje dla niego treści za pomocą sztucznej inteligencji. Na podstawie przekazanego raportu nie zidentyfikowano potrzeby dodawania komunikatów o interakcji z AI. Wniosek dotyczy zakresu aplikacji sprawdzonego podczas audytu.

### 3.6. Czytelność kodu, martwy kod i obsługa błędów

**Ocena obszaru: dobra, z drobnymi uwagami porządkowymi.**

#### Mocne strony

- Kod ma czytelny podział na warstwy `data`, `ui` i `theme`.
- Zarządzanie stanem opiera się na `StateFlow`.
- `Mutex` służy do synchronizacji zapisu ustawień.
- Projekt zawiera test jednostkowy `SightingVisibilityTest.kt`.
- Obsługiwane są m.in. brak uprawnień, błąd mapy i brak sieci.

#### [DROBNY-02] Nieużywane zasoby i stałe

- **Lokalizacja:** `Models.kt` (`MAX_DESCRIPTION_LENGTH = 280`) oraz `res/values/strings.xml`
- **Problem:** pozostały zasoby dotyczące planowanego pola opisu zgłoszenia (`description_hint`, `description_too_long`, `pick_place`, `send`, `cancel`), choć repozytorium wysyła pusty ciąg `""`.
- **Rekomendacja:** usunąć nieużywane zasoby albo wykorzystać je w kolejnej iteracji, jeśli pole opisu zostanie wprowadzone. Zachować spójność między modelem danych, UI i testami.

#### [DROBNY-03] Duplikacja stałych i konfiguracji

- **Lokalizacja:** `MapScreen.kt`, `WatchAreaMap.kt`, `SafeSpotApp.kt`, `SpotMessagingService.kt`
- **Problem:** adres URL stylu mapy OpenFreeMap jest powielony w dwóch plikach UI, a logika tworzenia kanału powiadomień `sightings` występuje w więcej niż jednym miejscu.
- **Rekomendacja:** wydzielić wspólne wartości i inicjalizację kanału powiadomień do jednego, odpowiedzialnego za nie modułu.

---

## 4. Rejestr problemów i proponowane zgłoszenia do backlogu

Poniższe pozycje można przekazać autorom SafeSpot jako osobne GitHub Issues. Są to propozycje utworzenia zgłoszeń – sam raport nie potwierdza, że zostały już dodane do ich repozytorium.

| ID | Waga | Tytuł zgłoszenia | Lokalizacja | Zalecane działanie |
|---|---|---|---|---|
| AUD-01 | **Krytyczny** | Wymagaj uwierzytelnienia dla dokumentów `watches` | `firebase/firestore.rules` | Wdrożyć Anonymous Auth i sprawdzać `request.auth.uid == installId`. |
| AUD-02 | **Ważny** | Oddziel debug App Check od wariantu release | `app/build.gradle.kts` | Zmienić `implementation` na `debugImplementation` i sprawdzić produkcyjną konfigurację App Check. |
| AUD-03 | **Ważny** | Wyłącz automatyczny backup danych lokalizacyjnych | `app/src/main/AndroidManifest.xml` | Ustawić `android:allowBackup="false"` i przetestować zachowanie aplikacji. |
| AUD-04 | **Ważny** | Włącz i przetestuj R8 dla release | `app/build.gradle.kts` | Włączyć minifikację/obfuskację, dodać potrzebne reguły i wykonać testy release. |
| AUD-05 | **Ważny** | Dodaj informację o prywatności i usuwanie `watches` | `StartScreen.kt`, `strings.xml`, `WatchRepository.kt`, `firestore.rules` | Opisać przetwarzanie GPS i FCM oraz usuwać dokument po rezygnacji. |
| AUD-06 | **Drobny** | Dodaj lockfile i informacje licencyjne | `firebase/functions/`, katalog główny | Dodać `package-lock.json`, `LICENSE` i atrybucję OpenStreetMap. |
| AUD-07 | **Drobny** | Usuń lub wykorzystaj nieużywane zasoby opisu | `Models.kt`, `strings.xml` | Uporządkować stałe i stringi. |
| AUD-08 | **Drobny** | Wydziel wspólne stałe mapy i kanału powiadomień | `MapScreen.kt`, `WatchAreaMap.kt`, `SafeSpotApp.kt`, `SpotMessagingService.kt` | Usunąć duplikację konfiguracji. |

### 4.1. Kryteria akceptacji dla najważniejszego zgłoszenia AUD-01

- [ ] Operacje tworzenia i aktualizacji dokumentu `watches/{installId}` wymagają uwierzytelnienia.
- [ ] Użytkownik może modyfikować wyłącznie dokument powiązany z własnym UID.
- [ ] Próba modyfikacji dokumentu innej instalacji kończy się odmową przez reguły Firestore.
- [ ] Dodano testy reguł Firestore dla dostępu właściciela, osoby nieuprawnionej i użytkownika niezalogowanego.
- [ ] Zweryfikowano działanie tworzenia, aktualizacji i wyłączania obserwacji w aplikacji.

### 4.2. Kolejność realizacji

1. **Najpierw AUD-01** – problem krytyczny dotyczący możliwości modyfikacji cudzych ustawień.
2. **Następnie AUD-02, AUD-03 i AUD-05** – rozdzielenie konfiguracji debug/production, ograniczenie ekspozycji danych lokalnych i przejrzystość przetwarzania danych.
3. **AUD-04** – po włączeniu R8 wymagane jest sprawdzenie wariantu release i kompatybilności bibliotek.
4. **AUD-06, AUD-07 i AUD-08** – porządkowanie zależności, licencji i kodu.

---

## 5. Przekazanie raportu i omówienie z autorami

W ramach zadania zespoły powinny przekazać raport autorom SafeSpot i omówić go przez około 15 minut. W udostępnionym materiale nie ma informacji potwierdzającej, że takie spotkanie już się odbyło. Poniższą sekcję należy uzupełnić po rozmowie.

| Informacja | Do uzupełnienia |
|---|---|
| Data i forma omówienia | `[wpisać datę i formę spotkania]` |
| Uczestnicy | `[wpisać członków obu zespołów]` |
| Czy autorzy potwierdzili problem AUD-01? | `[tak / nie / do dalszej analizy]` |
| Które problemy autorzy przyjęli do backlogu? | `[wpisać ID AUD-…]` |
| Które problemy odłożono i dlaczego? | `[wpisać ID i uzasadnienie]` |
| Czy problem krytyczny został naprawiony na zajęciach? | `[tak / nie; podać commit lub link do PR]` |

### Pytania do omówienia

1. W jaki sposób aplikacja uzyskuje i przechowuje `installId` oraz jak wiąże go z dokumentem `watches`?
2. Jak Firebase Anonymous Auth będzie inicjalizowane przy pierwszym uruchomieniu i co stanie się po ponownej instalacji aplikacji?
3. Czy dokument `watches` jest potrzebny po wyłączeniu obserwacji? Jak zostanie zapewnione jego bezpieczne usunięcie?
4. Jakie dane lokalizacyjne i tokeny są przesyłane do Firebase, w jakim celu i przez jaki okres są przechowywane?
5. Jak autorzy zweryfikują, że wariant release nie zawiera debugowego dostawcy App Check i działa po włączeniu R8?

---

## 6. Status poprawek

Na podstawie dostarczonego audytu można wskazać zalecane poprawki, ale nie można potwierdzić ich wdrożenia. Statusy należy zaktualizować po otrzymaniu odpowiedzi autorów SafeSpot lub po sprawdzeniu ich repozytorium.

| ID | Status na podstawie przekazanego materiału | Dowód wymagany do zamknięcia |
|---|---|---|
| AUD-01 | **Do naprawy / potwierdzenia** | Zmiana reguł Firestore, wdrożenie Anonymous Auth i testy reguł. |
| AUD-02 | **Do naprawy / potwierdzenia** | Zmiana konfiguracji Gradle i inspekcja wariantu release. |
| AUD-03 | **Do naprawy / potwierdzenia** | Zmiana manifestu i test zachowania kopii/odtwarzania danych. |
| AUD-04 | **Do naprawy / potwierdzenia** | Konfiguracja R8 i pomyślne testy release. |
| AUD-05 | **Do naprawy / potwierdzenia** | Ekran/odnośnik prywatności, usuwanie dokumentu i testy reguł. |
| AUD-06 | **Do naprawy / potwierdzenia** | Lockfile, plik licencji i atrybucja mapy. |
| AUD-07 | **Do naprawy / potwierdzenia** | Usunięcie lub wykorzystanie wskazanych zasobów. |
| AUD-08 | **Do naprawy / potwierdzenia** | Wspólne źródło stałych i kanału powiadomień oraz testy regresyjne. |

---

## 7. Wnioski końcowe

Audyt SafeSpot wskazuje na dojrzałe MVP z dobrymi praktykami w obszarze architektury, walidacji danych i ochrony sekretów. Najważniejszy problem dotyczy jednak kontroli dostępu do dokumentów `watches`. Ponieważ identyfikator instalacji jest powiązany z publicznymi identyfikatorami zgłoszeń, samo sprawdzenie formatu `installId` nie zapewnia kontroli własności dokumentu.

Priorytetem powinno być wdrożenie Firebase Anonymous Auth i powiązanie UID z identyfikatorem dokumentu w regułach Firestore. Kolejne istotne poprawki dotyczą rozdzielenia debugowej i produkcyjnej konfiguracji App Check, ograniczenia kopii zapasowych danych lokalizacyjnych oraz zapewnienia użytkownikowi informacji o przetwarzaniu danych i możliwości usunięcia wyłączonej obserwacji.

Pozostałe uwagi mają charakter porządkowy lub wzmacniający konfigurację wydania produkcyjnego. Ich realizacja poprawi powtarzalność wdrożeń, przejrzystość licencji i łatwość utrzymania kodu.

**Ocena końcowa audytu:** bardzo dobra jakość MVP, ale problem krytyczny w regułach dostępu do `watches` powinien zostać usunięty przed uznaniem aplikacji za gotową do bezpiecznego wdrożenia produkcyjnego.

---


