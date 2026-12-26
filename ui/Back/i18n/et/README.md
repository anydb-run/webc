# Ümmargune hägustatud klaasist tagasi-nupp

Ümmargune hägustatud klaasist tagasi-nupp, mis vastab globaalsete tööriistanuppude spetsifikatsioonile ning toetab linkidele ümbersuunamist ja kohandatavat klõpsukäsitlust.

## Integreerimise põhipunktid

Lingil piisab edastada `Back(dom, href)`. Marsruudu kasutamisel edastage lisaks `onTap(event)` – komponent takistab lingi vaikimisi ümbersuunamist ja tagasisideotsus määrab sihtkoha. Puhtalt nupu puhul kasutage tühja aadressi. Navigatsiooni eemaldamisel kutsuge tagastatud lahtiseadistamise funktsiooni.

## Kasutusnäide

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameetrid ja tagastusväärtused

- `dom`: host-sõlm, kuhu komponent paigaldatakse
- `href`: ümbersuunamise lingi aadress, vaikimisi `'/'`; tühja stringi korral kuvatakse klõpsatav nupp
- `onTap(e)`: valikuline klõpsu-tagasihelistus
- Tagastusväärtus: `unmount()` puhastusfunktsioon, mis eemaldab sõlme ning vabastab sündmused ja keele tellimused
