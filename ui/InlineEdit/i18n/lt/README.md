# Redaguoti vieną eilutę vietoje

Tinka trumpiems tekstams, pavyzdžiui, naudotojo vardams ar slapyvardžiams. Spustelėkite pieštuką arba dukart spustelėkite esamą vertę – įvesties laukas pakeis rodomąją eilutę ir pažymės pradinį tekstą. Spauskite Enter arba varnelę norėdami išsaugoti, o Esc arba kryžėlį – norėdami atšaukti. Perkėlus fokusą, juodraštis išlieka.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Naudotojo vardas', 'Šis naudotojo vardas jau užimtas')
```

- `rename(value)` gauna tekstą, iš kurio pašalinti tarpai pradžios ir pabaigoje. Sėkmingai išsaugojus grąžinama `1`, atmetus – `0`, o tinklo klaida tiesiogiai išmetama. Palaikomas asinchroninis grąžinimas.
- Tuščio turinio pateikti negalima. Jei turinys nepasikeitė, laukas tiesiog uždaromas. Nepavykus išsaugoti, įvestas tekstas lieka, todėl pakeitus galima bandyti iš naujo. Pasirenkama funkcija `onSaved(value)` iškviečiama tik tada, kai pakeitimai sėkmingai įgyvendinami.
- Paskutinis parametras yra natūraliojo įvesties lauko `autocomplete` reikšmė; pagal nutylėjimą – `off`.
- `init(title, invalid?)` atnaujina žymę ir atmetimo pranešimą. Keičiant kalbą funkciją galima iškvietti dar kartą; esama įvestis išlieka nepakitusi.
- Išorinis mygtukas gali iškvietyti `start()` norimas pradėti redagavimą. Paliekant puslapį reikia iškvieti `unmount()`.

Kai keli įvesties laukai siunčiami kartu, naudojant [EditRow](https://webc.site/zh/ui/EditRow) metodą `editForm` formą galima pritvirtinti atskirame puslapyje.
