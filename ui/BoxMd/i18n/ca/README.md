# Llegir Markdown en una finestra emergent

Executeu `webc add BoxMd` per mostrar acords d'usuari, documents d'ajuda i pàgines d'instruccions. En cridar-lo, passeu l'adreça del fitxer Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` reutilitza [Box](https://webc.site/zh/ui/Box) i [Md](https://webc.site/zh/ui/Md). Per defecte, es munta al node arrel de la pàgina; en tancar-se, es restaura el focus anterior, i `await BoxMd(url)` retorna `false`. La finestra emergent només serveix per llegir; en tancar-la no es registra cap acceptació.

- El component fa una sol·licitud `GET` a l'adreça del document; si el servidor respon correctament, retorna directament el text Markdown. El component llegeix el cos mitjançant `Response.text()`; en cas d'error de xarxa o resposta que no sigui 2xx, mostra un botó de reintent.
- `$LANG` a l'adreça es substitueix per l'idioma actual, per exemple `/legal/zh/terms.md`. En canviar d'idioma dins de la finestra emergent, es torna a carregar el contingut i es cancel·la la sol·licitud anterior.
- El títol de primer nivell de la primera línia del document es mostra damunt del cos del text. Els enllaços relatius i les imatges prenen com a referència el directori del document.
- La finestra emergent ocupa com a màxim el 76% de l'altura de la finestra; la zona de desplaçament del text n'ocupa com a màxim el 68%. Els documents curts s'ajusten al contingut, i els llargs es desplacen mitjançant la barra de desplaçament virtual de [Scroll](https://webc.site/zh/ui/Scroll), compatible amb arrossegar, roda i tocat.
- En obrir la finestra emergent, es mostra immediatament [Load](https://webc.site/zh/ui/Load) mentre es sol·licita el document i es carreguen, renderitzen i desplacen els components segons calgui. Si la càrrega falla, es pot reintentar. En prémer `Esc` només es tanca la finestra emergent més externa. Per tancar-la manualment, utilitzeu l'exportació anomenada `mdDialog(url, dom?)`, que retorna `[result, close]`. Crideu `close()` per tancar la finestra emergent i `await result` per esperar que finalitzi.
