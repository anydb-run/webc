# Pozadina bez šavova – svileni mekosvjetlosni platno

Osigurava ujednačenu svijetlosivobijelu svileni mekosvjetlosnu pozadinu i osnovni tipografski reset za cijelo mjesto; ponovno upotrebljiva putem `.Bg` za samostalne kontejnere platna.

## Ključne točke integracije

U ulaznoj točki aplikacije uvezite `import './ui/Bg/_.js'` jednom kako biste primijenili pravila pozadine i fonta za cijelu stranicu. Za lokalne kontejnere upotrijebite klasu `Bg`. Ne postoji povratni poziv za montažu niti rukohvat za demontažu.

## Primjer uporabe

```js
const canvas = $div('Bg')
```

## Opis stilova

- U `@layer base` jedinstveno postavite globalni bezserifski varijabilni font `t` za `html, :host`, glatko pomicanje i fino podešavanje fonta, izbjegavajući prekrivanje lokalnih prioriteta komponenti
- Automatski postavite fiksnu pozadinu prikaza `svg/bg.svg` za `html, body` te glavnu crnu boju `var(--c-ink, #111)`
- Za `code, kbd, samp, pre` i alatnu klasu `.Mono` (uključujući `.Mono > input` / `.Mono > textarea`) jedinstveno konfigurirajte monospacijski font `c`, te za kontrolne elemente obrasca uključite `font-family: inherit`
- Klasa `.Bg` može se izravno koristiti za popunjavanje pozadine lokalnih sekcija
