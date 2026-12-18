# Večkorakova binarna CAPTCHA z izbiro točk

Komponenta za CAPTCHA z izbiro točk, zasnovana na protokolu binarnega kodiranja `@i18n.site/icode`, z vgrajenim pridobivanjem izziva prek `POST /captcha`, osveževanjem na mestu ob neuspehu, preklopom med jeziki v realnem času in zaporedno čakalno vrsto pojavnih oken FIFO, združljiva s posredniškim programom za CAPTCHA na strežniku okvira `hix` in aktivnim preverjanjem `reqCap`.

- Vpenjanje: `Captcha(dom, onSubmit, opt_li?)` vrne funkcijo za odvpenjanje. Z zahtevo `POST` na `CAP_PATH` (privzeto `/captcha`) se pridobi sličica `Challenge`; po končanem kliku se kodirana vrednost `(Seed, Vec<(u16, u16)>)` pošlje v `onSubmit(frame, signal)`: ob povratu `Uint8Array` se izziv osveži na mestu, ob povratu `false` se izziv znova pridobi, ob povratu `true` ali `undefined` se preide v končno stanje in sproži `CAP_DONE`.
- Pojavno okno: `captchaOpen(onSubmit, opt_li?)` zažene CAPTCHA v steklenem pojavnem oknu in posreduje `onSubmit`; ob koncu vrne `true`, ob zaprtju pojavnega okna ali prekinitvi z zunanjim `CAP_SIGNAL` pa `undefined`.
- Integracija: `captchaSolver(opt_li?)` vrne `[handler, abort]`, procesor pojavnih oken FIFO; `captchaSolve` je privzeti primer, ki ga je mogoče neposredno vključiti v `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Ob sočasnem sproženju več zahtev CAPTCHA se pojavnih oken odpre eno za drugim po načelu FIFO; če klic, ki čaka v vrsti, prekine `AbortSignal`, se takoj konča, ne da bi prekinil trenutno pojavno okno; prekinitev trenutno dejavnega klica ali zaprtje pojavnega okna pa preusmeri na naslednji čakajoči klic.
- Kodiranje in dekodiranje: `js/codec.js` ponovno uporablja izvoženi `challengeDecode` in `clickEncode` iz `@i18n.site/icode`, koordinate pa se neposredno prenašajo kot polja števil.

## Konstante možnosti (`[[ključ, vrednost], ...]`)

- `CAP_PATH`: pot ali naslov za zahtevo `POST` za pridobitev sličice izziva, privzeto `/captcha`
- `CAP_CHALLENGE`: neobvezna vnaprej naložena binarna sličica izziva `Uint8Array`; ob neuspešni razčlenitvi se samodejno preklopi na `CAP_PATH`
- `CAP_DOM`: neobvezno vozlišče vsebnika za vpenjanje pojavnega okna
- `CAP_SIGNAL`: neobvezen `AbortSignal`; ob prekinitvi zapre pojavno okno in prekine zahteve v teku
- `CAP_DONE`: neobvezna povratna funkcija ob koncu, ki se sproži po končanem prikazu uspešnega stanja
- `SOLVER_FN` / `SOLVER_ABORT`: konstanti indeksov v tuplu, ki ga vrne `captchaSolver()`
