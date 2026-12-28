# Kergekaaluline turvaline Markdowni renderduskomponent

Renderdab Markdowni teksti sujuva lõuendi küljendussõlmeks, filtreerib ohtlikud lingiprotokollid ning lisab `Code` koodiplokid ja kopeerimisnupud.

## Ühenduse põhipunktid

Sisestage konteiner ja Markdowni tekst, et kuvada põhiteksti; koodiblokid ja kopeerimisnupp kinnitatakse komponenti poolt. Kui kutsuja on juba genereerinud staatilise HTML-i, kasutage `mdHydrate(root)` koodiblokkide üle võtmiseks, et vältida põhiteksti korduvat renderdamist.

## Kasutusnäide

```js
const [setMd, unmount] = Md(host, '# Pealkiri\n\nPõhitekst')
```

Kooditekst kuvatakse kohe. Kui koodiblokkini jõutakse, laaditakse `Code` ja `Copy`; ootamise ajal kuvatakse paremas ülanurgas väikese suurusega `Load`. Laadimise ebaõnnestumise korral saab teksti endiselt käsitsi valida. Looge renderdusvalikud [markdown](https://webc.site/zh/ui/markdown) funktsiooni `mdOptions()` abil ja edastage need neljanda parameetrina. Kutsuge `setMd(next_md, next_opt)`, et sisu uuendada; desinstallimisel kutsuge `unmount()`.

## Parameetrid ja ekspordid

- Vaikeeksport `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` kinnitab dokumendi konteineri ja tagastab `[setMd, unmount]`. `setMd(next_md, next_opt)` asendab põhiteksti ja valikud.
- `codeMount(host, code, lang)` võimaldab koodiblokke kohandada. `host` on koodibloki asendussõlm, `code` on kooditekst ja `lang` on koodiploki keeletunnus. Tagastatud väärtuse teine element toimib desinstallifunktsioonina. Kui parameeter jäetakse välja, kasutatakse sisseehitatud `Code`-i ja kopeerimisnuppu.
- `opt` aktsepteerib [markdown](https://webc.site/zh/ui/markdown) renderdusvalikuid, sealhulgas `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` ja `font_url`.
- Valikuline tagasiside `onTitle(title)` saab esimesel renderdamisel ja iga kord, kui põhiteksti asendatakse, sünkroonselt esimese taseme pealkirja. Pealkirja puudumisel saadetakse tühi sõne. Seda saab otse kasutada hüpikakna pealkirja uuendamiseks.
- Kui on vaja ainult pealkirja ja metaandmeid lugeda, impordige `@webc.site/ui/markdown.js` failist `mdBrief`, et vältida komponendi stiilide laadimist.
- Nimetatud eksport `mdSplit(md_text = '')`: eraldab esimese `# ` pealkirja kokkuvõttena ja tagastab `[brief, body, meta]`.
- Nimetatud eksport `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderdab sisu otse määratud sõlmele ja tagastab puhastusfunktsiooni.
- Ekspordi funktsioon nimega `mdHydrate(root)`: see ümbritseb staatiliselt renderdatud `pre.MdCode` koodibloki automaatselt konteineriga ja lisab sellele „Copy“ kopeerimisnupu ning tagastab desoleerimisfunktsiooni.
