# Animazione di caricamento in puro CSS

Componente leggero per animazioni di caricamento ad anello, realizzato interamente tramite stili e basato sui token di progettazione `Lg`; adotta di default una scala di grigi neutra e sobria (sovrascrivibile tramite `--c-load`), si adatta automaticamente alle impostazioni di riduzione del movimento e non esporta nulla a runtime JS.

## Esempio di utilizzo

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descrizione delle classi di stile

- `.Load`: indicatore di caricamento ad anello predefinito `24x24px`
- `.Load.Sm`: indicatore compatto `16x16px` per uso in linea o con dimensioni da pulsante
- `.Load.Big`: indicatore di caricamento ben visibile `36x36px`
- `.LoadBox`: contenitore segnaposto centrato (altezza minima predefinita `120px`), usato comunemente come segnaposto prima del montaggio di contenuti asincroni
