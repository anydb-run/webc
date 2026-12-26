# Unos potvrdnog koda i odbrojavanje do ponovnog slanja

Pokrenite `webc add InputCode`. Jedna komponenta prikazuje dva polja za unos — račun i potvrdni kod — i istodobno postavlja tekst za obje linije.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-pošta', 'Potvrdni kod', 'Unesite potvrdni kod iz e-poruke')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` zadanice koristi e-poštu, a račun je obvezan. Ako je format neispravan, ispod polja za račun prikazuje se obavijest i slanje se prekida. Za SMS obrazac proslijedite `'tel'`, a zatim pozovite `init('Broj mobitela', 'Potvrdni kod', 'Unesite potvrdni kod iz SMS-a')`.
- `init(account_label, code_label, hint?)` izravno ažurira obje oznake i obavijest za potvrdni kod. Ako se obavijest izostavi, stara se briše. Pri promjeni jezika zadržavaju se vrijednosti unosa, fokus i odbrojavanje.
- `sendCode(account, signal)` prima niz s e-poštom ili brojem mobitela (bez razmaka na početku i kraju) te `AbortSignal`. Može izravno vratiti broj sekundi čekanja ili `Promise<number>`. U primjeru se zadanice vraća `60`, što znači da se kod može ponovno poslati nakon 60 sekundi. Kod stvarne integracije oslonite se na broj sekundi koji vraća poslužitelj.
- Odbrojavanje se pokreće samo za pozitivne brojeve. Povratak vrijednosti `0` označava da kod nije poslan, a pri pogrešci gumb prikazuje poruku za ponovni pokušaj. Tijekom slanja gumb prikazuje animaciju [Load](https://webc.site/zh/ui/Load), a nakon uspješnog slanja prikazuje „Poslano" i [kružno odbrojavanje](https://webc.site/zh/ui/Countdown). Poruku za ponovno slanje pregledate postavljanjem pokazivača, dodirom ili fokusiranjem tipkovnicom. Tijekom slanja i odbrojavanja ponovno slanje nije moguće. Uklanjanje komponente prekida zahtjev za slanje.
- Nakon uspješnog slanja fokus se postavlja na polje za unos potvrdnog koda. `code.value` je niz koji zadržava vodeće nule. Pri promjeni računa ili nakon uspješnog slanja stari potvrdni kod i povezana obavijest o pogrešci brišu se zajedno. Pri povratku na prethodni račun vraća se preostalo vrijeme.
- `unmount()` uklanja obje linije, otkazuje zahtjev te čisti potvrdni kod, tajmer i pretplatnike.

## Obrazac već sadrži polje za unos računa

U primjeru je `initSender` funkcija `init` koju izlučuje ova komponenta.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Potvrdni kod', 'Unesite potvrdni kod iz e-poruke')
```

`account` je postojeće izvorno polje za unos kojim upravlja obrazac. Ponovnom uporabom iste funkcije `mount` odbrojavanje se zadržava između obrazaca. Za prijavu SMS-om, registraciju i ponovno postavljanje lozinke stvaraju se zasebni primjeri, od kojih svaki ima vlastito odbrojavanje.

Prilikom kombiniranja s [InputPhone](https://webc.site/zh/ui/InputPhone) upotrijebite `mount(form, phone.input, phone.number)`. Neobvezni treći argument je funkcija koja vraća niz s računom; slanje, provjera promjena računa i odbrojavanje koriste puni broj koji ona vraća.
