# Markdowni lugemine hüpikaknas

Käivita `webc add BoxMd` kasutajatingimuste, abidokumentide ja selgituslehtede kuvamiseks. Kutsumisel edasta Markdowni faili aadress.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` taaskasutab [Box](https://webc.site/zh/ui/Box) ja [Md](https://webc.site/zh/ui/Md). Vaikimisi paigutatakse lehe juursõlme, sulgemisel taastatakse algne fookus ja `await BoxMd(url)` tagastab `false`. Hüpikakna on mõeldud ainult lugemiseks, sulgemisel ei esitata nõusoleku kirjet.

- Komponent küsib `GET`-päringuga dokumendi aadressi; serveri edukal vastusel tagastatakse otse Markdowni tekst. Komponent loeb keha `Response.text()` kaudu, võrguhäire või mitte-2xx vastuse korral näidatakse uuesti proovitamise nuppu.
- Aadressis olev `$LANG` asendatakse praeguse keele väärtusega, näiteks `/legal/zh/terms.md`. Hüpikus keele vahetamisel laaditakse sisu uuesti ja vana päring katkestatakse.
- Dokumendi esimese rea H1 pealkiri kuvatakse sisu kohal. Suhtelised lingid ja pildid on dokumendi kausta suhtes.
- Hüpikakna maksimaalne kõrgus moodustab 76% vaateakna kõrgusest, sisu kerimisala maksimaalne kõrgus 68%. Lühikesed dokumendid tõmbuvad sisu järgi kokku, pikad dokumendid keritatakse [Scroll](https://webc.site/zh/ui/Scroll) virtuaalsete kerimisribadega; toetatakse lohistamist, kerimisratast ja puudutamist.
- Hüpikakna avamisel näidatakse kohe [Load](https://webc.site/zh/ui/Load), korraga küsitakse dokumendi järele ja vajadusel laaditakse renderdamise ning kerimise komponendid. Laadimise nurjumisel on võimalik uuesti proovida. `Esc`i vajutamine sulgeb ainult kõige esiplani hüpiku. Käsitsi sulgemise vajadusel kasuta nimetatud eksporti `mdDialog(url, dom?)`, mis tagastab `[result, close]`. Kutsu `close()`, et sulgeda hüpikakna, ja `await result` ootab hüpiku lõppu.
