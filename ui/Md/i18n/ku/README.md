# Pêkhateya sivik û ewle ya renderkirina Markdownê

Navnîşana Markdownê wekî girêkên rêzkirina canvasê yên bêqutî render dike, protokolên girêdanên xeternak parzûn dike û blokkên kodê yên `Code` bi bişkojka kopiyê re di hundir de vedixe.

## Mînaka bikaranînê

```js
const [setMd, unmount] = Md(host, '# Sernav\n\nNaveroka sereke')
```

## Parametre û derxistin

- Derketina bingehîn `Md(dom, md_text)` e: konteynereke belgeyê girêdide û `[setMd, unmount]` vedigere
- Derketina bi nav `mdSplit(md_text)` e: rêza yekem a `# ` wekî danasînê derdixe û `[brief, body]` vedigere
- Derketina bi nav `mdRender(host, md_text)` e: naverokê rasterast li girêka diyarkirî render dike û fonksiyona paqijkirinê vedigere
- `mdHydrate(root)` bi navî bikare: ji bo bloka kodê ya `pre.MdCode` ya ku bi awayê statîk tê renderkirin, bi awayekî xweber konteynerekî dorpêç bike û bişkojka kopiyê ya `Copy` pê ve girê bide, paşê fonksiyona rakirinê vegerîne
