# Datą, mėnesį ir metus galima įvesti rankiniu būdu arba pasirinkti iš kalendoriaus

Pasirinkite reikiamą tikslumą. Kelionės pradžios datai naudokite `InputDate`, sąskaitos mėnesiui – `InputMonth`, o baigimo metais – `InputYear`. Mėnesiui ir metams nepridedami tariami dienų ar mėnesio pavadinimai.

```js
const departure = InputDate(form)
departure.init('Kelionės pradžios data')
```

## Įvedimas ir pasirinkimas

- Įveskite `20280229`, `2028/2/29` arba `2028-2-29`; paspaudus Enter arba iškeliavus iš įvesties lauko, data vienodai rodoma kaip `2028-02-29`. Netinkama data paliekama kaip yra ir rodomas įspėjimas; paspaudus Esc atkuriamas paskutinė galiojanti vertė.
- Spustelėkite dešinėje esantį kalendorių arba įvesties lauke paspauskite ↓, kad jį išskleistumėte. Spustelėjus viršuje esančius metus ar mėnesį juos galima pasirinkti tiesiogiai, o mygtukais į kairę ir į dešinę – perjungti puslapius. Kiekviena savaitė prasideda pirmadieniu.
- Krypties klavišais judėkite po datos langelius, Page Up ir Page Down perjunkite puslapius, o Enter arba tarpu pasirinkite datą. Paspaudus Esc kalendorius suskleidžiamas; naršant pasirinkta vertė nekeičiama.
- Apatinėje dalyje galima išvalyti įvestį arba, remiantis įrenginio vietiniu laiku, pasirinkti šią dieną, šį mėnesį ar šiuos metus.

## Tikslumas ir grąžinamosios vertės

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Sąskaitos mėnuo')
bill.setVal('2026-06')
graduation.init('Baigimo metai')
graduation.setVal('2024')
```

- To paties modulio numatytasis eksportas – `InputDate`, vardijamieji eksportai – `InputMonth` ir `InputYear`. Visi trys įvesties taškai priima tvirtinimo konteinerį ir neprivalomą funkciją `onChange(value)`.
- Vertės atitinkamai yra `YYYY-MM-DD`, `YYYY-MM` ir `YYYY`, metų intervalas – nuo 0001 iki 9999. Išvalius – `''`. Pranešimas siunčiamas tik tada, kai pasikeičia naudotojo pateikta galiojanti vertė.
- `init(label)` atnaujina plaukiojantį žymą. Keičiant kalbą funkciją galima iššaukti dar kartą; įvestis, pasirinkimas ir naršymo padėtis išsaugomi.
- `setVal(text, notify = false)` įrašo vertę ir sutvarko formatą. Sėkmingai grąžinama `true`, netinkamai – `false` ir išsaugoma ankstesnė vertė. Nurodžius `true`, vertės pasikeitus bus duotas pranešimas.
- `getVal()` grąžina paskutinę pateiktą galiojančią vertę. `input` yra natūralus įvesties laukas, kuriame galima nustatyti `name`, `required` ir `disabled`. Nepateiktą originalų tekstą galima perskaityti per `input.value`.
- `unmount()` suskleidžia kalendorių ir pašalina mazgus bei klausytojus.
