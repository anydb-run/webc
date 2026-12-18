# WebC

Osagai web funtzional minimalistak, exekuzio-denborako kostu zereko konpilazio-faseko multilohizkuntzia eta HTML estatikoak + uharte dinamikoen gune-multzoko motorra.

## Diseinu nagusia

- Exekuzio-denborako markoarekiko loturarik gabea: osagaiak funtzio hutsak soilik esportatzen dituzte, `(dom, ...args) => unmount`, eta `$` primitibo finak bidez DOM jatorria zuzenean gidatzen dute.
- Konpilazio-faseko `$i18n` makroa: eraikuntza-fasean, hizkuntza anitzeko testuak zenbakizko slotetan eta itxera banakakoen kostu minimoko behar-beharako atalekatutako hizkuntza-paketeetan zuzenean konpilatzen dira.
- Dependentziarik gabeko banaketa-katea: `webc dl` eta `webc pub` komandoek osagai-iturburu-kodea sortzen dute, npm instalaziorik gabe nabigatzailean ESM URL bidez zuzenean inportatu edo lokal kopiatu eta erabili daitekeena.
- Estatikoa lehentasunez, uharte dinamikoak (SSG + Islands): dokumentazio nagusia, nabigazioa, osagai-katalogoa eta formula matematikoak (MathML) eraikuntza-fasean HTML semantiko osoa gisa zuzenean ateratzen dira, eta bilaketa, hizkuntza-aldaketa, kodea kopiatzea eta osagaien sandboxak uharte arinen bidez mailakako hobekuntza lortzen dute.

> [!TIP]
> Exekutatu `bun dev` terminalean, eta gune hau `http://127.0.0.1:3000` helbidean erreal-tan aurreikusi dezakezu; `.md`, `.pug` eta `.nt` fitxategien berreskuratze-bizkorra onartzen du.

## Azkar hasteko

```sh
bun dev
bun site --ext .html --preview
```
