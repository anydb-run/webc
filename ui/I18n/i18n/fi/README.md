# Kieleen vaihtamisen nappi ja virtuaaliskrollauksen valintaikkuna

Yhdistää `@i18n.site/lang`-kielilistan `Box`in ja `Scroll`in kanssa ja tarjoaa päivityksettömän kielenvaihtokokemuksen.

Kun nappia napsautetaan, ensin näkyviin tulee `Load`, minkä jälkeen kieliluettelo ja vierityskomponentti ladataan. Odottamisen aikana ikkunan voi sulkea ja latausvirheen sattuessa voi yrittää uudelleen ponnahdusikkunassa.

## Integroinnin avainkohdat

Mukautetun sovelluksen käynnistyskohdassa tuodaan ja kutsutaan ensin `ui/$i18n/_.js`-tiedostosta `init(lang_li, from_lang, initial)`. `I18n(dom)` käyttää oletuksena ajonaikaista kielilistaa. `code_li`-parametrilla voidaan rajoittaa valikoimaa. Kun kieli valitaan, komponentti kutsuu ensin `setLang(code)`-metodia ja suorittaa sen jälkeen halutun `onPick(code)`-funktion. Tässä kohtaa voi esimerkiksi päivittää osoitteen.

## Käyttöesimerkki

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Rajapintakuvaus

- Oletusviennä `I18n(dom, code_li, pop_dom, onPick)`: kiinnittää kielikuvakkeen napin ja palauttaa `unmount()`
- Nimetty vientifunktio `i18nOpen(pop_dom, code_li, onPick, onClose)` näyttää suoraan kielivalintaikkunan ja palauttaa suljentoiminnon. Esimerkiksi `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
