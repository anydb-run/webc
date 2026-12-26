# Počakajte na potrditev uporabnika, preden izvedete operacijo

Primerljivo za posodobitev žetona, brisanje zapiskov in druge operacije, ki zahtevajo ponovno potrditev. Klik potrditve vrne `true`, preklic, pritisk na Esc, klik preklopa ali spodnjega gumba za zaprtje pa vrne `false`. Ko se pojavec zapre in se prvotni fokus obnovi, klicatelj odloči, ali bo poslal zahtevo.

```js
if (await Confirm('Posodobiti žeton?')) await refresh()
```

## Poimenujte gumbe glede na operacijo

```js
const accepted = await Confirm(
  'Izbrisati žeton?',
  'Po izbrisu ga ni mogoče obnoviti, povezane aplikacije pa bodo izgubile dostop.',
  'Izbriši žeton',
  'Obdrži'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` vrne `Promise<boolean>`. Naslov je obvezen, pojasnilo je privzeto skrito, gumbi pa privzeto prikazujeta »Potrdi« in »Prekliči«.
- Vse besedila se prikazujejo kot čisto besedilo. Ob odprtju je fokus na gumbu Prekliči; s tipko Tab preklopite med gumbi, z Enter ali preslednico pa izvedete trenutno operacijo.
- Vsak klic čaka neodvisno. Ko so pojavci odprti eden nad drugim, Esc preklice le najvišjega.

## Posodobite besedilo in predčasno zaprite

```js
const [result, init, close] = confirmOpen('Izbrisati žeton?')
init('Izbrisati žeton?', 'Po izbrisu ga ni mogoče obnoviti.', 'Izbriši', 'Obdrži')
```

- V povratnem klicu `$i18n` strani pokličite `init(title, detail?, accept?, cancel?)`, da na mestu posodobite besedilo in ohranite fokus. Privzeto besedilo gumbov se posodobi glede na jezik.
- Ob odstranitvi strani pokličite `close()`, da prekličete le to potrditev; ponovni klici nimajo učinka. Vrednost, ki jo vrne `await result`, je enaka vrednosti `await Confirm(...)`.
- Če po meri določite postavitev [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` vrne `[init, unmount]`. Klik gumba pokliče `done(true)` ali `done(false)`; zunanja plast upravlja zaprtje in odstranitev.
