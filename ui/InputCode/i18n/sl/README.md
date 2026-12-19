# Vnos kode za potrditev in odštevanje časa do ponovne pošiljke

Zaženite `webc add InputCode`. Komponenta pripenja dve vnosni polji – eno za račun in drugo za kodo za potrditev – ter naenkrat nastavi obe vrstici besedila.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-poštni naslov', 'Koda za potrditev', 'Vnesite kodo za potrditev iz e-poštnega sporočila')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` privzeto uporablja e-pošto, račun je obvezen. Če je format nepravilen, se pod računom prikaže opozorilo in pošiljanje se ustavi. Za obrazec za SMS vnesite `'tel'`, nato pokličite `init('Telefonska številka', 'Koda za potrditev', 'Vnesite kodo za potrditev iz SMS-a')`.
- `init(account_label, code_label, hint?)` na mestu posodobi obe oznaki in opozorilo za kodo za potrditev. Če opozorila ni, se staro opozorilo izbriše. Ob preklopu jezika se ohranijo vnesene vrednosti, fokus in odštevanje.
- `sendCode(account, signal)` sprejme niz e-poštnega naslova ali telefonske številke brez začetnih in končnih presledkov ter `AbortSignal`. Neposredno lahko vrne število sekund ali `Promise<number>`. V predstavitvi se privzeto vrne `60`, kar pomeni, da je ponovno pošiljanje dovoljeno po 60 sekundah. Pri uradni integraciji je odločilno število sekund, ki ga vrne strežnik.
- Le pozitivna števila sprostijo odštevanje. Vrnjena vrednost `0` pomeni, da ni bilo poslano; ob izjemi napake gumb prikaže možnost ponovnega poskusa. Med pošiljanjem gumb prikaže animacijo [Load](https://webc.site/zh/ui/Load), po uspešnem pošiljanju pa besedilo »Poslano« in [krožno odštevanje](https://webc.site/zh/ui/Countdown). Ob postavitvi kazalca, dotiku ali fokusiranju s tipkovnico je mogoče prikazati opozorilo o ponovnem pošiljanju. Med pošiljanjem in odštevanjem ponovnega pošiljanja ni mogoče. Ob odstranitvi komponente se zahteva za pošiljanje prekine.
- Po uspešnem pošiljanju se fokusira vnosno polje za kodo za potrditev. `code.value` je niz, ki ohranja začetne ničle. Ob preklopu računa ali po uspešnem pošiljanju se stara koda in pripadajoče opozorilo o napaki skupaj počistita. Ob vrnitvi na prejšnji račun se obnovi preostali čas.
- `unmount()` odstrani obe vrstici, prekine zahtevo ter počisti kodo za potrditev, časovnik in poslušalce.

## Obrazec že vsebuje vnosno polje za račun

V primeru je `initSender` funkcija `init`, ki jo ta komponenta izvaža.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Koda za potrditev', 'Vnesite kodo za potrditev iz e-poštnega sporočila')
```

`account` je obstoječe izvorno vnosno polje, ki ga upravlja obrazec. Ponovna uporaba istega `mount` omogoča ohranjanje odštevanja med obrazci. Za prijavo s SMS-om, registracijo in ponastavitev gesla se ustvarijo ločeni pošiljalniki, od katerih vsak samostojno odšteva.

Ob kombiniranju s [InputPhone](https://webc.site/zh/ui/InputPhone) uporabite `mount(form, phone.input, phone.number)`. Neobvezni tretji parameter je funkcija za branje računskega niza; pošiljanje, preverjanje spremembe računa in odštevanje uporabljajo polno številko, ki jo ta funkcija vrne.
