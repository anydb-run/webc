# Komponenta e kërkimit në panelin e komandave globale

Butoni i kërkimit rrumbullakët me efekt xhami të turbullt, i shoqëruar me një panel filtrimi pop-up, mbështet shkurtesat `/` dhe `Cmd+K`, përditësimin automatik pa rifreskim të burimit të të dhënave të kërkimit gjatë ndërrimit të gjuhës, përzgjedhjen me shigjetat lart-poshtë dhe përshtatjen e layout-it me tastierën virtuale në pajisjet mobile.

## Pika kryesore për integrimin

Hapni panelin për të filluar shkrimin. Komponenti ngarkon njëkohësisht modulin e listës së kërkimit dhe të dhënat; gjatë pritjes shfaqet `Load`, ndërsa në rast dështimi mund të provohet sërish. Kur zgjidhet një rezultat, `onPick(item)` merr hyrjen e plotë dhe aplikacioni vendos se si të navigojë. Nëse dëshironi ta hapni panelin vetëm një herë, thirrni `searchOpen` dhe ruani funksionin e mbylljes që kthen.

## Shembull përdorimi

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Nëse të dhënat vijnë nga fjalori i komponentit, mund t'i inicializoni drejtpërdrejt brenda funksionit të kthimit të fjalorit. Kur ndryshon gjuha, thirrni sërish `init`; paneli i hapur do të përditësojë rezultatet me listën e re, duke ruajtur termin e kërkimit.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Kur mbyllni faqen, thirrni fillimisht `un_i18n()` për të hequr abonimin e jashtëm dhe më pas `unmount()` për të mbyllur panelin dhe çaktivizuar shkurtesat.

## Parametrat dhe eksportet

- Thirrni `Search(dom, pop_dom, onPick?)` për të montuar butonin e kërkimit dhe shkurtesat; kthen `[init, unmount]`. Përdorni `init(sourceGet)` për të vendosur ose zëvendësuar funksionin e ngarkimit.
- Eksport me emërtim `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: hap drejtpërdrejt panelin e kërkimit dhe kthen funksionin e mbylljes
- `sourceGet(lang, signal)` merr kodin e gjuhës dhe një sinjal opsional anulimi, duke kthyer një vektor hyrjesh ose një Promise që rezulton në atë vektor. Çdo hyrje është `[name, brief, href?]`, përkatësisht emri, përshkrimi i shkurtër dhe një lidhje opsionale. Nëse nuk ka rezultate, kthen `[]`. Kur ndryshon gjuha, burimi i të dhënave apo paneli mbyllet, sinjali i vjetër anulohet dhe rezultatet e vonuara nuk e zëvendësojnë listën e re.
- `onPick(item)` merr hyrjen e plotë të zgjedhur dhe nuk kërkon vlerë kthimi. Komponenti e mbyll panelin menjëherë pas thirrjes.
