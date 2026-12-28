# Datu, mēnešus un gadus var ievadīt manuāli vai izvēlēties no kalendāra

Izvēlieties vajadzīgo precizitāti. Izbraukuma datumam izmantojiet `InputDate`, rēķina mēnesim — `InputMonth`, absolvēšanas gadam — `InputYear`. Mēnešiem un gadiem netiek pievienoti izdomāti dienas vai mēneša skaitļi.

```js
const departure = InputDate(form)
departure.init('Izbraukuma datums')
```

## Ievade un izvēle

- Ievadiet `20280229`, `2028/2/29` vai `2028-2-29`; pēc Enter nospiešanas vai iziešanas no ievades lauka vērtība vienmēr tiks parādīta formātā `2028-02-29`. Nederīgs datums tiks atstāts nemainīts un tiks parādīts paziņojums; nospiediet Esc, lai atjaunotu iepriekšējo derīgo vērtību.
- Noklikšķiniet uz kalendāra labajā pusē vai nospiediet ↓ ievades laukā, lai to atvērtu. Noklikšķinot uz gada vai mēneša augšdaļā, varat pāriet uz citu vērtību, bet ar bultiņām pa kreisi un pa labi varat mainīt lapas. Katra nedēļa sākas ar pirmdienu.
- Izmantojiet virzienu taustiņus, lai pārvietotos pa datuma šūnām, Page Up un Page Down — lai mainītu lapas, bet Enter vai Space — lai izvēlētos datumu. Nospiediet Esc, lai paslēptu kalendāru; pārlūkošanas laikā izvēlētā vērtība netiek mainīta.
- Apakšdaļā varat dzēst vērtību vai, pamatojoties uz ierīces vietējo laiku, izvēlēties šodienu, šo mēnesi vai šo gadu.

## Precizitāte un atgriežamās vērtības

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Rēķina mēnesis')
bill.setVal('2026-06')
graduation.init('Absolvēšanas gads')
graduation.setVal('2024')
```

- Vienā modulī pēc noklusējuma tiek eksportēts `InputDate`, bet ar nosaukumu — `InputMonth` un `InputYear`. Visi trīs ieejas punkti pieņem pieslēgšanas konteineru un opcionālu funkciju `onChange(value)`.
- Vērtības secīgi ir `YYYY-MM-DD`, `YYYY-MM` un `YYYY`; gadu diapazons ir no 0001 līdz 9999. Kad vērtība ir dzēsta, tā ir `''`. Paziņojums tiek nosūtīts tikai tad, ja mainās lietotāja ievadīta un pieteikta derīga vērtība.
- `init(label)` atjaunina peldošo etiķeti. Mainot valodu, funkciju var izsaukt atkārtoti; ievades, izvēles un pārlūkošanas pozīcija tiks saglabāta.
- `setVal(text, notify = false)` ieraksta vērtību un formatē to. Veiksmīgas darbības gadījumā tiek atgriezts `true`, bet nederīgas vērtības gadījumā — `false` un iepriekšējā vērtība tiek saglabāta. Norādot `true`, paziņojums tiek nosūtīts, kad vērtība mainās.
- `getVal()` atgriež pēdējo pieteikto derīgo vērtību. `input` ir natīvs ievades lauks, kuram varat norādīt `name`, `required` un `disabled`. Lai izlasītu vēl nepieteikto oriģinālo tekstu, izmantojiet `input.value`.
- `unmount()` paslēpj kalendāru, kā arī noņem mezglus un klausītājus.
