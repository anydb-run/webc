# Višejezični 3D tekst

Prijevod i znak teksta istovremeno se crtaju konturom; prvo se na nacrt nanose dijagonalne linije, podižu se niže razmaknice i viša gornja prazna struktura, a zatim se od dolje prema gore unosi puna boja. Kad se spaja, nacrt bledi, dijagonale se pojavljuju samo unutar poteza nacrta, a šupljine slova ostaju prozirne. Preglednik je zadužen za fontove, ligature i prelamanje redaka; kod višerednog teksta visina podizanja ograničava se gornjim rubom stvarnih glifova.

Pored [3D znaka](../../../Word3d/i18n/zh/README.md) dovoljno je postaviti `.Brief` koji sadrži samo tekst. Pri samostalnoj upotrebi domaćin osigurava uređaj, [parametre znaka](../../../wgpu/draft/letter.js) i petlju okvira.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Prije inicijalizacije u `pose` upišite tri boje gradijenta i boju bočnih zidova. Svaki okvir ažurirajte parametre i pozovite `draw(progress, force)`; napredak pisanja kreće od 0 do 1. Promjene veličine, fonta i prijevoda probuđuju domaćina na ponovno raspoređivanje.
- Nakon predaje platna preuzmite izvorni čvor teksta, bez potrebe za prekrivanjem drugim slojem. Pozovite `hide()` kada domaćin nije vidljiv ili za smanjenje dinamičkih efekata, a pri ukidanju pozovite `dispose()`. Prazna poruka, sadržaj s više čvorova te okruženja u kojima se ne može stvoriti platno koriste izvorno raspoređivanje.
- [Kineski crtac](../../js/han.js) kontrolira samo redoslijed pojave. Svaki par heksadecimalnih znamenki redom označava x i y koordinatu, a razmak označava podizanje pera. Nepodešeni znakovi razvijaju se duž glifa u čitačkom redoslijedu; ligature i kombinirajući znakovi zadržavaju raspored cijelog retka.
