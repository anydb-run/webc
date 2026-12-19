# Eenvormige knoppesisteem vir vloeibare glas

Gebaseer op `Lg`-ontwerptokens, bied dit eenvormige standaardknoppies, hoofaksieknoppies, waarskuwingknoppies, ronde hulpmiddelknoppies en inline-ikoonknoppies.

## Aankoppelingspunte

Voer `./ui/Btn/_.js` in die komponent se invoerpunt in. Knoppiegebeurtenisse word deur die aanroeper gekoppel. Stel `button.disabled = true` wanneer die versoek begin, en herstel dit na voltooiing volgens die sakestatus. Hou dit gedeaktiveer terwyl die aftelling van die verifikasiekode nog aangaan. Icoonknoppies moet ’n leesbare etiket hê.

## Gebruikvoorbeelde

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Verduideliking van stylklasse

- `.Btn`: Gewone glaskapselknoppie, ondersteun die wysigers `.Main` (hoofblou), `.Err` (waarskuwingrooi) en `.Pill` (afgeronde vloeibare-glas-pil)
- `.Btn.Add` vertoon ’n plusteken voor die teks, waarvan die kleur saam met die tekskleur verander; dit bly sigbaar by aanwys en druk. Dit kan met `.Main` en `.LgBtn` gekombineer word.
- `.Btn.Multiline`: Lang teks word outomaties na die volgende reël oorgeskakel en die knoppie se hoogte pas by die inhoud. Geskik vir parallelle bediening op smal skerms.
- `.BtnC`: `44x44px` ronde zweefhulpmiddelknoppie, ondersteun `.Sm` (`28x28px` kompakte ronde knoppie), met ingeboude `.Ico`-ikoonaanhouding
- `.BtnP`: Deel dieselfde glas-kapsulebasis as `.BtnC` vir teks-pilknoppies (`44px` hoog, met aanpasbare breedte), waar `.A` die huidige item aandui (met ingepikte skaduwee)
- `.BtnIco`: `32x32px` inline-ikoonknoppie (outomatiese drukbeskerming)
