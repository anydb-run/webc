# Transparante, zwevende navigatiebalk die bovenaan blijft plakken

Transparante, randloze navigatiebalk met slots aan beide zijden; trekt automatisch in bij naar beneden scrollen in de scrollcontainer en komt weer tevoorschijn bij naar boven scrollen.

## Gebruiksvoorbeeld

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan wordt gekoppeld
- `scroll_view`: optionele scrollcontainer om te monitoren; wanneer doorgegeven, worden intrekken bij omlaag scrollen en tonen bij omhoog scrollen ingeschakeld
- Retourneert `[left, right, unmount]`: containers voor de linker- en rechterslot en een opruimfunctie bij ontkoppelen
