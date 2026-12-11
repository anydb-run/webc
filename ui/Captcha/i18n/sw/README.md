# Captcha ya Kubofya kwa Binary Mara Nyingi

Kipengele cha captcha ya kubofya kinachojengwa kwenye protokoli ya fremu za binary isiyo na utegemevu wowote; kinasaidia kubadilishwa kwa lugha nyingi kwa wakati halisi pamoja na usanifishaji wa anwani za API za utengenezaji na uethibiti — uhakiki wa ubofyo unakamilika kabisa upande wa backend.

- Kuunganisha: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` inarudisha kazi ya kutoka
- Pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` huhakiki ndani ya pop-up ya kioo na inarudisha kitikiti cha kupita cha binary `Uint8Array` kilichorudiwa na backend
- Moduli ya uchambuzi wa protokoli iko kwenye dira ya `js/`, inarudisha mzunguko wa nafasi, bila upakaji wowote wa vigezo kwa kengele

## Vigezo

- `dom`: Nodi ya sanduku ya kuunganisha
- `create_url`: Anwani ya API ya `GET` ya kupata fremu ya changamoto ya binary (lazima)
- `verify_url`: Anwani ya API ya `POST` ya kutuma seti za nafasi za ubofyo za binary (lazima)
- `browser_id`: Kitambulisho cha muunganisho wa kivinjari `string | Uint8Array` (lazima, hakuna utoaji wa chaguo-msingi)
- `fetch_bin`: Mtiitio wa binary (lazima), ishara yake ni `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: Kazi ya kurudi ya ushindi wa uethibiti, inapokea kitikiti cha kupita `Uint8Array` kilichorudiwa na backend
