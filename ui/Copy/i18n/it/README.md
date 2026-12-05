# Componente del pulsante di copia con un clic (con indicazione di successo e ripristino automatico)

Un controllo di copia multipiattaforma, che gira su Web e Lynx tramite lo stesso insieme di primitive funzionali.

## Esempio di utilizzo

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Descrizione dei parametri

- nodo di destinazione per il montaggio
- `textGet`：funzione che legge il testo da copiare al momento del clic `() => string`
- Funzione di pulizia `unmount()`, che distrugge gli eventi e le sottoscrizioni linguistiche
