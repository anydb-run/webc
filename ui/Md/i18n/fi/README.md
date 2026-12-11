# Kevyt ja turvallinen Markdown-renderointikomponentti

Renderoi Markdown-tekstin saumattomaksi canvas-asettelun solmuksi, suodattaa vaaralliset linkkiprotokollat sekä sisällyttää `Code`-koodilohkot ja kopiointipainikkeet.

## Käyttöesimerkki

```js
const [setMd, unmount] = Md(host, '# Otsikko\n\nSisältöteksti')
```

## Parametrit ja vienti

- Oletusvienti `Md(dom, md_text)`: liittää dokumentin säiliöön ja palauttaa `[setMd, unmount]`
- Nimetty vienti `mdSplit(md_text)`: poimii ensimmäisen rivin `# `-otsikon esittelytekstiksi ja palauttaa `[brief, body]`
- Nimetty vienti `mdRender(host, md_text)`: renderöi sisällön suoraan määritettyyn solmuun ja palauttaa siivousfunktion
- Nimeä ja exportoi funktio `mdHydrate(root)`: se käärii staattisesti renderöidyt `pre.MdCode`-koodilohkot automaattisesti säiliöön ja lisää niihin `Copy`-kopiointipainikkeen sekä palauttaa purkutoiminnon
