# Saumaton silkkinen pehmeävalon kangastausta

Tarjoaa koko sivustolle yhtenäisen vaaleanharmaan silkkinen pehmeävalon kangastaustan ja perustyyliasetusten nollauksen. Luokan `.Bg` avulla sitä voi käyttää uudelleen erillisissä kangasastioissa.

## Liittäminen – keskeiset kohdat

Sovelluksen käynnistyspisteessä importoi kerran `import './ui/Bg/_.js'`, jolloin koko sivun taustat ja fontit asettuvat. Paikallisissa säiliöissä käytetään luokkaa `Bg`. Kiinnityskutsuja tai irtisanaisuuskahvoja ei ole.

## Käyttöesimerkki

```js
const canvas = $div('Bg')
```

## Tyyliohjeet

- Aseta `@layer base`-kerroksessa yhdessä `html, :host`-valitsijoille globaali sans-serif-muuttuva fontti `t`, sulava vieritys ja fontin hienosäätö, jotta komponenttien paikallista spesifisyyttä ei ylitetä
- Aseta automaattisesti `html, body`-elementeille kiinteä näkymän taustakuva `svg/bg.svg` ja päämusteväri `var(--c-ink, #111)`
- Määritä `code, kbd, samp, pre`-elementeille sekä `.Mono`-tyyliluokalle (mukaan lukien `.Mono > input` / `.Mono > textarea`) yhdessä monilevyinen fontti `c` ja ota lomakeelementeille käyttöön `font-family: inherit`
- Tyyliklassia `.Bg` voidaan käyttää suoraan paikallisten lohkojen taustatäytteenä
