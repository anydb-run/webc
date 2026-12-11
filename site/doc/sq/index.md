# WebC

Komponente web funksionale minimaliste, shumëgjuhësi në kohë kompilimi pa kosto ekzekutimi, si dhe motor i grupeve stacionesh me HTML statik + ishuj dinamike.

## Dizajni bërthamor

- Pa lidhje me framework në kohë ekzekutimi: komponentët eksportojnë vetëm funksione të pastëra `(dom, ...args) => unmount`, duke e shtyrë DOM-in natyror direkt përmes primetivëve imëgranularë `$`
- Makro `$i18n` në kohë kompilimi: gjatë ndërtimit, tekset shumëgjuhësore kompilojnë direkt si sllota numërike dhe paketa gjuhësisore të copura sipas kërkesës me mbajtje minimale mbylljesh të shpërndara
- Zinxhir shpërndarjeje pa varësi: `webc dl` dhe `webc pub` gjenerojnë burime komponentësh pa nevojë për instalim npm, të gatshme për import direkt në shfletues përmjet URL ESM ose për kopjim lokal
- Statik-përparësor, ishuj dinamike (SSG + Islands): dokumentet kryesore, navigimi, katalogu i komponentëve dhe formulat MathML gjenerohen si HTML semantik plotë gjatë ndërtimit; kërkimi, ndërrimi i gjuhës, kopjimi i kodit dhe sandbox-i i komponentëve forcohen progresisht nga ishuj të lehtë

> [!TIP]
> Ekshekutoni `bun dev` në terminal për parapikim në kohë reale të këtij stacioni në `http://127.0.0.1:3000`, me përditësime të nxehta për `.md`, `.pug`, `.nt`.

## Nisje e shpejtë

```sh
bun dev
bun site --ext .html --preview
```
