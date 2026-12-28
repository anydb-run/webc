# Naasumata siidise pehme läikega lõuendi taust

Tagab kogu saidile ühtlase helehall-valge siidise pehme läikega tausta ja põhivorminduse lähtestamise; `.Bg` kaudu saab seda taaskasutada eraldi lõuendikonteinerites.

## Liitumise põhipunktid

Rakenduse sisenevas punktis impordi üks kord `import './ui/Bg/_.js'` – sellega rakendatakse kogu lehe taust ja fontireeglid. Lokaalsetes konteinerites kasuta `Bg` klassi. Paigaldamise tagasisidefunktsiooni ega unmount-käepidet ei ole.

## Kasutusnäide

```js
const canvas = $div('Bg')
```

## Stiilide selgitus

- Seadistage ühtlaselt kihtis `@layer base` `html, :host` jaoks üleilmne sans-serif'i muutuv font `t`, sujuv kerimine ja fontide peenreguleerimine, vältides komponentide kohaliku prioriteedi ülikirjutamist
- Seadistage automaatselt `html, body` jaoks fikseeritud vaatevälja taust `svg/bg.svg` ja peamine tindivärv `var(--c-ink, #111)`
- Konfigureerige ühtlaselt elementidele `code, kbd, samp, pre` ja tööriistaklassile `.Mono` (sealhulgas `.Mono > input` / `.Mono > textarea`) monospaatsed font `c` ning lubage vormielementidele `font-family: inherit`
- Stiiliklassi `.Bg` saab otse kohaliku ploki taustatäitena kasutada
