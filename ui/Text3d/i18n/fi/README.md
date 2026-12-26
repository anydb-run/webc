# Monikielinen reliefitexti

Suodannos ja glyyfien kontuurit piirretään synkronisesti: ensin pohjaluonnokseen asetetaan viistoviivoja, lyhyemmät tiivisteet ja korkeampi yläkerroksen ontto runko nostetaan, ja täytetään kiinteällä värillä alhaalta ylöspäin. Yhdistettäessä pohjaluonnos haipuu, viistoviivat näkyvät ainoastaan pohjaluonnoksen viivojen sisällä, ja glyyfin sisätilat pysyvät läpinäkyvinä. Selain hoitaa fontin, ligatuurien ja rivinvaihdon, ja monirivisen tekstin nostamiskorkeus rajataan todellisen glyyfin yläreunan mukaan.

Riittää, että vain tekstiä sisältävä `.Brief` asetetaan [3D-tekstimerkin](../../../Word3d/i18n/zh/README.md) viereen. Itsenäisessä käytössä isäntäsovellus tarjoaa laitteen, [tekstimerkin parametrit](../../../wgpu/draft/letter.js) ja kehyslukusyklin.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Ennen alustusta `pose`en kirjoitetaan kirjainpinnan gradientin kolme väriä ja sivuseiniin väri. Jokaisella kehyksellä päivitetään parametrit ja kutsutaan `draw(progress, force)`; kirjoitusmenetys on välillä 0–1. Koon, fontin ja käännöksen muutokset herättävät isännän uudelleenjärjestämään.
- Kun canvas-luovutus on tehty, otetaan haltuun alkuperäinen tekstisolmu; toista tekstikerrosta ei tarvitse päällekkäin. Kun isäntä on näkymätön tai dynaamisia tehosteja halutaan vähentää, kutsutaan `hide()`. Poistettaessa kutsutaan `dispose()`. Tyhjät tekstit, monisolmunen sisältö ja ympäristöt, joissa canvasia ei voida luoda, noudattavat alkuperäistä asettelua.
- [Kiinalaiset viivat](../../js/han.js) hallitsevat ainoastaan ilmestymisjärjestyksen. Jokainen heksadesimaalinen lukupari ilmaisee vuorollaan x- ja y-koordinaatin, ja välilyönti tarkoittaa kynän nostamista. Konfiguroimattomat merkit levittyvät lukujärjestyksen mukaisesti kirjaimen muodon mukaan, ja liitto- sekä yhdistelmäsymbolit säilyttävät kokonaisrivin asettelun.
