# Kevyt ja turvallinen Markdown-renderointikomponentti

Renderoi Markdown-tekstin saumattomaksi canvas-asettelun solmuksi, suodattaa vaaralliset linkkiprotokollat sekä sisällyttää `Code`-koodilohkot ja kopiointipainikkeet.

## Liittämisen keskeiset kohdat

Liitä vain säiliö ja Markdown-teksti, niin pääsisältö näytetään. Koodilohkot ja kopiointinappi liitetään komponentin toimesta. Jos kutsuja on jo generoinut staattisen HTML:n, käytä `mdHydrate(root)`-funktiota koodilohkojen hallintaan, jotta pääsisältöä ei renderöidä uudelleen.

## Käyttöesimerkki

```js
const [setMd, unmount] = Md(host, '# Otsikko\n\nSisältöteksti')
```

Kooditeksti näytetään välittömästi. Koodilohkon kohdatessa `Code` ja `Copy` ladataan vasta sitten; odotusajan yläreunassa näkyy pieni `Load`-merkintä. Jos lataus epäonnistuu, teksti voidaan silti valita manuaalisesti. Luo renderöintiasetukset [markdown](https://webc.site/zh/ui/markdown)-kirjaston `mdOptions()`-funktiolla ja välitä ne neljäntenä parametrina. Päivitä sisältö kutsumalla `setMd(next_md, next_opt)` ja vapauta resurssit kutsumalla `unmount()`.

## Useita prosessikaavioita samassa asiakirjassa

Jokainen kaavio kirjoitetaan omaan `mermaid`-koodilohkoon. Ensimmäinen kaavio käynnistää renderöijän lataamisen, ja muut kaaviot käyttävät samaa latausta. Latauksen aikana jokaisen kaavion kohdalla näytetään [Load](../Load/). Artikkelit, joissa ei ole prosessikaavioita, eivät lataa renderöijää.

Esimerkiksi seuraavissa kahdessa kaaviossa voidaan käyttää samoja solmujen tunnisteita ilman, että ne vaikuttavat toisiinsa.

```mermaid
flowchart LR
  A[Muokkaa artikkelia] ==>|Tallenna| B[Luo sivu]
```

```mermaid
graph LR
  A[Avaa sivu] ==>|Ladataan tarpeen mukaan| B[Näytä prosessikaavio]
```

Jos moduulin lataaminen epäonnistuu, kaaviotyyppiä ei tueta tai kaaviossa ei ole solmuja, vastaava lähdekoodi säilytetään. Kun sisältöä päivitetään tai komponentti poistetaan, vanha lataustehtävä ei kirjoita uutta sisältöä.

## Parametrit ja vienti

- Oletusvienti `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: liittää asiakirjasäiliön ja palauttaa `[setMd, unmount]`. `setMd(next_md, next_opt)` korvaa pääsisällön ja asetukset.
- `codeMount(host, code, lang)` avulla koodilohkoja voidaan mukauttaa. `host` on koodilohkon paikkamerkkisolmu, `code` on kooditeksti ja `lang` on koodilohkon kielitunnus. Palautusarvon toinen osa toimii poistotoimintona. Kun tämä takaisinkutsu välitetään, se ottaa hallintaan kaikki koodilohkot, myös prosessikaaviot.
- `opt` hyväksyy [markdown](https://webc.site/zh/ui/markdown)-kirjaston renderöintivalinnat, kuten `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` ja `font_url`.
- Valinnainen palautuskutsu `onTitle(title)` saa synkronisesti ensimmäisen rivin ensimmäisen tason otsikon sekä ensimmäisessä renderöinnissä että aina, kun pääsisältö korvataan. Jos otsikkoa ei ole, vastaanotetaan tyhjä merkkijono. Sitä voi käyttää suoraan ponnahdusikkunan otsikon päivittämiseen.
- Jos tarvitset vain otsikon ja metatiedot, tuo `mdBrief` moduulista `@webc.site/ui/markdown.js`. Näin komponentin tyylejä ei tarvitse ladata.
- Nimetty vienti `mdSplit(md_text = '')`: poimii ensimmäisen `# `-otsikon tiivistelmäksi ja palauttaa `[brief, body, meta]`.
- Nimetty vienti `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderöi sisällön suoraan määritettyyn nodiin ja palauttaa siivousfunktion.
- Nimetty vienti `mdHydrate(root)`: lataa renderöijän ja kopiontinpainikkeet staattisten sivujen prosessikaavioille ja tavallisille koodilohkoille. Palautettava poistotoiminto palauttaa alkuperäiset solmut.
