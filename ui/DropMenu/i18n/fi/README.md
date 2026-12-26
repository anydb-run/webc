# Toimintopudotusvalikko

Avaa toiminnot kolmionmuotoisella painikkeella. Valikko näkyy selaimen ylimmässä kerroksessa. Sen voi sijoittaa ponnahdusikkunaan tai vieritettävään luetteloon. Valikko sulkeutuu automaattisesti, kun napsautetaan valikon ulkopuolella tai vieritetään luetteloa.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Lisää toimintoja', ['Nimeä uudelleen', 'Luo kopio'])
```

- `DropMenu` soveltuu tekstipohjaisiin toimiin. Yhdessä kohdassa kuvake ja teksti ovat yhdessä keskittyneinä. Monen kohdan valikon leveys määräytyy pisimmän rivin mukaan, ja teksti on vasemmalle tasattu.
- Jokainen valikkokohta on muodossa `[toimintosidonta, kuvaketyyliluokka?]`. Tyyliluokkaa luovutettaessa kuvake voidaan määrittää muodon `.luokka > .Ico` kautta.
- Kolmas parametri on käynnistyspainikkeen tyyliluokka. `DropMenu` käyttää oletuksena `BtnIco`-tyyliä.
- `$i18n`-toimintosidonnassa kutsutaan `init(valikkonimi, valikkotekstien luettelo)` kielen vaihtamiseksi. Painike ja valikko käyttävät samaa saavutettavuusnimeä, eikä ilmapallo-ohjetta näytetä kohdistettaessa.
- Ylös- tai alasnuoli avaa valikon tai siirtää kohdistinta, Enter suorittaa toiminnon ja Esc sulkee valikon sekä palauttaa kohdistimen käynnistyspainikkeelle.
- Kutsu `unmount()` komponentin ja kuuntelijoiden poistamiseksi.

## Liitäntäohjeet

Toimita ensin jokaisen kohdan napsautustoimintosidonta, aseta sitten painikkeen ja valikkokohtien nimet samassa järjestyksessä `init(trigger, label_li)`-kutsulla. Kun vaihdetaan vain kieltä, riittää, että tunnisteet määritetään uudelleen. Poistettaessa kutsutaan `unmount()`.

## Parametrit ja exportit

- Oletusexportti on `DropMenu(dom, item_li, cls = 'BtnIco')`, ja se palauttaa `[init, unmount]`. Jokainen kohta on muodossa `[pick, iconClass?]`, ja `cls` on käynnistyspainikkeen tyyliluokka.
- Nimetty exportti on `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, ja se palauttaa `[init, buttons, unmount]`. `panel_cls` lisää paneeliluokan, `fit(menu, width, height)` säätää ponnahduskerroksen asettelun ja `nextRow(buttons, index, delta)` käsittelee monirivisen ruudukon nuolinäppäinliikkeet.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` vastaanottaa jo luodut valikkosolmut ja palauttaa `[init, unmount]`. Valinnan jälkeen valikko suljetaan ensin ja kutsutaan sitten `onPick(index)`; linkin natiivi siirtyminen säilyy. Ulkoihin viittaavissa linkkivalikoissa voi käyttää [LinkMenua](https://webc.site/zh/ui/LinkMenu) suoraan.

Kuvakepaneelissa käytetään [DropGrid](https://webc.site/zh/ui/DropGrid), automaattisessa painikkeiden käärimisessä [DropBar](https://webc.site/zh/ui/DropBar) ja nykyisen kohdan merkitsemisessä [DropChoice](https://webc.site/zh/ui/DropChoice).
