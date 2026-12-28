# Shkrim tre-përshtyrës në shumë gjuhë

Teksti i përkthyer dhe shenjat e karaktereve konturohen në sinkron; fillaplikohet vjedhja diagonale te shtresa e bazës, pastaj ngrihen elementet mbajtëse më të ulëta dhe korniza e holle e shtresës së sipërme, dhe nga poshtë lart injectohet ngjyra e plotë. Në mbyllje, shtresa e bazës zbehet; vijat diagonale shfaqen vetëm brezu trupave të shtresës së bazës, ndërsa gjëza e karaktereve mbetet transparente. Shfletuesi përgjegjet për fontet, lidhjet dhe thyerjen e rreshtit; teksti me shumë rreshe kufizon lartësinë e ngritjes sipas kufirit të sipërm të glikut real.

Vendosni një `.Brief` që përmban vetëm tekst pranë [shenizimit 3D](../../../Word3d/i18n/zh/README.md). Kur përdoret veçmas, hosti furnizon pajisjen, [parametrat e shenizimit](../../../wgpu/draft/letter.js) dhe ciklin e kornizave.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Para initializimit, shkruani tri ngjyrat e gradierit dhe ngjyrën e mureve anësore në `pose`. Çdo kornizë përditëson parametrat dhe thërrret `draw(progress, force)`, progresi i shkrimit merret nga 0 deri në 1. Ndryshimet e dimensioneve, tipareve dhe përkthimit zgjojnë përvojuesin për ripazim.
- Pas dorëzimit të liqanës, ajo merr vendin e nyjes origjinale të tekstit, pa nevojë për shtresë të dytë të tekstit. Thirrni `hide()` kur përvojuesi nuk është i dukshëm ose kur ulen efektet dinamike, thirrni `dispose()` në çarkarkim. Teksti bosh, përmbajtja me shumë nyje dhe mjediset ku s'ndihet liqanë rrjedhin sipas përcjelljes origjinale.
- [Vëllimet kineze](../../js/han.js) kontrollojnë vetëm rendin e shfaqjes. Çdo çift shifrash hexadecimale paraqet radhazi koordinatat horizontale dhe vertikale, hapësira tregon ngritjen e shkrimit. Karakteret e papërcaktuara zhvillohen sipas rendit të leximit përgjatë formës së tipografikëve, lidhjet dhe shenjat e përbashkëta ruajnë përcjelljen e gjithë rreshtit.
