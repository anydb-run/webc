# Unueca butona sistemo de likva vitro

Surbaze de la dezajnaj jetonoj `Lg`, provizante butonojn de unueca speco: normajn butonojn, ĉefajn agobutonojn, avertajn butonojn, rondajn ilbutonojn kaj enliniajn ikonbutonojn.

## Ĉefaj punktoj de aliro

Importu `./ui/Btn/_.js` en la enirejo de la komponento. La vokanto ligas la eventojn de la butono. Kiam la peto estas sendata, metu `button.disabled = true`; post ĝia fino, restarigu laŭ la stato de la aplikaĵo. Dum la kontraŭtempado de la kontrolkodo daŭras, la butono restu neakiva. Ikonbutonoj devas havi legeblan etikedon.

## Ekzemploj de uzo

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Klarigoj pri stilklasoj

- `.Btn`：Norma vitra kapsulbutono, kiu subtenas la modifilojn `.Main`（ĉefa bluo）、`.Err`（averta ruĝo）kaj `.Pill`（rondika likv-vitra pilolo）
- `.Btn.Add` montras plus-signon antaŭ la teksto, kies koloro ŝanĝiĝas laŭ la tekstokoloro; ĝi restas videbla dum surmeto kaj premado. Estas kombinebla kun `.Main` kaj `.LgBtn`.
- `.Btn.Multiline`: longa teksto aŭtomate linioĉesas, la butono altiĝas laŭ la enhavo; taŭga por flank-flankaj operacioj sur mallarĝaj ekranoj.
- `.BtnC`：`44x44px` ronda flua ilbutono, kiu subtenas `.Sm`（`28x28px` kompaktan ronden butonon），kun enkonstruita `.Ico`-ikon-loktenilo
- `.BtnP`：Tekstaj pilolaj butonoj，kiuj kunhavas la saman vitran kapsulan bazon kun `.BtnC`（`44px` alta、kun adaptiĝanta larĝo），`.A` indikas la aktualan elementon（enŝatita ombro）
- `.BtnIco`：`32x32px` enlinia ikonbutono（aŭtomate kontraŭas kunpremiĝon）
