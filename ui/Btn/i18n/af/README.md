# Eenvormige knoppesisteem vir vloeibare glas

Gebaseer op `Lg`-ontwerptokens, bied dit eenvormige standaardknoppies, hoofaksieknoppies, waarskuwingknoppies, ronde hulpmiddelknoppies en inline-ikoonknoppies.

## Gebruikvoorbeelde

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Verduideliking van stylklasse

- `.Btn`: Gewone glaskapselknoppie, ondersteun die wysigers `.Main` (hoofblou), `.Err` (waarskuwingrooi) en `.Pill` (afgeronde vloeibare-glas-pil)
- `.BtnC`: `44x44px` ronde zweefhulpmiddelknoppie, ondersteun `.Sm` (`28x28px` kompakte ronde knoppie), met ingeboude `.Ico`-ikoonaanhouding
- `.BtnP`: Deel dieselfde glas-kapsulebasis as `.BtnC` vir teks-pilknoppies (`44px` hoog, met aanpasbare breedte), waar `.A` die huidige item aandui (met ingepikte skaduwee)
- `.BtnIco`: `32x32px` inline-ikoonknoppie (outomatiese drukbeskerming)
