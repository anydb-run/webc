# Meklējama valstu vai reģionu izvēles lauks

Atveriet sarakstu un izvēlieties tieši vai ievadiet pašreizējās valodas nosaukumu, angļu valodas nosaukumu, divu rakstzīmju reģiona kodu vai tālruņa priekšskaitli, lai filtrētu. Lai apstiprinātu, izmantojiet bultiņas un Enter; lai atceltu — Esc. Ievades laukā tiek parādīts lokalizētais nosaukums, bet atgriezeniskā saite atgriež stabilu divu rakstzīmju reģiona kodu.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` pēc noklusējuma nosaka sākotnējo reģionu, pamatojoties uz pašreizējās saskarnes valodu. Mainot valodu, tiek saglabātas izvēles un ievadītais meklēšanas teksts.
- `input` ir natīvs ievades lauks. `getVal()` atgriež apstiprināto reģiona kodu. `isEditing()` norāda, vai pašlaik notiek meklēšana.
- `setVal(code, notify = false)` atjaunina izvēli, un pēc noklusējuma netiek izsaukta atgriezeniskā saite. `unmount()` notīra mezglu, klausītājus un valodas abonementu.
- Izvēlētājs atkal izmanto [SelectSearch](https://webc.site/zh/ui/SelectSearch) tastatūras mijiedarbību un virtuālo ritināšanas joslu. Tas koplieto [country](https://webc.site/zh/ui/country) datus ar [InputPhone](https://webc.site/zh/ui/InputPhone). Katrs reģions tiek parādīts tikai vienu reizi; reģionus, kuriem ir kopīgs priekšskaitlis, var izvēlēties atsevišķi.
