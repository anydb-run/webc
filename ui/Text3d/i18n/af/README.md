# Multitallige driedimensionele teks

Die vertaling en glifemerkers word gelyktydig omtrek. Eers word die onderliggende konsep met skuinslyne bedek, dan word die korter steekblokkies en die hoër, hol boonste raamwerk opgelig, en soliede kleur word van onder na bo ingespit. By saamsluiting faan die konsep weg, en skuinslyne verskyn slegs binne die streke van die konsep; die letterhoeëls bly deursigtig. Die blaaier is verantwoordelik vir lettertipes, ligatuur en lynbreuke, en meerregelige teks beperk die opshuifhoogte volgens die werklike bokant van die glifie.

Plas eenvoudig 'n `.Brief` met slegs teks naas [3D-lettersymbool](../../../Word3d/i18n/zh/README.md). Wanneer dit afsonderlik gebruik word, verskaf die gasheer die toestel, [lettersymboolparameters](../../../wgpu/draft/letter.js) en die raamloop.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Voor inicialisering word in `pose` die drie gradiëntkleure van die voorkant en die sykleur ingeskryf. Per raam word die pae opgedateer en `draw(progress, force)` aangeroop; skryfvoortgang lê tussen 0 en 1. Veranderings in grootte, lettertipe en oersetting wek die gasheer wakker vir opnuwe rangskikking.
- Nadat die vaswasvlak ingedien is, word die oorspronklike teksnode oorgeneem; 'n tweede tekslaag is nie nodig nie. Roep `hide()` aan as die gasheer nie sigbaar is of as dinamiese effekte verminder word, en `dispose()` by ontlaaiing. Leë opskrifte, multinode-inhoud en omgewings waar geen vaswasvlak geskep kan word, behou die oorspronklike opmaak.
- [Chinese stroke](../../js/han.js) beheer slegs die volgorde van verskyning. Elke paar heksadesimale syfers dui opvolgende x- en y-koördinate aan; 'n spasie beteken die pen word opgelig. Karakters sonder konfigurasie word in leesvolgorde langs die glyf geontvou; ligatures en kombinasietekens behou die volle reël-opmaak.
