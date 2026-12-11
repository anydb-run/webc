# Daugiapakopis dvejetainis spustelėties pasirinkimo patvirtinimas

Spustelėties pasirinkimo patvirtinimo komponentas, paremtas nulinio priklausomybės dvejetainių kadrų protokolu, palaiko realaus laiko kalbų perjungimą, konfigūracijos generavimą ir patvirtinimo sąsajos adresą; spustelėjimo patikrinimas visiškai atliekamas fone.

- Prisijungimas: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` grąžina atjungimo funkciją
- Iššokantis langas: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` patvirtina stikliniame iššokančiame lange ir grąžina fone gaunamą dvejetainį prieigos žetoną `Uint8Array`
- Protokolo dekodavimo modulis yra kataloge `js/`, grąžina pozicijų masyvą, jokių dinamiškų objektų priskyrimų

## Parametrai

- `dom`: prisijungimo konteinerio mazgas
- `create_url`: `GET` sąsajos adresas dvejetainiam iššūkio kadrui gauti (privalomas)
- `verify_url`: `POST` sąsajos adresas dvejetainėms spustelėjimo koordinatėms nusiųsti (privalomas)
- `browser_id`: naršyklės susiejimo identifikatorius `string | Uint8Array` (privalomas, pagal nutylėjimą negeneruojamas)
- `fetch_bin`: dvejetainis užklausų vykdytojas (privalomas), parašas: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: sėkmingo patvirtinimo grįžtamasis skambutis, gaunantis fone grąžintą prieigos žetoną `Uint8Array`
