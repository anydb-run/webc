# Viegls un drošs Markdown renderēšanas komponents

Renderē Markdown tekstu par bezšuvju ainas izkārtošanas elementiem, filtrē bīstamos saites protokolus un iekļauj `Code` koda blokus ar kopēšanas pogu.

## Pievienošanas pamatpunkti

Ievadot konteineri un Markdown tekstu, tiek parādīts galvenais saturs; kodu bloki un kopēšanas poga tiek pievienoti ar komponenti. Ja izsaukējs jau ir ģenerējis statisku HTML, izmantojiet `mdHydrate(root)`, lai pārņemtu kodu blokus un izvairītos no galvenā satura atkārtotas atveidošanas.

## Lietošanas piemērs

```js
const [setMd, unmount] = Md(host, '# Virsraksts\n\nPamatteksta saturs')
```

Koda teksts tiek parādīts nekavējoties. Kad tiek sastapts kodu bloks, tiek ielādēti `Code` un `Copy`; gaidīšanas laikā augšējā labajā stūrī tiek parādīta maza izmēra poga `Load`. Pat ielādes neveiksmes gadījumā tekstu joprojām var atlasīt manuāli. Izveidojiet atveidošanas opcijas, izmantojot [markdown](https://webc.site/zh/ui/markdown) funkciju `mdOptions()`, un nodojiet tās ceturtajā parametrā. Lai atjauninātu saturu, izsauciet `setMd(next_md, next_opt)`; atinstalēšanas laikā izsauciet `unmount()`.

## Parametri un eksportētie elementi

- Pēc noklusējuma tiek eksportēta funkcija `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: tā pievieno dokumenta konteineri un atgriež `[setMd, unmount]`. `setMd(next_md, next_opt)` aizstāj galveno saturu un opcijas.
- `codeMount(host, code, lang)` ļauj pielāgot kodu blokus. `host` ir kodu bloka aizstājējmezgls, `code` — koda teksts, bet `lang` — kodu bloka valodas identifikators. Atgrieztās vērtības otrais elements tiek izmantots kā atinstalēšanas funkcija. Ja tas tiek izlaists, tiek izmantoti iekšējie `Code` un kopēšanas poga.
- `opt` pieņem [markdown](https://webc.site/zh/ui/markdown) atveidošanas opcijas, tostarp `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` un `font_url`.
- Opcionālais atgriezeniskais izsaukums `onTitle(title)` saņem pirmās rindas pirmās pakāpes virsrakstu gan pirmās atveidošanas laikā, gan ikreiz, kad tiek aizstāts galvenais saturs. Ja virsraksta nav, tiek saņemta tukša virkne. To var tieši izmantot uznirstošā loga virsraksta atjaunināšanai.
- Ja nepieciešams tikai izlasīt virsrakstu un metadatus, importējiet `mdBrief` no `@webc.site/ui/markdown.js` — tas ļauj izvairīties no komponenta stilu ielādes.
- Nosauktais eksports `mdSplit(md_text = '')` izdala pirmo `# ` virsrakstu kā īsu aprakstu un atgriež `[brief, body, meta]`.
- Nosauktais eksports `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` tieši atveido saturu norādītajā mezglā un atgriež tīrīšanas funkciju.
- Eksportēt ar nosaukumu `mdHydrate(root)`: automātiski ieskārt statiskās renderēšanas `pre.MdCode` kodblokus ar konteineriem un pievienot pogu `Copy` kopēšanai, atgriežot atinstalēšanas funkciju
