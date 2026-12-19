# Dîrok, meh û sal dikarin bi dest bên nivîsandin an jî ji takvîmê bên hilbijartin

Li gorî pêdiviyê asta hûrguliyê hilbijêre. Ji bo dîroka derketinê `InputDate`, ji bo meha hesabê `InputMonth` û ji bo sala qedandina xwendinê `InputYear` bi kar bîne. Ji bo meh û salan, roj an mehên xeyalî nayên temamkirin.

```js
const departure = InputDate(form)
departure.init('Dîroka derketinê')
```

## Danîn û hilbijartin

- `20280229`, `2028/2/29` an `2028-2-29` binivîse; piştî zeliqandina Enter an derketina ji qada danînê, hemû bi awayekî yekgirtî wekî `2028-02-29` tên nîşandan. Dîrokên nebaş wekî nehatine guhertin tên hiştin û hişyariyek tê nîşandan; bi zeliqandina Esc nirxa derbasdar a berê tê vegerandin.
- Li takvîma aliyê rastê bitikîne an di qada danînê de ↓ zeliqîne da ku were vekirin. Bi tikandina sal an meha jorîn dikare rasterast were hilbijartin; bi bişkojokên çep û rast rûpel tên guhertin. Her hefte ji roja Duşemê dest pê dike.
- Di xaneyên dîrokê de bi bişkojokên rêberiyê hereket bike, bi Page Up û Page Down rûpelan biguhezîne û bi Enter an valahiyê hilbijêre. Bi Esc takvîm were girtin; di dema gerandinê de nirxa hilbijartî nayê guhertin.
- Di binê de dikare were valakirin, an jî bi hilbijartina dîroka herêmî ya amûrê îro, vê mehê an vê salê were hilbijartin.

## Asta hûrguliyê û nirxên vegerandî

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Meha hesabê')
bill.setVal('2026-06')
graduation.init('Sala qedandina xwendinê')
graduation.setVal('2024')
```

- Di heman modûlê de bi awayê standard `InputDate` tê derxistin; `InputMonth` û `InputYear` jî bi nav tên derxistin. Her sê xalên destpêkê konteynerekî girêdanê û `onChange(value)`-eke vebijarkî qebûl dikin.
- Nirx bi rêzê `YYYY-MM-DD`, `YYYY-MM` û `YYYY` in; sînorê salan ji 0001 heta 9999 e. Dema vala tê kirin, nirx `''` e. Tenê dema ku nirxa derbasdar a bişandî ya bikarhêner biguhere, agahdarî tê dayîn.
- `init(label)` etîketa pêlvedayî nû dike. Dema ziman tê guhertin, dikare careke din bê gazîkirin; cihê danînê, hilbijartin û gerandinê tê parastin.
- `setVal(text, notify = false)` dinivîse û formata rêkûpêk dike. Heke serkeftî be `true` vedigerîne; heke nebaş be `false` vedigerîne û nirxa berê diparêze. Heke `true` bê derbas kirin, dema nirx biguhere agahdarî tê dayîn.
- `getVal()` nirxa derbasdar a bişandî ya dawî vedigerîne. `input` qada danînê ya bingehîn e û piştgirî dide danîna `name`, `required` û `disabled`. Ji bo xwendina nivîsa orîjînal a nehatine bişandin, `input.value` bi kar bîne.
- `unmount()` takvîm digire, node û guhdarîyan radike.
