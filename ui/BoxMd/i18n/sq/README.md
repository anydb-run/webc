# Leximi i Markdown-it në një dritare pop-up

Ekshekutoni `webc add BoxMd` për të shfaqur marrëveshjet me përdoruesit, dokumentacionin e ndihmës dhe faqet me udhëzime. Gjatë thirrjes, përcillni adresën e skedarit Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` ripërdor [Box](https://webc.site/zh/ui/Box) dhe [Md](https://webc.site/zh/ui/Md). Si parazgjedhje montohet në nyjen rrënjë të faqes; kur mbyllet, rikthehet fokusi i mëparshëm dhe `await BoxMd(url)` kthen `false`. Dritarja pop-up shërben vetëm për lexim; mbyllja e saj nuk regjistron miratimin.

- Përbërësi përdor kërkesën `GET` për adresën e dokumentit; kur serveri përgjigjet me sukses, kthen drejtpërdrejt tekstin Markdown. Përbërësi e lexon trupin përmes `Response.text()`; në rast problemeje me rrjetin ose përgjigjesh jo-2xx, shfaqet butoni i ripërpjekjes.
- `$LANG` në adresë zëvendësohet me gjuhën aktuale, p.sh. `/legal/zh/terms.md`. Kur ndryshohet gjuha brenda dritares pop-up, dokumenti rimbarkohet dhe kërkesa e vjetër ndërpritet.
- Titulli i nivelit të parë në rreshtin e parë të dokumentit shfaqet mbi trupin e tekstit. Lidhjet relative dhe imazhet bazohen në direktorinë e dokumentit.
- Dritarja pop-up zë jo më shumë se 76% të lartësisë së dritares së shikimit, ndërsa zona e rrjedhjes së tekstit zë jo më shumë se 68%. Dokumentet e shkurtra përshtaten sipas përmbajtjes; dokumentet e gjata rrjedhin përmes shiritit virtual të rrjedhjes të [Scroll](https://webc.site/zh/ui/Scroll), duke mbështetur tërheqjen, rrotën e miut dhe prekje.
- Kur hapet dritarja pop-up, shfaqet menjëherë [Load](https://webc.site/zh/ui/Load), ndërkohë që kërkohet dokumenti dhe ngarkohen sipas nevojës përbërësit e renderimit dhe rrjedhjes. Në dështim të ngarkimit, mund të ripërprihet. Butoni `Esc` mbyll vetëm dritaren pop-up më të sipërme. Për mbyllje manuale, përdorni eksportin e emërtuar `mdDialog(url, dom?)`, i cili kthen `[result, close]`. Thirrni `close()` për të mbyllur dritaren pop-up dhe përdorni `await result` për të pritur përfundimin e saj.
