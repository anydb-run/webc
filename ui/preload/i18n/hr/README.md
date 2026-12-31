# Predvarčavanje modula

`preload(loader)` vraća `[load, peek]`. Učitavanje započinje tek pri prvom pozivu `load()`, a istodobni pozivi za isti modul dijele isti Promise. Nakon neuspjeha sljedeći poziv ponovno pokreće učitavanje. `peek()` sinkrono vraća već učitani modul, a ako učitavanje još nije dovršeno, vraća `undefined`.

`onIntent(button, load)` predvarčava modul kada pokazivač prijeđe nad gumb, gumb se pritisne ili se fokusira tipkovnicom te vraća funkciju za uklanjanje slušatelja. Preporučuje se predvarčavanje samo modula, a poslovne podatke zahtijevati tek nakon korisnikova klika te prikazati čekanje i pokušaj ponavljanja pomoću `lazyView` ili `lazyDialog`.

## Parametri i izvozi

- `loadCached(loader)` vraća funkciju za učitavanje. Prvo pozivanje i konkurentna pozivanja dijele isti objekt Promise; nakon uspješnog učitavanja sinkrono se vraća pohranjena vrijednost, a u slučaju neuspjeha pokušaj se može ponoviti. Pogodno za scenarije u kojima je potrebno sinkrono montirati već učitane komponente.
- `loadOnce(loader)` vraća samo funkciju za učitavanje i prikladan je za gumbe i iskačuće prozore kojima nije potrebno sinkrono čitanje rezultata. Istodobni pozivi dijele isti Promise, a nakon neuspjeha učitavanje se može ponoviti.
- `preload(loader)`: `loader()` vraća Promise ili rezultat uvoza modula koji se može čekati. `load()` vraća zajednički Promise za učitavanje; u slučaju neuspjeha predmemorija se briše kako bi se sljedeći pokušaj mogao ponoviti, a `peek()` vraća modul čije je učitavanje dovršeno.
- `onIntent(el, load)`: sluša događaje `pointerenter`, `pointerdown` i `focus` na `el` te poziva `load()`, vraćajući funkciju za uklanjanje slušatelja. Pri aktiviranju događaja pogreške učitavanja zanemaruju se, a `load()` se i dalje može ponovno pozvati radi službenog učitavanja i obrade pogreške.
