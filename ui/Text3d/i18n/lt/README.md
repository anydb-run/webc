# Daugialingis erdvinis tekstas

Vertimo tekstas ir raidžių logotipas kontūruojami sinchroniškai, pagrindui pirmiausia taikomos įbrėžtinės, žemesnė atskirtuvė ir aukštesnis viršutinis tuščias rėmas pakeliami, o po to nuo apačios į viršų užpilama kietoji spalva. Sujungus, pagrindas išbluksta, įbrėžtinės atsiranda tik pagrindinio brėžinio brūkšnių viduje, o raidžių ertmės lieka skaidrios. Naršyklė atsakinga už šriftus, ligatūras ir eilutės keitimą, o kelių eilučių teksto pakėlimo aukštį riboja faktiniai glifų viršutiniai kontūrai.

Šalia [erdvinio ženklo](../../../Word3d/i18n/zh/README.md) tereikia išdėti tik tekstinį `.Brief` failą. Naudojant atskirai, vedamoji programa pateikia įrenginį, [ženklo parametrus](../../../wgpu/draft/letter.js) ir kadrų ciklą.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Prieš inicializaciją į `pose` įrašykite paviršiaus trijų atspalvių gradientą ir šoninės sienelės spalvą. Kiekviename kadre atnaujinkite parametrus ir iškviekite `draw(progress, force)`; rašymo progresas svyruoja nuo 0 iki 1. Dydžio, šrifto ar vertimo pokyčiai skatina priimančiąją aplinką iš naujo išdėstyti tekstą.
- Kadru pateikus perimamas pradinis teksto mazgas – antro teksto sluoksnio nebereikia. Kai priimančioji aplinka nematoma arba reikia mažinti dinamikos efektus, iškviekite `hide()`; iškeliant – `dispose()`. Tuščiam tekstui, daugmazgio turiniui ir aplinkoms, kuriose negalima sukurti kadro, taikomas pradinis išdėstymas.
- [Kinių brūkšnių](../../js/han.js) nustatymai valdo tik atsiradimo tvarką. Kiekviroje šešioliktainių skaičių poroje iš eilės nurodytos abscisė ir ordinatė; tarpas reiškia teptuko pakėlimą. Nekonfigūruoti simboliai išskleidžiami skaitymo tvarka pagal glifo formą, ligatūros ir kombinaciniai ženklai išlaiko visos eilutės išdėstymą.
