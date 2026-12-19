# Čekanje na potvrdu korisnika prije izvršavanja radnje

Primjenjuje se na radnje koje zahtijevaju dodatnu potvrdu, poput osvježavanja tokena ili brisanja zapisa. Klikom na potvrdu vraća se `true`, a odustajanjem, pritiskom na Esc, klikom na preklop ili gumb za zatvaranje dolje vraća se `false`. Nakon zatvaranja iskačućeg prozora i vraćanja prvotnog fokusa, pozivatelj odlučuje hoće li pokrenuti zahtjev.

```js
if (await Confirm('Osvježiti token?')) await refresh()
```

## Nazivanje gumba prema radnji

```js
const accepted = await Confirm(
  'Brisanje tokena?',
  'Nakon brisanja nije ga moguće vratiti, a povezane aplikacije izgubit će pristup.',
  'Briši token',
  'Zadrži'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` vraća `Promise<boolean>`. Naslov je obavezan, opis je po zadanom skriven, a gumbi po zadanom prikazuju „Potvrdi" i „Odustani".
- Sav se tekst prikazuje kao običan tekst. Pri otvaranju fokus je na gumbu za odustajanje; tipkom Tab prebacuje se fokus između gumba, a Enterom ili razmaknicom izvršava se trenutačna radnja.
- Svaki se poziv zasebno čeka. Ako se prozori otvaraju jedan preko drugog, Esc otkazuje samo najviši prozor.

## Ažuriranje teksta i prijevremeno zatvaranje

```js
const [result, init, close] = confirmOpen('Brisanje tokena?')
init('Brisanje tokena?', 'Nakon brisanja nije ga moguće vratiti.', 'Briši', 'Zadrži')
```

- U `$i18n` povratnoj funkciji stranice pozovite `init(title, detail?, accept?, cancel?)` kako biste ažurirali tekst na mjestu i zadržali fokus. Zadani tekst gumba ažurira se prema jeziku.
- Prilikom uništavanja stranice pozovite `close()` da otkazujete samo ovu potvrdu; ponovni pozivi nemaju učinka. Vrijednost vraćena putem `await result` jednaka je vrijednosti vraćenoj putem `await Confirm(...)`.
- Prilikom prilagodbe rasporeda pomoću [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` vraća `[init, unmount]`. Klik na gumb poziva `done(true)` ili `done(false)`, a vanjski sloj upravlja zatvaranjem i uništavanjem.
