# Blwch dewis ychwylladwy ar gyfer gwlad neu diriogaeth

Ehangu'r rhestr i ddewis yn uniongyrchol, neu rhowenwch enw yn yr iaith gyfredol, enw Saesneg, cod diriogaeth ddwy-lithryn neu god rhagor ffôn i hidlo. Defnyddiwch bylliannau saeth a Enter i gadarnhau, ac Esc i gansloi. Dangosir enw lleol yn y blwch mewnosod, a dychwelydd y callback god diriogaeth ddwy-lithryn sefydlog.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` Yn gyffredinol, mae'n rhagburo'r diriogaeth dechreolyn yn seiliedig ar iaith y rhyngwyneb cyfredol. Wrth newid iaith, cadwch yr opsiynau a'r term chwilio a fewnosodir.
- `input` yw blwch mewnbwn gwreiddiol. `getVal()` yn dychwelyd cod y rhanbarth a gadarnhawyd. `isEditing()` yn dangos bod chwilio yn digwydd.
- `setVal(code, notify = false)` yn diweddaru'r dewis, yn ddiofyn nid yw'n dechrau ymatalgyn. `unmount()` yn glanhau nodiau, gwrandoeg a dynodiadau iaith.
- Mae'r dewisydd yn aildefnyddio rhyngweithio'r bysellfwrdd a'r sgrôlfa rhithiol [SelectSearch](https://webc.site/zh/ui/SelectSearch). Mae'n rhannu data [country](https://webc.site/zh/ui/country) gyda [InputPhone](https://webc.site/zh/ui/InputPhone). Mae pob rhanbarth yn cael ei arddangos unwaith yn unig, ac gellir dewis rhanbarthau gwahanol sy'n rhannu'r un cod rhanbarth yn annibynnol.
