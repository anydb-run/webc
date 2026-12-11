# Monivaiheinen binäärisen napsautusvalintakoodi

Nollariippuvuuden binäärisen kehysprotokollan perustalle rakennettu napsautusvalintakoodikomponentti, joka tukee monikielistä reaaliaikaista vaihtamista sekä generointi- ja validointirajapintojen osoitteiden konfigurointia. Napsautusvalidointi suoritetaan kokonaan taustajärjestelmässä.

- Kiinnitys: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` palauttaa poisto-funktion
- Ponnahdusikkuna: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` validoi lasiesineen ponnahdusikkunassa ja palauttaa taustajärjestelmän antaman binäärisen pääsytunnisteen `Uint8Array`
- Protokollan dekoodausmoduuli sijaitsee hakemistossa `js/`, palauttaa sijaintitaulukon, ei dynaamista objektien allokointia

## Parametrit

- `dom`: kiinnityssäiliön solmu
- `create_url`: binäärisen haastekkehduksen hankintapisteen `GET`-osoite (pakollinen)
- `verify_url`: binääristen napsautuskoordinaattien lähetyspisteen `POST`-osoite (pakollinen)
- `browser_id`: selaimeen sidottu tunniste `string | Uint8Array` (pakollinen, ei oletusarvoa generoida)
- `fetch_bin`: binäärisen pyynnön suorittaja (pakollinen), allekirjoitus: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: validoinnin onnistumiskutsu, vastaanottaa taustajärjestelmän palauttaman pääsytunnisteen `Uint8Array`
