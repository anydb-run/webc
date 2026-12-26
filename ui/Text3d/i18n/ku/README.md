# Nivîsên Sê-alî yên Pirzimanî

Xêzkirina dorê ya wergerîn û nîşana alîfba bi hevbûnê dimeşe: pêşî li kîrîya binê xêzên lêgirtî tên xistin, pelka kêmtir bilind û skeleta vala ya qata jorîn tên bilindkirin, paşê ji jêr ve ber bi jor ve rengê tije tê lêxistin. Dema girtinê kîrîya binê diçe nermî, xêzên lêgirtî tenê di nav xêzên kîrîyê de derdikevin, çavên tîpê serşar tên hiştin. Gerok berpirsiyarê nûsq, girêdan û şikandina rêzê ye; nivîsê pirrêz li gorî kînka jorîn a tîpên rastîn sînora bilindahiya bilindkirinê diparêze.

Li kêrê [nîşana sê-alî](../../../Word3d/i18n/zh/README.md) yek `.Brief` ku tenê metnê dihewîne bide, bes e. Dema tenê tê bikaranîn, xwebûn cîhaz, [parametrên nîşanê](../../../wgpu/draft/letter.js) û sîkla çarçoveyê peyda dike.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Berî destpêkirinê, sê rengên gradienta tîpî û rengê dîwara alîyî di `pose` de binivîse. Di her çarçoveyê de parametroyan nû bike û `draw(progress, force)` bixe kar; pêşveçûna nivîsînê ji 0 heta 1 digire. Guherîn di mezinahî, font û wergerê de xwedîyê didive ku nû ve rave bike.
- Piştî ku canvas were şandin, guherîna meşa nivîsê ya orîjînal digire; ne hewce ye ku qatê duyemîn ê nivîsê were zêdekirin. Dema xwedî nêzanebar be an bandorên dînamîk kêm bike `hide()` bixe kar; dema berdanê `dispose()` bixe kar. Metn vala, naverên pir-nodan û hawîrdorên ku canvas nayên çêkirin li gorî ravekirina orîjînal dimînin.
- [Xetên Çînan](../../js/han.js) tenê rêza xuyakirinê kontrol dike. Her cot hejmarên hezexî bi rêzî kordînatên x û y nîşan dikin, valahî nîşana hilandina qelemê ye. Tîpên ku ne hatine veastan bi rêza xwendinê li ser şêweya tîpan belav dibin; ligatûr û nîşaneyên hevkirinê rêzkirinê her lûkekê diparêzin.
