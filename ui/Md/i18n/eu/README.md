# Markdown errendatze osagarri arin eta segurua

Markdown testua mihisean josturarik gabe antolatutako nodo bihurtzen du, esteka-protokolo arriskutsuak iragaziz eta `Code` kode-blokeak eta kopiatzeko botoia txertatuz.

## Integrazio-gakoak

Kontainerra eta Markdown testua igorri besterik ez da behar testu nagusia erakusteko; kode-blokeak eta kopiatu botoia osagaiak muntatzen ditu. Deitzaileak HTML estatikoa sortu badu, erabili `mdHydrate(root)` kode-blokeak bereganatzeko, eta saihestu testu nagusia berriro errendatzea.

## Erabilera-adibidea

```js
const [setMd, unmount] = Md(host, '# Izenburua\n\nTestu nagusia')
```

Kode-testua berehala erakusten da. Kode-bloke bat aurkitzean kargatzen dira `Code` eta `Copy`; itxaronaldian, goiko eskuinean `Load` txiki bat agertzen da. Kargatzeak huts eginez gero ere, testua eskuz hauta daiteke. [markdown](https://webc.site/zh/ui/markdown) liburutegiko `mdOptions()` bidez sortu errendatze-aukerak eta laugarren parametro gisa igorri. Eguneratzeko, deitu `setMd(next_md, next_opt)`; desmuntatzeko, deitu `unmount()`.

## Dokumentu berean agertzen den hainbat fluxograma

Fluxograma bakoitza `mermaid` kode-bloke berean idazten da. Lehenengo irudiak errendatzailea deskargatzeko abarazten du; gainerako irudiek karga bera partekatzen dute. Itxaronaldian, irudi bakoitzaren kokalekuan [Load](../Load/) agertzen da. Fluxogramarik gabeko artikuluek ez dute errendatzailearik deskargatzen.

Adibidez, honako bi irudiek nodo-zenbaki berak erabil ditzakete, elkarri eraginik gabe.

```mermaid
flowchart LR
  A[Editatu artikulua] ==>|Gorde| B[Sortu orria]
```

```mermaid
graph LR
  A[Ireki orria] ==>|Behar bezala kargatu| B[Erakutsi fluxograma]
```

Modulua kargatzean huts egiten bada, diagrama mota ez badago onartuta edo irudian nodoik ez badago, dagokion kode-iturria mantentzen da. Testua eguneratu edo osagaia desinstalatu ondoren, karga-zeregin zaharrek ez dute eduki berria berridatzen.

## Parametroak eta esportazioak

- Esportazio lehenetsiak `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` funtzioa eskaintzen du: dokumentuaren kontainerra muntatzen du eta `[setMd, unmount]` itzultzen du. `setMd(next_md, next_opt)` funtzioak testu nagusia eta aukerak ordezten ditu.
- `codeMount(host, code, lang)` funtzioarekin kode-blokeak pertsonaliza daitezke. `host` kode-blokearen ordezko nodoa da, `code` kode-testua, eta `lang` hesi-lengua identifikatzailea. Itzulpenaren bigarren atala desinstalazio-funtzio gisa erabiltzen da. Kalka hau pasatzean, kode-bloke guztiak bere gain hartzen dira, fluxogramak barne.
- `opt` parametroak [markdown](https://webc.site/zh/ui/markdown) liburutegiko errendatze-aukerak onartzen ditu, besteak beste `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` eta `font_url`.
- `onTitle(title)` aukerako itzulerak lehen errendatzean eta testu nagusia ordezten den bakoitzean jasotzen du lehen lerroko lehen mailako izenburua. Izenbururik ez dagoenean, kadena hutsa jasotzen da. Zuzenean erabil daiteke poptxoko izenburua eguneratzeko.
- Izenburua eta metadatuak irakurri besterik ez badira behar, inportatu `mdBrief` `@webc.site/ui/markdown.js` fitxategitik; horrela, osagaiaren estiloak kargatu gabe geratzen dira.
- `mdSplit(md_text = '')` esportazio izendatuak lehen `# ` izenburua laburpen gisa ateratzen du, eta `[brief, body, meta]` itzultzen du.
- `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` esportazio izendatuak edukia zuzenean errendatzen du adierazitako nodora, eta garbitze-funtzio bat itzultzen du.
- Esportazio izendatua `mdHydrate(root)`: orri estatikoetako fluxogrametarako eta kode-bloke arruntetarako errendatzailea eta kopiatu botoia kargatzen ditu. Itzulitako desinstalazio-funtzioak jatorrizko nodoak lehengoratzen ditu.
