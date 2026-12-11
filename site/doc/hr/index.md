# WebC

Minimalističke funkcionalne Web-komponente, višeznačno kompajliranje bez troškova tijekom izvršavanja te mehanizam za statički HTML i dinamičke izolirane otoke.

## Ključni dizajn

- Nulta sprega s okvirom tijekom izvršavanja: komponente izlažu isključivo čiste funkcije `(dom, ...args) => unmount` te izravno upravljaju izvornim DOM-om putem sitno zrnastih `$` primitiva
- `$i18n` makro na razini kompajliranja: tijekom izgradnje višeznačni tekstovi izravno se kompajliraju u numeričke utora i jezične pakete s fragmentima po potrebi, bez dodatnog opterećenja od raspršenih zatvorenih funkcija
- Lanac distribucije bez ovisnosti: `webc dl` i `webc pub` generiraju izvorni kod komponenti koje nije potrebno instalirati putem npm-a, a koje se mogu izravno uvesti putem ESM URL-a u pregledniku ili lokalno kopirati i koristiti
- Prvenstvo statičnosti, dinamički izolirani otoci (SSG + Islands): ključna dokumentacija, navigacija, katalog komponenti i formule u obliku MathML-a izravno se izrađuju kao potpuni semantički HTML tijekom izgradnje, dok pretraživanje, prebacivanje jezika, kopiranje koda i izolirani okvir komponenti postupno se nadgrađuju pomoću laganih izoliranih otoka

> [!TIP]
> Pokretanjem `bun dev` u terminalu možete u stvarnom vremenu pregledavati ovu stranicu na `http://127.0.0.1:3000`, uz podršku za vruće ažuriranje datoteka `.md`, `.pug` i `.nt`.

## Brzi start

```sh
bun dev
bun site --ext .html --preview
```
