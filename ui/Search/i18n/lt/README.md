# Visuotinių komandų skydelio paieškos komponentas

Apskritas matinio stiklo paieškos mygtukas su iššokančiu filtravimo skydeliu, palaikantis `/` ir `Cmd+K` spartuosius klavišus, automatiškai be perkelio atnaujindamas paieškos duomenų šaltinį keičiant kalbą, pasirinkimą klaviatūros „virš" ir „žemyn" rodyklėmis bei adaptinį mobiliųjų įrenginių programinės klaviatūros išdėstymą.

## Prieigos pagrindai

Atidarius skydelį galima nedelsiant pradėti įvesti. Komponentas vienu metu įkelia tiek paieškos sąrašo modulį, tiek duomenis; laukiant rodoma žymė `Load`, nepavykus galima bandyti iš naujo. Pasirinkus rezultatą, `onPick(item)` gauna visą įrašą, o tai, kaip pereiti, nusprendžia programa. Jei norite skydelį atidaryti tik vieną kartą, iškvieskite `searchOpen` ir išsaugokite jo grąžinamą uždarymo funkciją.

## Naudojimo pavyzdys

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Jei duomenys gaunami iš komponento žodyno, juos galima iškart inicijuoti žodyno grąžinamajame kvietime. Pasikeitus kalbai iš naujo iškvieskite `init`; atidarytas skydelis atnaujins rezultatus nauju sąrašu, išsaugodamas paieškos žodį.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Uždarydami puslapį pirmiausia iškvieskite `un_i18n()`, kad atšauktumėte išorines prenumeratas, o tada – `unmount()`, kad uždarytumėte skydelį ir atlaisvintumėte spartuosius klavišus.

## Parametrai ir eksportas

- Iškvieskite `Search(dom, pop_dom, onPick?)`, kad prijungtumėte paieškos mygtuką ir spartuosius klavišus; bus grąžintas `[init, unmount]`. Naudodami `init(sourceGet)` nustatykite arba pakeiskite įkėlimo funkciją.
- Pavadintas eksportas `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: tiesiogiai atveria paieškos skydelį ir grąžina uždarymo funkciją
- `sourceGet(lang, signal)` priima kalbos kodą ir neprivalomą nutraukimo signalą; grąžina įrašų masyvą arba `Promise`, kuris išsprendžiamas į šį masyvą. Kiekvienas elementas yra `[name, brief, href?]` – atitinkamai pavadinimas, aprašymas ir neprivaloma nuoroda. Jei rezultatų nėra, grąžinamas `[]`. Keičiant kalbą, keičiant duomenų šaltinį arba uždarius skydelį senasis signalas nutraukiamas, todėl pavėluoti rezultatai nepakeis naujo sąrašo.
- `onPick(item)` priima pasirinktą visą įrašą ir neprivalo grąžinti jokios vertės. Iškart po komponento kvietimo skydelis uždaromas.
