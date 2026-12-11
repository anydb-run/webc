# Sertîfîka piştrastkirina hilbijartina pîntan a pir-pêşangeyî ya bînearî

Pêkhateya sertîfîka piştrastkirina hilbijartina pîntan a li ser protokola çarçoveyên bînearî ya bê-pêwendî, piştgirî dide guhertina zimanî ya di dema rastîn de û çêkirina konfîgurasyonan, herwiha navnîşanên API-ya piştrastkirinê; piştrastkirina tikandinê bi tevahî ji aliyê paşperdeyê ve tê kirin.

- Lêdan: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` fonksiyoneke rakirinê vedigere.
- Pencerê pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` di pencereya pop-up a şeffaf de piştrastkirinê dike û tokena derbasbûnê ya bînearî `Uint8Array` ku ji paşperdeyê hatiye vegerandin vedigere.
- Modula şîfrekirina protokolê di fêlderê `js/` de ye, rêzikeke cihên vedigere û tu veqetandina objeyên dînamîk nake.

## Parametre

- `dom`: nodê konteynerê lêdanê
- `create_url`: navnîşana API-ya `GET` ji bo bidestxistina çarçoveya dijwariya bînearî (pêwîst)
- `verify_url`: navnîşana API-ya `POST` ji bo şandina koordînatên tikandina bînearî (pêwîst)
- `browser_id`: nîşana girêdana gerokê `string | Uint8Array` (pêwîst, bêyî çêkirina bingehîn)
- `fetch_bin`: daxwazkarê bînearî (pêwîst), îmzeya wê `(url, method, body, browser_id) => Promise<[status, Uint8Array]>` e
- `onPass`: fonksiyona paşveçûnê ya piştî serkeftina piştrastkirinê, tokena derbasbûnê `Uint8Array` ku ji paşperdeyê hatiye vegerandin wergire.
