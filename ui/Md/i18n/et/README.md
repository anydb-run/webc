# Kergekaaluline turvaline Markdowni renderduskomponent

Renderdab Markdowni teksti sujuva lõuendi küljendussõlmeks, filtreerib ohtlikud lingiprotokollid ning lisab `Code` koodiplokid ja kopeerimisnupud.

## Ühenduse põhipunktid

Sisestage konteiner ja Markdowni tekst, et kuvada põhiteksti; koodiblokid ja kopeerimisnupp kinnitatakse komponenti poolt. Kui kutsuja on juba genereerinud staatilise HTML-i, kasutage `mdHydrate(root)` koodiblokkide üle võtmiseks, et vältida põhiteksti korduvat renderdamist.

## Kasutusnäide

```js
const [setMd, unmount] = Md(host, '# Pealkiri\n\nPõhitekst')
```

Kooditekst kuvatakse kohe. Kui koodiblokkini jõutakse, laaditakse `Code` ja `Copy`; ootamise ajal kuvatakse paremas ülanurgas väikese suurusega `Load`. Laadimise ebaõnnestumise korral saab teksti endiselt käsitsi valida. Looge renderdusvalikud [markdown](https://webc.site/zh/ui/markdown) funktsiooni `mdOptions()` abil ja edastage need neljanda parameetrina. Kutsuge `setMd(next_md, next_opt)`, et sisu uuendada; desinstallimisel kutsuge `unmount()`.

## Mitu vooluskeemi ühes dokumendis

Iga vooluskeem on kirjutatud eraldi `mermaid` koodiplokki. Esimene vooluskeem käivitab renderduri allalaadimise, ülejäänud kasutavad sama laadimist. Ooteajal kuvatakse iga vooluskeemi kohas [Load](../Load/). Artiklid, milles vooluskeeme ei ole, ei lae renderdurit alla.

Näiteks võivad allpool olevad kaks vooluskeemi kasutada samu sõlmenumbreid, ilma et need üksteist mõjutaksid.

```mermaid
flowchart LR
  A[Redigeeri artiklit] ==>|Salvesta| B[Looge leht]
```

```mermaid
graph LR
  A[Ava leht] ==>|Laadi vajadusel| B[Kuva vooluskeem]
```

Kui mooduli laadimine ebaõnnestub, diagrammi tüüp ei ole toetatud või diagrammis ei ole sõlmi, jäänakse vastava koodi juures. Pärast põhiteksti uuendamist või komponenti eemaldamist ei muuda vanad laadimisülesanded uut sisu.

## Parameetrid ja ekspordid

- Vaikeeksport `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` kinnitab dokumendi konteineri ja tagastab `[setMd, unmount]`. `setMd(next_md, next_opt)` asendab põhiteksti ja valikud.
- `codeMount(host, code, lang)` võimaldab koodiplokke kohandada. `host` on koodiploki asemik, `code` on kooditekst ja `lang` on koodiploki keeletunnus. Tagastatud väärtuse teine element toimib eemaldamisfunktsioonina. Selle tagasisidefunktsiooni edastamine võtab üle kõik koodiplokid, sealhulgas vooluskeemid.
- `opt` aktsepteerib [markdown](https://webc.site/zh/ui/markdown) renderdusvalikuid, sealhulgas `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` ja `font_url`.
- Valikuline tagasiside `onTitle(title)` saab esimesel renderdamisel ja iga kord, kui põhiteksti asendatakse, sünkroonselt esimese taseme pealkirja. Pealkirja puudumisel saadetakse tühi sõne. Seda saab otse kasutada hüpikakna pealkirja uuendamiseks.
- Kui on vaja ainult pealkirja ja metaandmeid lugeda, impordige `@webc.site/ui/markdown.js` failist `mdBrief`, et vältida komponendi stiilide laadimist.
- Nimetatud eksport `mdSplit(md_text = '')`: eraldab esimese `# ` pealkirja kokkuvõttena ja tagastab `[brief, body, meta]`.
- Nimetatud eksport `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderdab sisu otse määratud sõlmele ja tagastab puhastusfunktsiooni.
- Nimetud väljund `mdHydrate(root)`: laadib staatiliste lehtede vooluskeemidele ja tavalistele koodiplokkidele vastavalt renderduri ning kopeerimisnupu. Tagastatud eemaldamisfunktsioon taastab algupärased sõlmed.
