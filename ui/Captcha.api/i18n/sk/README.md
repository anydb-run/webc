---
publish: false
---

# Binárne rozhranie leteckého CAPTCHA

V koreňovom priečine WebC spustíte lokálnu Bun službu príkazom `bun run captcha`. Demo a server zdieľajú ten istý Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Na získanie zadania sa odosiela POST požiadavka na `/captcha`. Odpoveď pozostáva postupne z 16-bytového čísla zadania, 2-bytovej dĺžky SVG, SVG a 4333 bytov herných údajov. Herné údaje tvoria 8-bytová pohybová semienka, 5-bytová počiatočná orientácia a 4320 bytov striedaných časticových údajov. Každé súdom má 288 častíc, každá častica je kódovaná tromi bytmi pre trojrozmernú polohu a jasnosť. Server podľa semienky uloženej k lístku prehráva krúženie, nepretržité zásahy a skoky; klient nemusí odosielať udalosti polohy ani teleportu.
- Overovanie odosiela požiadavku na `/captcha/verify` s číslom zadania, 2-bytovými operandmi, 4-bytovým popisovačom trajektórie, rámcovými operáciami a trajektóriou. Fixne 20 krokov za sekundu, najviac 500 krokov a 63 bodov trajektórie. 22-bytová hlavička plus operácie a trajektória; celý balík má najviac 837 bytov. Klient odosiela nekomprimované binárne telo požiadavky, ktoré musí obsahovať `Content-Length`. Najvyšší bit každej operácie označuje streľbu, zvyšných 7 bitov označuje polohu posuvného prehľadávača.
- Viacebytové celé čísla sú v little-endian poradí, typ správy je `application/octet-stream`. Ak je podporované gzip, odpoveď sa komprimuje. Úspešné overovanie vráti 204, neúspešné vráti 422. Ani jedno nemá telo odpovede. Zadanie sa opätovne získava až po kliknutí na opakované skúšanie. Každý lísto sa overí iba raz.
- Služba Bun nastaví `maxRequestBodySize` na 837. Overovací rout odmieta požiadavky bez dĺžky (411), požiadavky s prekračenou dĺžkou (413) a požiadavky s kódovaním obsahu (415). Wasm pred prehratím skontroluje počet krokov, trvanie a celkovú dĺžku.
- Server číta cez voliteľnú spätnú väzbu onTrace hodnotu { id, commands, trace, passed }. Demo ukladá tokeny v procese, nie sú prepojené s biznisovou reláciou.
