# Cerdyn hawliad dewis pwyntiau binara aml-gylch

Cydran cerdyn hawliad dewis pwyntiau sy'n seiliedig ar brotocol ffrâm binara heb ddibyniaethau, sy'n cefnogi newid ieithoedd mewn man real a chynhyrchu cyfluniadau, ynghyd â chyfeiriadau'r rhyngwynebau dilysu; caiff y gwirio cliciau ei wneud yn gyfan gwbl gan y cefndir.

- Codi: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` sy'n dychwelyd ffwythiant dadgodi
- Ffenestr bop: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` sy'n dilysu mewn ffenestr bop gwydr ac yn dychwelyd y token mynediad binara `Uint8Array` a ddychwelir gan y cefndir
- Mae'r modiwl dadgodio protocol yn y cylchlythyr `js/`, ac yn dychwelyd trefniant o safleoedd heb neilltuo gwrthrychau dynamig

## Paramedrau

- `dom`: nod y cynhwysydd i'w godi arno
- `create_url`: cyfeiriad rhyngwyneb `GET` i gael y ffrâm her binara (angen)
- `verify_url`: cyfeiriad rhyngwyneb `POST` i anfon cyfesurynnau clic binara (angen)
- `browser_id`: dynodwr sy'n gysylltiedig â'r porwr `string | Uint8Array` (angen, heb un rhagosodedig)
- `fetch_bin`: y gofynnwr binara (angen), â'r llofnod `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: y galwad ôl i'w wneud pan fydd y dilysiad yn llwyddiannus, gan dderbyn y token mynediad `Uint8Array` a ddychwelir gan y cefndir
