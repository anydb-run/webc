# Plurĉefa binara punktoselekta konfirmilo

Konfirmila komponanto bazita sur sendependa binara kadra protokolo, kiu subtenas multlingvan reĝiman ŝanĝon kaj agordgeneradon, konfirmadon de interfaĉa adreso, kaj lasas la tutan klikan kontrolon al la malantaŭa servo.

- Almuntado: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` redonas malalmuntan funkcion
- Ĝisfenestro: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` konfirmas en vitrofenestro kaj ricevas de la malantaŭa servo la binaran alirŝlosilon `Uint8Array`
- La protokola malkodiga modulo troviĝas en la dosierujo `js/`, redonas pozicimatricon, nula dinamika objekta asigno

## Parametroj

- `dom`: la almuntada enhavila nodo
- `create_url`: la `GET`-interfaĉa adreso por akiri la binaran defian kadron (deviga)
- `verify_url`: la `POST`-interfaĉa adreso por sendi la binarajn klikajn koordinatojn (deviga)
- `browser_id`: identigilo por ligi la retumilon `string | Uint8Array` (deviga, neniu defaŭlta generado)
- `fetch_bin`: binara petilo (deviga), kun subskribo `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: revenofunkcio post sukcesa konfirmo, kiu ricevas la de la malantaŭa servo redonitan alirŝlosilon `Uint8Array`
