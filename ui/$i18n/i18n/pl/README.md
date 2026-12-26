# Ładowanie słownika na żądanie; podczas zmiany języka komponenty są aktualizowane w miejscu

Komponenty subskrybują teksty za pomocą `$i18n`. Wiele komponentów współdzieli bieżący język, a karty pochodzące z tego samego źródła synchronizują się przez `BroadcastChannel`. Jeśli potrzebny jest przycisk wyboru języka, należy używać go w połączeniu z [I18n](../../../I18n/i18n/zh/README.md).

## Zmiana języka

Strony WebC i samodzielne podglądy inicjalizują się automatycznie. Przy samodzielnym składaniu aplikacji należy ustawić listę języków i język źródłowy przed zamontowaniem komponentów. Gdy trzeci parametr zostanie pominięty, `init` automatycznie wykryje język początkowy.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Przy zamykaniu aplikacji najpierw należy wywołać `un()`, aby anulować własną subskrypcję, a następnie `unLang()`, aby zamknąć kanał między kartami, wyczyścić pamięć podręczną i zatrzymać powiązania ze słownikiem. Po ponownej inicjalizacji stara funkcja czyszcząca nie zamknie nowej instancji.
- `init(lang_li, source, initial?)`: ustawia listę dostępnych języków i język źródłowy; gdy `initial` zostanie pominięty, język jest wykrywany automatycznie. Zwraca funkcję czyszczącą. Wywołanie bez parametrów zatrzymuje nasłuchiwanie, zamyka kanał i czyści pamięć podręczną.
- `LANG` i `LANG_LI` oznaczają odpowiednio bieżący język i listę dostępnych języków.
- `langDetect(lang_li, source, candidate?)` kolejno dopasowuje wskazany język, pamięć lokalną i preferencje przeglądarki, a na końcu przechodzi do języka źródłowego lub pierwszego elementu listy.
- `onLang(fn)` wywołuje funkcję od razu jednokrotnie, jeśli język jest już dostępny. Podczas odinstalowywania należy wywołać zwróconą funkcję `un()`.
- `setLang(code)` aktualizuje bieżący język i powiadamia subskrybentów. Ponowne ustawienie tego samego języka nie powoduje odświeżenia.

## Teksty w komponentach

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` wymaga przetworzenia przez kompilator WebC. Parametry callbacka odpowiadają kluczom w `_.nt` w języku źródłowym komponentu. Podczas odinstalowywania należy wywołać `un()`. W czasie wykonania ignorowane są stare żądania zwrócone przed zmianą języka lub po odinstalowaniu. Gdy bieżące żądanie zakończy się niepowodzeniem, zachowywany jest już wyświetlony tekst, błąd jest wypisywany w konsoli, a nieudana pamięć podręczna jest czyszczona. Przy następnym ładowaniu tego języka można ponowić żądanie. Komponenty zainstalowane bezpośrednio lub zaimportowane z CDN są już skompilowane.

## Sposoby ładowania

- Dla całej strony używa się `setPacks(prefix, hash_li)`, gdzie kolejność `hash_li` odpowiada liście języków. `setProdLoad(load)` rejestruje niestandardowy loader; `load(code)` zwraca Promise, który rozwiązuje się do dwuwymiarowej tablicy uporządkowanej według numerów komponentów, a wpisy każdego komponentu są uporządkowane według kolejności kompilacji. Ponowna rejestracja czyści pamięć podręczną pakietów językowych całej strony.
- `langWait(code)` wstępnie ładuje pakiety językowe całej strony. Odczytuje pamięć podręczną zgodnie z wynikiem dopasowania języka i zgłasza błąd, gdy ładowanie się nie powiedzie. W trybie deweloperskim należy zaimportować `devWait(comp_key, code)` z `$i18n/dev.js`, aby wstępnie załadować słownik pojedynczego komponentu.
- `i18nReg(comp_id, apply)` subskrybuje słownik całej strony, `i18nComp(meta_url, source, lang_li, base_rel, apply)` subskrybuje słownik niezależnego komponentu, a `i18nDemo(source, lang_li, prefix, hash_li, apply)` subskrybuje słownik demonstracji online. Wszystkie trzy zwracają funkcję czyszczącą, a `apply` przyjmuje tablicę lub obiekt wpisów odpowiadających komponentowi.
- `@webc.site/ui/$i18n/dev.js` eksportuje również `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` oraz `devWatch(path, refresh = i18nDevDrop)`. `devWatch` zwraca funkcję zatrzymującą, która automatycznie zamyka strumień zdarzeń, gdy strona jest ukryta. Kod źródłowy komponentów jednolicie używa `$i18n`; kompilator deweloperski automatycznie wybiera punkt wejścia deweloperski, natomiast wersje pobrane i wersje z CDN nie zawierają logiki aktualizacji na bieżąco.
