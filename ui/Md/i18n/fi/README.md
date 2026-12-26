# Kevyt ja turvallinen Markdown-renderointikomponentti

Renderoi Markdown-tekstin saumattomaksi canvas-asettelun solmuksi, suodattaa vaaralliset linkkiprotokollat sekä sisällyttää `Code`-koodilohkot ja kopiointipainikkeet.

## Liittämisen keskeiset kohdat

Liitä vain säiliö ja Markdown-teksti, niin pääsisältö näytetään. Koodilohkot ja kopiointinappi liitetään komponentin toimesta. Jos kutsuja on jo generoinut staattisen HTML:n, käytä `mdHydrate(root)`-funktiota koodilohkojen hallintaan, jotta pääsisältöä ei renderöidä uudelleen.

## Käyttöesimerkki

```js
const [setMd, unmount] = Md(host, '# Otsikko\n\nSisältöteksti')
```

Kooditeksti näytetään välittömästi. Koodilohkon kohdatessa `Code` ja `Copy` ladataan vasta sitten; odotusajan yläreunassa näkyy pieni `Load`-merkintä. Jos lataus epäonnistuu, teksti voidaan silti valita manuaalisesti. Luo renderöintiasetukset [markdown](https://webc.site/zh/ui/markdown)-kirjaston `mdOptions()`-funktiolla ja välitä ne neljäntenä parametrina. Päivitä sisältö kutsumalla `setMd(next_md, next_opt)` ja vapauta resurssit kutsumalla `unmount()`.

## Parametrit ja vienti

- Oletusvienti `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: liittää asiakirjasäiliön ja palauttaa `[setMd, unmount]`. `setMd(next_md, next_opt)` korvaa pääsisällön ja asetukset.
- `codeMount(host, code, lang)` mahdollistaa koodilohkojen mukauttamisen. `host` on koodilohkon paikanvarausnoodi, `code` on kooditeksti ja `lang` on fencen kielimerkki. Palautusarvon toinen määre toimii vapautusfunktiona. Jos jätetään pois, käytetään sisäänrakennettua `Code`-komponenttia ja kopiointinappia.
- `opt` hyväksyy [markdown](https://webc.site/zh/ui/markdown)-kirjaston renderöintivalinnat, kuten `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` ja `font_url`.
- Valinnainen palautuskutsu `onTitle(title)` saa synkronisesti ensimmäisen rivin ensimmäisen tason otsikon sekä ensimmäisessä renderöinnissä että aina, kun pääsisältö korvataan. Jos otsikkoa ei ole, vastaanotetaan tyhjä merkkijono. Sitä voi käyttää suoraan ponnahdusikkunan otsikon päivittämiseen.
- Jos tarvitset vain otsikon ja metatiedot, tuo `mdBrief` moduulista `@webc.site/ui/markdown.js`. Näin komponentin tyylejä ei tarvitse ladata.
- Nimetty vienti `mdSplit(md_text = '')`: poimii ensimmäisen `# `-otsikon tiivistelmäksi ja palauttaa `[brief, body, meta]`.
- Nimetty vienti `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderöi sisällön suoraan määritettyyn nodiin ja palauttaa siivousfunktion.
- Nimeä ja exportoi funktio `mdHydrate(root)`: se käärii staattisesti renderöidyt `pre.MdCode`-koodilohkot automaattisesti säiliöön ja lisää niihin `Copy`-kopiointipainikkeen sekä palauttaa purkutoiminnon
