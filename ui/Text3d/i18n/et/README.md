# Multikeelne relieftekst

Tõlgetekst ja glüüfid kontuureeritakse sünkroonis: aluspildile kantakse esmalt kaldejooned, seejärel tõstetakse madalamad tühjendused ja kõrgemad ülemised tühjad skeletid ning pannakse tahke värv alt ülespoole sisse. Koos tõmbudes aluspilt kumab välja, kaldejooned ilmuvad ainult aluspildi kontuuri sees ning tähekambred jäävad läbipaistvaks. Brauser vastutab fontide, ligatuuride ja ridade jagamise eest; mitmerealise teksti tõstetud kõrgust piiratakse tegeliku glüüfi ülaservaga.

Paiguta [ruumilise sõnumärgi](../../../Word3d/i18n/zh/README.md) kõrrale ainult teksti sisaldav `.Brief` – see piisab. Iseseisva kasutamise korral pakub host seadet, [sõnumärgi parameetreid](../../../wgpu/draft/letter.js) ja kaadritsükli.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Algatamisest enne kirjuta `pose` tähemärgi esipinna kolm gradientset värvi ja küljeseina värv. Iga kaadri jaoks uuenda parameetreid ja kutsu `draw(progress, force)`; kirjutusprogresse on vahemikus 0 kuni 1. Suuruse, kirjasüsteemi ja tõlge muutused ärkavad hosti uuesti paigutuse tegemiseks.
- Pärast kaanvasüsteemi esitamist võetakse üle algne tekstisõlm; teist tekstikihti ei pea katma. Kui host on nähtamatu või vähendab dünaamilist toimet, kutsu `hide()`; väljalaskevusel kutsu `dispose()`. Tühi tekst, mitme sõlme sisu ja keskkonnad, kus kaanvasüsteemi ei saa luua, jäävad algpaigutusele.
- [Hiina triibud](../../js/han.js) kontrollivad ainult ilmnemise järjekorda. Iga kaheksakümneitsandlik numberpaar esindab vastavalt x- ja y-koordinaati, tühik esindab pliiatsi tõstmist. Konfigureerimata tähed avanevad lugemisjärjekorras glüfide piki; ligatuurid ja liitmismärgid jäävad tervikriva kujundusele.
