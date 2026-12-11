# WebC

Komponentên Web ên fonksiyonel ên pir sade, pirzimanî di dema dermankirinê de bêyî lêçûna dema pêkanînê, û motora perestgehên statîk HTML + dinîkî yên adaxî.

## Sêwirana bingehîn

- Ne girêdayîbûna çarçoveyê di dema pêkanînê de: Komponent tenê fonksiyonên saf derdixin `(dom, ...args) => unmount` û bi prensîbên hûrgulî yên `$` rasterast DOM-a xwezayî didin xebitandin.
- Macroya `$i18n` di dema dermankirinê de: Di qonaxa avakirinê de, nivîsên pirzimanî rasterast tên dermankirin bo şûnên hejmarî û pakêtên zimanî yên parçeyî yên ku bi awayê pêdivî tên bar kirin, bêyî lêçûna zêde ya girtinên fonksiyonan.
- Zincîra belavkirinê ya bêyî girêdayîbûn: `webc dl` û `webc pub` koda çavkaniyê ya komponen çêdikin ku bêyî sazkirina npm, rasterast bi URL-ya ESM-ê ya gerokê tên importkirin an jî bi kopîkirina herêmî tên bikaranîn.
- Pêşî li statîkê, adaxên dinîkî (SSG + Islands): Belgeyên bingehîn, rêberî, kataloga komponen û formûlên MathML di dema avakirinê de rasterast tên derxistin bo HTML-a semantîk a temam; lêgerîn, guherandina zimanê, kopîkirina kodê û sandbox-a komponen bi adaxên sivik tên xurtkirina pêşveçûnî.

> [!TIP]
> Di terminalê de `bun dev` bimeşînin da ku malpera niha li `http://127.0.0.1:3000` bi awayê rast-demî were pêşdîtin; nûvekirina germ a `.md`, `.pug` û `.nt` tê piştgirîkirin.

## Destpêka bilez

```sh
bun dev
bun site --ext .html --preview
```
