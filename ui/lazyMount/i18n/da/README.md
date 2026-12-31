# Asynkron modulmontering og genindlæsningsloader

Vis [Load](../Load/) straks ved indlæsning, og vis en genindlæsningsknap ved fejl. Efter afinstallation ignoreres resultater, der kommer for sent.

## Nøglepunkter for integration

De obligatoriske parametre er værten og `loader(signal)`. Indlæseren returnerer et modul, hvis standardfunktion tager værten og kan returnere en afinstallationsfunktion. Den valgfrie `onReady()` udføres både ved vellykket indlæsning og efter visning af genindlæsningsknappen. `errTextGet()` leverer teksten til genindlæsning. Efter anrop af afinstallationsfunktionen monteres forsinkede moduler ikke længere.

## Brugseksempel

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Indlæsning fejlede. Klik for at prøve igen'
)
```

## Parametre og returværdier

- `host`: monteringsbeholderens node
- `loader`: modulindlæsningsfunktion, der returnerer et Promise `() => import(...)`, skal eksportere standard `(dom) => unmount`
- `onReady`: valgfri færdiggøringscallback (udløses efter succesfuld montering eller rendering af genindlæsningsknappen)
- `errTextGet`: valgfri funktion til hentning af fejltekst `() => string`
- Returnerer oprydningsfunktionen `unmount()`, som afbryder ufuldstændige indlæsninger og afinstallerer allerede monterede subvisninger

## Indlæsning af moduler og data samtidigt

`lazyView(host, load, render, failed?, onReady?, target?)` viser en ventetilstand i en dedikeret beholder. Ved hvert forsøg sendes en ny `AbortSignal` til `load`. Ved succes kaldes `render(result)`, som kan returnere en oprydningsfunktion. Hvis en brugerdefineret genindlæsningsknap ønskes, overføres `failed(button, host)`. `target` angiver det element, der markeres som travlt.

Kald `lazyDialog(card, load, render, failed?)` i renderingscallbacken for [Box](../Box/). Dialogvinduet fokuseres straks, og `aria-busy` markeres. Overgiv den returnerede oprydningsfunktion til dialogvinduet, så anropet kan afbrydes ved lukning.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Montering efter behov i eksisterende indhold

`lazyCached(host, un_li, [load, peek], render)` bruges sammen med [preload](../preload/). Når der allerede findes en cache, renderes der synkront. Ved første indlæsning vises fremskridt i en midlertidig node. Hvis indlæsningen fejler, udføres indlæsningsfunktionen igen ved at klikke på Gentag. Placer den underliggende visnings oprydningsfunktion i samme `un_li`, så den frigives samlet, når siden forlades. Hvis det ikke er nødvendigt at læse cachen synkront, kan `lazySlot(host, un_li, load, render)` bruges direkte.

## Parallel indlæsning

`lazyGroup(host, un_li, load_li, render)` kalder samtidig alle indlæsningsfunktioner og bruger en fælles indlæsningsindikator. Når alle resultater er klar, modtager `render` resultatarrayet i oprindelig rækkefølge. Hvis alle indlæsningsfunktioner returnerer synkront, renderes resultatet direkte. Hvis en enkelt indlæsning mislykkes, kan hele gruppen genforsøges. Sammen med [loadCached](../preload/) kan tidligere succesfulde resultater genbruges. Efter afinstallation ignoreres for sent ankomne resultater.

Den sidste valgfrie parameter i `lazyCached` og `lazySlot`, `progress`, er standardmæssigt `true`. For supplerende indhold, der ikke påvirker hovedoperationen, kan `false` angives for at udelade indlæsningsindikatoren; ved fejl vises der stadig en genforsøgs-knap.
