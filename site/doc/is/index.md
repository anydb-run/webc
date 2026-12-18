# WebC

Alveg lítilskorin hlutadrifin Web-komponentur, engin keyrslutímaóskor, gervufræðileg fjölsprækni og stöðugur HTML + hreyfðar eyjar vefsíðumótor.

## Kjarnahönnun

- Engin keyrslutíma rammaeigingu: komponentur gefa einungis út hreinar fallin `(dom, ...args) => unmount` og hreyfa upphaflegan DOM beint með fínlagaðum `$` grunnbögnum
- Gervufræðileg `$i18n` maki: á byggingarstigi er fjölspræknartexti beint gervufræðilegur í tölusæti og eftirspurnarsniðin tungumálspökk með lítilum lokabúnaðskostnaði
- Engin háð dreifikerfi: `webc dl` og `webc pub` búa til komponentakóða sem krefst ekki npm-útfærslu, er hægt að beint innihalda í vafra ESM URL eða nota með staðbundnum afriti
- Stöðugt aðalatriði, hreyfðar eyjar (SSG + Islands): kjarnuskjöl, leiðsögn, komponentualgerð og formúlur MathML eru beint framselgd sem fullkomin þýðandi HTML á byggingartíma, leit, tungumálsval, kóðaafritun og komponentsandgós eru vaxandi aukið með léttum eyjum

> [!TIP]
> Keyraðu `bun dev` í stöðvunni til að skoða vefsíðuna í rauntíma á `http://127.0.0.1:3000`, með stuðningi við heitunni uppfærslur fyrir `.md`, `.pug`, `.nt`.

## Fljótlegur byrjun

```sh
bun dev
bun site --ext .html --preview
```
