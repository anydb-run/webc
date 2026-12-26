# Viacz jazykové trojrozmerné písmo

Vykresľovanie obrysu textu a symbolu prebieha synchronne: najprv sa na podklad nanesú šikmé čiary, zdvihnú sa nižšie podložky a vyššia horná dutá konštrukcia, potom sa zdola nahor vstrekne plná farba. Pri zatváraní podklad vybledne, šikmé čiary sa objavia iba vnútri ťahov podkladu a písmové dutiny zostanú priehľadné. Prehliadač sa postará o písmo, ligatúry a zalamovanie riadkov; viacriadkový text obmedzí výšku zdvihnutia podľa skutočného horného okraja glýfov.

Vedľa [priestorového logotypu](../../../Word3d/i18n/zh/README.md) stačí umiestniť `.Brief` obsahujúci len text. Pri samostatnom použití hostiteľ poskytne zariadenie, [parametre logotypu](../../../wgpu/draft/letter.js) a cyklus snímok.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Pred inicializáciou zapíšte do `pose` tri farby gradientu čela znaku a farbu bočnej steny. S každou snímka aktualizujte parametre a zavolajte `draw(progress, force)`; progres písania sa pohybuje od 0 do 1. Zmeny veľkosti, písma a prekladu zobudia hostiteľa na preformátovanie.
- Po odovzdaní plátna prevezme pôvodný textový uzol, druhá textová vrstva nie je potrebná. Keď je hostiteľ neviditeľný alebo keď sa znížia dynamické efekty, zavolajte `hide()`; pri odpojení zavolajte `dispose()`. Prázdny text, obsah s viacerými uzlami a prostredia, kde sa plátno nedá vytvoriť, zostanú pri pôvodnom formátovaní.
- [Tahy čínskeho písma](../../js/han.js) riadia len poradie zobrazenia. Každý pár šestnástkových číslic postupne udáva súradnice x a y, medzera znamená zdvihnutie peria. Nekalibrované znaky sa rozvíjajú podľa tvaru písma v poradí čítania; ligatury a kombinačné symboly zostanú v jednom riadku.
