# WebC

Minimaalsed funktsionaalsed veebikomponendid, nulli käitusajaga kulu kompilatsiooniaegne mitmekeelsus ning staatilise HTML-i ja dünaamiliste saarekeste saidipargi mootor.

## Põhiline disain

- Nulli käitusajaline raamistiku sidumine: komponendid eksportivad ainult puhtaid funktsioone `(dom, ...args) => unmount` ning juhivad kohalist DOM-i otse peeneteraliste `$`-primitiivide kaudu
- Kompilatsiooniaegne `$i18n`-makro: ehitusetapis kompileeritakse mitmekeelsed tekstid vajaduspõhiseks numbripesadega ja nulli lahtiste sulundite lisakuluga keelepakettide tükeldusteks
- Nulli sõltuvustega levituskett: `webc dl` ja `webc pub` genereerivad komponendiallkoodi, mis ei vaja npm-i paigaldamist ning mida saab otse brauseri ESM-URL-i kaudu importida või kohalikult kopeerida kasutamiseks
- Staatiline esimesena, dünaamilised saarekesed (SSG + Islands): põhidokumentatsioon, navigatsioon, komponentide kataloog ja valemite MathML väljastatakse ehitusetapis täieliku semantilise HTML-ina, samas otsing, keele vahetamine, koodi kopeerimine ja komponentide liivakast täiendatakse järk-järgult kergete saarekeste abil

> [!TIP]
> Käivitage terminäalis `bun dev`, et vaadata saidi reaalajas aadressil `http://127.0.0.1:3000`; toetatud on `.md`, `.pug` ja `.nt` failide soe uuendus.

## Kiire alustamine

```sh
bun dev
bun site --ext .html --preview
```
