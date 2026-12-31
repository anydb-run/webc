# WebC · Framework komponentów WWW

Minimalistyczny system funkcyjnych komponentów WWW bez szkieletu oraz narzędzia do tworzenia wielojęzycznych statycznych witryn.

Każdy moduł jest przechowywany w osobnym katalogu wraz z kodem źródłowym, stylami, wielojęzycznymi wpisami i punktami podglądu. Można go zbudować jako natywny produkt ESM bez zależności npm, gotowy do pobrania i modyfikacji lub importu przez adres internetowy.

Kompilator używa [Yuku](https://www.npmjs.com/package/yuku) do rozpoznawania i przekształcania wywołań `$i18n`. W trybie deweloperskim słowa pobierane są po nazwie klucza, podczas publikacji – po indeksie, a przy zmianie języka tekst interfejsu odświeża się w miejscu.

## Szybki start

Zainstaluj globalne narzędzie wiersza poleceń (najpierw zainstaluj [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Zainicjuj witrynę, utwórz komponent, wyświetl lokalny podgląd, w razie potrzeby zaimportuj komponenty publiczne i zbuduj statyczną witrynę:

```sh
# Inicjacja nowej witryny w katalogu obszaru roboczego (jednoczesne klonowanie/aktualizowanie webc i skill oraz automatyczne tworzenie linków symbolicznych)
webc init my-site

# Tworzenie szkieletu nowego komponentu
webc new Alert

# Uruchom podgląd witryny demonstracyjnej lub pojedynczego komponentu (dostęp pod adresem http://127.0.0.1:3000)
webc dev
webc dev Copy

# Pobierz komponenty publiczne i ich zależności do ext/webc (bez modyfikacji package.json)
webc add Copy Toast

# W dwóch krokach zbuduj niezależny pakiet komponentów (dist/dl zawiera kod źródłowy do pobrania, dist/pub umożliwia import online i udostępnienie w npm)
webc dl
webc pub

# Zbuduj i wyświetl podgląd statycznej witryny
webc site --preview
```

Można również bezpośrednio zaimportować w przeglądarce lub kodzie frontendowym produkty z drugiego etapu budowania (komponenty oparte wyłącznie na stylach należy importować jedynie ze względu na efekty uboczne):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Podczas pracy w repozytorium kodu źródłowego WebC:

```sh
bun i
bun dev
bun test
```

## Nawigacja po dokumentacji

Szybki start:

- [Tworzenie i rozwijanie witryny](./start/init.md): instalacja narzędzi, inicjalizacja witryny, przeznaczenie katalogów i polecenia lokalnego rozwoju
- [Konfiguracja witryny i struktura dokumentacji](./start/site.md): routowanie w `site.nt`, grupowanie za pomocą `index.nt` i `name.md` oraz nadpisywanie szablonów
- [Ponowne wykorzystanie komponentów i zarządzanie linkami symbolicznymi](./start/add.md): ponowne wykorzystanie komponentów publicznych i przekazywanie zależności za pomocą linków symbolicznych przez `webc add`

Tworzenie komponentów:

- [Proces tworzenia komponentów](./guide/dev.md): czteropoziomowa architektura ponownego wykorzystania, tworzenie szkieletu, pisanie logiki i proces odbioru
- [Style i zasady projektowania bezszwowych interfejsów](./guide/styl.md): podstawowe systemy `Lg`/`Bg`/`Btn`, zapobieganie konfliktom nazw klas oraz specyfikacja „płynnego szkła"
- [Pisanie demonstracji i przewodnik po debugowaniu](./guide/demo.md): podgląd bez backendu, wielojęzyczność na żądanie, aktualizacja na gorąco i lista kontrolna odbioru w przeglądarce
- [Wielojęzyczność w czasie kompilacji i specyfikacja dokumentacji](./guide/i18n.md): format wpisów, makro `$i18n`, aktualizacja dynamicznych źródeł danych oraz automatyczne tłumaczenie za pomocą `webc tran`
- [Strona komponentów](../../ui/): przegląd wszystkich opublikowanych modułów i interaktywne demonstracje w czasie rzeczywistym

Budowanie i współpraca:

- [Dwuetapowa dystrybucja komponentów i import online](./ship/pack.md): `webc dl`, `webc pub`, import przez adres URL oraz kompilacja niezależnych wpisów
- [Budowanie i wdrażanie statycznych witryn](./ship/deploy.md): trzy tryby — `page`, `s3` i `app`, generowanie indeksu oraz kontrole przed zatwierdzeniem
- [Współpraca z inteligencją sztuczną i specyfikacja Skill](./ship/skill.md): automatyczne podłączanie `webc.skill`, lista specyfikacji oraz zamknięty cykl współpracy

## Struktura pakietu i katalogi

- [@webc.site/3d](../../pkg/3d/): kompresor shaderów WGSL, ładowacz Rspack i narzędzie do walidacji WebGPU; szczegóły w [dokumentacji narzędzi 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): szkielet, debugowanie, tłumaczenie, dwuetapowa dystrybucja, pobieranie komponentów i wiersz poleceń do tworzenia witryn; szczegóły w [dokumentacji wiersza poleceń](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): kompilator drzewa składniowego `$i18n`, skaner zależności i walidator pakietów językowych `.nt`
- [@webc.site/pugc](../../pkg/pugc/): izomorficzny kompilator szablonów Pug, generujący HTML po stronie serwera oraz moduły przyrostowego DOM po stronie przeglądarki
- [@webc.site/rsbuild](../../pkg/rsbuild/): wtyczka [Rsbuild](https://rsbuild.dev/) integrująca walidację Stylus, generator inicjalizujący oraz konwersję kompilacji `$i18n`
- [@webc.site/site](../../pkg/site/): silnik statycznych witryn i wielojęzycznych podpakietów oparty na Pug i Markdown; szczegóły w [interfejsie budowania witryn](../../pkg/site/i18n/zh/README.md)

Przeznaczenie katalogów:

- `ui/<nazwa_modułu>/`: wszystkie moduły pierwszego poziomu, które można niezależnie zaimportować i pobrać; dzielą się na narzędzia czysto JS (nazwy w notacji małego humpu), podstawowe style (nazwy w notacji dużego humpu, służące wyłącznie jako punkty wejścia z efektami ubocznymi) oraz komponenty interaktywne, układowe i 3D (nazwy w notacji dużego humpu, zawierające `demo/` i `i18n/<język>/`). Pełną listę można znaleźć na [stronie komponentów](../../ui/).
- `site/`: warstwa składająca witrynę demonstracyjną, która na podstawie [site.nt](../../site/site.nt) i szablonów Pug tworzy szkielet całej witryny oraz wyspy interaktywne.

## Specyfikacja Skill przeznaczona dla inteligencji sztucznej

Wspólne repozytorium standardów `webc.skill` zawiera dopracowane reguły przeznaczone dla agentów programistycznych. Uruchomienie `webc init my-site` lub wykonanie `bun i` w podległej witrynie (co wyzwala `webc hook install`) powoduje jednoczesne sklonowanie lub aktualizację nadrzędnych katalogów `../webc` i `../skill` oraz automatyczne utworzenie względnych linków symbolicznych. Pełną listę standardów i proces współpracy opisano w dokumencie [Współpraca w dziedzinie sztucznej inteligencji i standardy Skill](./ship/skill.md). Przed rozpoczęciem prac deweloperskich należy uruchomić w głównym katalogu WebC skrypt [`./misc/compList.js`](../../misc/compList.js), aby sprawdzić dostępne komponenty.

## Testy i weryfikacja

Uruchomienie `bun test` i `bun run check` w głównym katalogu repozytorium obejmuje przekształcanie `$i18n` w czasie kompilacji, izolację granic zależności, działanie komponentów bez interfejsu użytkownika, parsery Markdown/MathML, dwuetapową dystrybucję oraz budowanie statycznych witryn. Użycie związane z tłumaczeniem i wdrażaniem opisano w [Wielojęzyczności w czasie kompilacji i specyfikacji dokumentacji](./guide/i18n.md), [Budowaniu i wdrażaniu statycznych witryn](./ship/deploy.md) oraz [dokumentacji wiersza poleceń](../../pkg/cli/i18n/zh/README.md).
