# Hõljuva kihi laiendamine käivituspulbi lähedal ja sulgemise ajastuse haldamine

Kavandatud komponentide Select, SelectSearch, DropMenu ja InputDate korduvkasutamiseks. Koos Lg komponendi LgPanel stiiliga tagab ühtse raami, ümarnurki, tausta ja varju. Hõljuv kiht kasutab brauseri ülemist kihti, et vältida keritava konteineri poolt lõikamist. Kutsuja vastutab sisu, rolli, käivitussündmuse ja avamisel fookuse eest.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` sisaldab käivituspulbi `trigger` ja hõljuva kihi `menu`. Neljandal parameetril saab määrata positsioneerimise elemendi; vaikimisi kasutatakse pulti.
- Viies parameeter `fit(menu, width, height)` kohandab võrgustiku suurust välise rea laiuse ja saadaoleva kõrguse järgi, eelistades kuvamist üleval.
- `isOpen()` pärib oleku. Käivituselemendi `aria-expanded` näitab laiendatud olekut; hõljuva kihi stiili saab valida selektoriga `:popover-open`. `position()` positsioneerib uuesti pärast sisu muutumist.
- `close()` tõmbab kihi kokku; `dismiss()` tagastab fookuse ka pultile. Klaviatuuri klahv Esc toimib samamoodi nagu `dismiss()`. Kihist väljas klõpsamine, fookuse lahkumine, välise ala kerimine või akna suuruse muutmine tõmbavad kihi kokku.
- `unmount()` tõmbab kihi kokku ja puhastab kuulajad; sõlme eemaldab kutsuja.
