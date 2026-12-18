# Višestupanjski binarni CAPTCHA za odabir točke

Komponenta za provjeru klikom na temelju binarnog kodnog protokola `@i18n.site/icode`, s ugrađenim dohvaćanjem izazova putem `POST /captcha`, osvježavanjem na mjestu u slučaju neuspjeha, stvarnosnim prebacivanjem između više jezika i FIFO serijskim redom iskačnih prozora, prilagođena middlewareu za provjeru na poslužitelju okvira `hix` i aktivnoj provjeri `reqCap`.

- Montaža: `Captcha(dom, onSubmit, opt_li?)` vraća funkciju za rastavljanje. PUT zahtjevom na `CAP_PATH` (zadano `/captcha`) dohvaća se okvir `Challenge`; nakon završetka klika kodira se `(Seed, Vec<(u16, u16)>)` i poziva `onSubmit(frame, signal)`: ako se vrati `Uint8Array`, izazov se osvježava na mjestu; ako se vrati `false`, izazov se ponovno dohvaća; ako se vrati `true` ili `undefined`, prelazi se u dovršeno stanje i pokreće `CAP_DONE`
- Iskačni prozor: `captchaOpen(onSubmit, opt_li?)` pokreće provjeru u staklenom iskačnom prozoru i proslijeđuje `onSubmit`; po dovršetku vraća `true`, a zatvaranje prozora ili prekidanje vanjskim `CAP_SIGNAL` vraća `undefined`
- Integracija: `captchaSolver(opt_li?)` vraća `[handler, abort]`, FIFO serijski procesor iskačnih prozora; `captchaSolve` zadani je primjerak i može se izravno proslijediti u `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Pri konkurentnom pokretanju više zahtjeva za provjeru, iskačni prozori otvaraju se redom prema principu „tko prvi, prvi se opslužuje"; ako se čekajući poziv u redu prekine putem `AbortSignal`, odmah se izlazi bez prekida trenutačnog iskačnog prozora, dok prekidanje aktivnog poziva ili zatvaranje prozora prebacuje na sljedeći čekajući poziv
- Kodiranje i dekodiranje: `js/codec.js` ponovno koristi izvoz `challengeDecode` i `clickEncode` iz `@i18n.site/icode`, pri čemu se koordinate izravno prenose kao niz brojeva

## Konstante opcija (`[[ključ, vrijednost], ...]`)

- `CAP_PATH`: Putanja ili adresa `POST` zahtjeva za dohvaćanje okvira izazova, zadano `/captcha`
- `CAP_CHALLENGE`: Opcioni unaprijed učitani binarni okvir izazova tipa `Uint8Array`; u slučaju neuspjeha parsiranja automatski se vraća na `CAP_PATH`
- `CAP_DOM`: Opcioni čvor spremnika za montažu iskačnog prozora
- `CAP_SIGNAL`: Opcioni `AbortSignal`; pri prekidanju zatvara iskačni prozor i otkazuje zahtjev u tijeku
- `CAP_DONE`: Opcioni povratni poziv za dovršetak, koji se pokreće nakon završetka prikaza stanja uspješnosti
- `SOLVER_FN` / `SOLVER_ABORT`: Konstante indeksa tupla koju vraća `captchaSolver()`
