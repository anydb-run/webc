# Dearbhaidh taghaidh-bhunaidh ioma-ruith

Co-phàirt dearbhaidh taghaidh stèidhichte air pròtacal fhrèam bhinèirich gun eisimeileachdan, a' toirt taic do ghluasad ioma-chànan ann an àm fìor, gineadh rèiteachaidhean agus seòladh eadar-aghaidh dearbhaidh; thèid sgrùdadh nan taghadan a dhèanamh gu tur leis an taobh cùil.

- Sàsachadh: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` a' tilleadh gnìomh dì-sàsachaidh
- Uinneag-phop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` a' dearbhadh ann an uinneag-phop-up ghlainne agus a' tilleadh an t-soidhne-glic bhinèirich `Uint8Array` a thill an taobh cùil
- Tha am modul de-chòdachaidh pròtacail ann an clàr `js/`, a' tilleadh array de shuidheachaidhean, gun aon gineadh oibseacta dinimigeach

## Paramadairean

- `dom`: nòd a' chòmhnaidh airson sàsachadh
- `create_url`: seòladh eadar-aghaidh `GET` airson frèam dùbhlan bhinèirich fhaighinn (riatanach)
- `verify_url`: seòladh eadar-aghaidh `POST` airson co-chomharran taghaidh bhinèirich a chur a-steach (riatanach)
- `browser_id`: comharra ceangail brabhsair `string | Uint8Array` (riatanach, gun gineadh àbhaisteach)
- `fetch_bin`: iarrtasair bhinèirich (riatanach), le comharra `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: call-back airson soirbheachas dearbhaidh, a' gabhail ris an t-soidhne-glic `Uint8Array` a thill an taobh cùil
