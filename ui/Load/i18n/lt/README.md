# Grynojo CSS krovimo animacija

Pakanka atskirai įtraukti `Load`, kad būtų rodoma žiedinė įkrovimo animacija. Jei puslapyje jau įtrauktas `Lg`, perimamos jo spalvos ir stiklinis fonas; žiedo spalvą taip pat galima nustatyti per `--c-load`. Komponentas automatiškai prisitaiko prie sistemos nustatymų, mažinančių dinamines animacijas, ir veikia net be JS laiko vykdymo aplinkos.

## Svarbiausi integravimo aspektai

Įdėkite `Load` mazgą į laukiančią sritį; pradėjus užklausą nustatykite konteineriui `aria-busy`, o baigus – pašalinkite indikatorių ir atstatykite būseną. Mygtuke naudokite `Load Sm` ir kartu nustatykite natyvį `disabled`; atkūrimo momentą valdo kviečianti pusė.

## Naudojimo pavyzdys

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stiliaus klasių aprašymas

- `.Load`: numatytasis `24x24px` žiedinis krovimo indikatorius
- `.Load.Sm`: kompaktiškas `16x16px` įterptinis arba mygtuko dydžio indikatorius
- `.Load.Big`: ryškus `36x36px` krovimo indikatorius
- `.LoadBox` rodo įkrovimo animaciją turinio srityje, centre; numatytasis minimalus aukštis – `120px`.
- `.LoadBox.LoadFloat` rodo įkrovimo animaciją langelio viduryje; tinka etapui, kai pop-up kodas dar neatsisiųstas ir puslapyje dar nėra pop-up konteinerio. Ji neužblokuoja paspaudimų.
