# Oota kasutaja kinnitust enne toimingu sooritamist

Kasutatakse toimingute puhul, mis vajavad korduskinnitust, näiteks värskendustokeni uuendamisel või salvestise kustutamisel. Kinnitamisel tagastatakse `true`, tühistamisel, Esc-klahvi vajutamisel, varikatusele või allolevale sulgemisnupule klõpsamisel aga `false`. Pärast hüpikakna sulgemist ja algse fookuse taastamist otsustab kutse esitaja, kas taotlus saata.

```js
if (await Confirm('Värskenda tokenit?')) await refresh()
```

## Nimeta nupud toimingute järgi

```js
const accepted = await Confirm(
  'Kustuta tokenit?',
  'Pärast kustutamist ei saa seda taastada ja sellega seotud rakendused kaotavad juurdepääsuõiguse.',
  'Kustuta tokenit',
  'Jäta alles'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` tagastab `Promise<boolean>`. Pealkiri on kohustuslik, selgitus on vaikimisi peidetud ning nuppudel kuvatakse vaikimisi tekstid „Kinnita" ja „Tühista".
- Kogu tekst kuvatakse puhttekstina. Avamisel asub fookus tühistusnupul; Tab-klahviga saab nuppude vahel liikuda ning Enter- või tühikuklahviga sooritada praegust toimingut.
- Iga kutse ootab iseseisvalt tulemust. Üksteise peale avatud akende korral tühistab Esc ainult kõige pealmise akna.

## Uuenda teksti ja sulge aegsasti

```js
const [result, init, close] = confirmOpen('Kustuta tokenit?')
init('Kustuta tokenit?', 'Pärast kustutamist ei saa seda taastada.', 'Kustuta', 'Jäta alles')
```

- Kutsu `init(title, detail?, accept?, cancel?)` lehe `$i18n` tagasisidefunktsioonis, et uuendada tekst kohapeal ja säilitada fookus. Nuppude vaikitekstid uuendatakse keele järgi automaatselt.
- Lehe vabastamisel kutsu `close()`, et tühistada ainult käesolev kinnitustehing; korduvad kutsed mõju ei avalda. `await result` tagastatud väärtus on sama, mis `await Confirm(...)`.
- Kohandatud [Box](https://webc.site/zh/ui/Box) paigutuse korral tagastab `confirmMount(card, done)` väärtuse `[init, unmount]`. Nupule klõpsamisel kutsutakse `done(true)` või `done(false)` ning sulgemisest ja vabastamisest hoolitseb ülemine kiht.
