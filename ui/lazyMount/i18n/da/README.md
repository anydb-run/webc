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
