# Mitmevooruline binaarne punktivaliku kinnituskood

`@i18n.site/icode` binaarkodeerimisprotokollil põhinev valikukontrolli komponent, mis sisaldab `POST /captcha` väljakutse hankimist, kohapealset ebaõnnestumise korral uuesti laadimist, mitme keele reaalajas vahetamist ja FIFO järjestikuste hüpikakende järjekorda. Sobib `hix` raamistiku serveripoolse kontrollivahendajaga ning `reqCap` aktiivse kontrolliga.

- Kinnitamine: `Captcha(dom, onSubmit, opt_li?)` tagastab desinstallimise funktsiooni. `POST` päringuga `CAP_PATH` (vaikimisi `/captcha`) saadakse `Challenge`-kaader; klõpsamise lõpetamisel kodeeritakse `(Seed, Vec<(u16, u16)>)` ja kutsutakse välja `onSubmit(frame, signal)`: kui tagastatakse `Uint8Array`, uuendatakse väljakutse kohapeal; kui tagastatakse `false`, võetakse väljakutse uuesti; kui tagastatakse `true` või `undefined`, minnakse lõpetatud olekusse ja käivitatakse `CAP_DONE`.
- Hüpikaken: `captchaOpen(onSubmit, opt_li?)` käivitab kontrolli klaasist hüpikaknas ja edastab `onSubmit` edasi. Lõpetamisel tagastab `true`, hüpikakna sulgemisel või välise `CAP_SIGNAL` katkestamisel tagastab `undefined`.
- Integreerimine: `captchaSolver(opt_li?)` tagastab `[handler, abort]` FIFO järjestikuste hüpikaknete töötleja; `captchaSolve` on vaikimisi instants, mida saab otse edastada `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Mitme kontrollipäringu korraga käivitamisel kuvatakse hüpikaknad esimesena tulnud järgi; kui järjekorras ootav kutse katkestatakse `AbortSignal`iga, lõpetatakse see kohe, ilma praegust hüpikakent katkestamata. Praeguse aktiivse kutse katkestamine või hüpikakna sulgemine lülitab järgmisele ootelolevale elemendile.
- Kodeerimine ja dekodeerimine: `js/codec.js` kasutab uuesti `@i18n.site/icode` eksportitud `challengeDecode` ja `clickEncode` funktsioone; koordinaadid edastatakse otse numbrite massiivina.

## Valikute konstandid (`[[võti, väärtus], ...]`)

- `CAP_PATH`: väljakutsekaadri hankimise `POST` teed või aadress, vaikimisi `/captcha`
- `CAP_CHALLENGE`: valikuline eelnevalt laaditud binaarne väljakutsekaader `Uint8Array`; dekodeerimise ebaõnnestumisel lülitatakse automaatselt `CAP_PATH`ile
- `CAP_DOM`: valikuline hüpikakna kinnitamise konteineri sõlm
- `CAP_SIGNAL`: valikuline `AbortSignal`, mis sulgeb hüpikakna ja tühistab pooleliolevad päringud katkestamise korral
- `CAP_DONE`: valikuline lõpetamiskutse, mis käivitub pärast oleku „läbitud" kuvamise lõppu
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()` tagastatud tupla indeksi konstandid
