# Globale kommandopaneel-soekkomponent

'n Ronde gematigde glas-soekknoppie saam met 'n opspringende filterpaneel, wat die `/`- en `Cmd+K`-kortpaaie ondersteun, outomatiese opdatering van die soekdatabron sonder 'n bladsyverversing by taalwissel, sleutelbord-ops/af-kies, en aanpasbare uitleg vir die sagtewaretoetsbord op mobiele toestelle.

## Toegangspunte

Maak die paneel oop om in te voer. Die komponent laai die soeklysmoduul en die data gelyktydig; terwyl dit wag word `Load` getoon, en na 'n mislukking kan jy dit weer probeer. Wanneer 'n resultaat gekies word, ontvang `onPick(item)` die volledige item, en die toepassing bepaal hoe om te navigeer. As jy net een keer die paneel oop wil maak, roep `searchOpen` aan en stoor die sluitingsfunksie wat dit teruggee.

## Gebruiksvoorbeeld

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

As die data uit die komponent se woordeboek kom, kan jy dit direk binne die woordeboek-terugroep initialiseer. Wanneer die taal verander, roep `init` weer aan; 'n oop paneel vernuwe sy resultate met die nuwe lys en behou die soekterm.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Wanneer die bladsy gesluit word, roep eers `un_i18n()` aan om eksterne intekeninge te kanselleer, en daarna `unmount()` aan om die paneel te sluit en die sneltoetse vry te stel.

## Parameters en uitvoer

- Roep `Search(dom, pop_dom, onPick?)` aan om die soekknoppie en sneltoetse te koppel; dit gee `[init, unmount]` terug. Gebruik `init(sourceGet)` om die laaifunksie in te stel of te vervang.
- Genaamde export `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: oop die soekpaneel direk en gee die sluitingsfunksie terug
- `sourceGet(lang, signal)` ontvang 'n taalkode en 'n opsionele kansellasiesignaal en gee 'n lys van items of 'n Promise wat na daardie lys opgelos word, terug. Elke item is `[name, brief, href?]`, onderskeidelik die naam, die kortbeskrywing en 'n opsionele skakel. As daar geen resultate is nie, word `[]` teruggegee. Wanneer die taal verander, die databron vervang word of die paneel gesluit word, word die ou sein afgebreek; late resultate oorskry nie die nuwe lys nie.
- `onPick(item)` ontvang die volledige gekose item en hoef geen waarde terug te gee nie. Die komponent sluit die paneel onmiddellik nadat dit aangeroep word.
