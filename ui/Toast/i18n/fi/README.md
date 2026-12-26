# Pinottava kevyt ilmoituspalkki (tukee normaalia ja virhetilaa)

Näytön oikeassa yläkulmassa pinotaan ilmoituspalkkeja, jotka voidaan sulkea manuaalisesti tai jotka katoavat automaattisesti.

## Liittämisen pääkohdat

Tekstiviesti näytetään komennolla `toast(msg)` tai `toastErr(msg)`. Kun viestiin tarvitaan upotettuja toimintoja, käytä komentoa `toastRender(render)`; funktio `render(body, close)` voi palauttaa siivousfunktion. Aseta jatkuvan ilmoituksen aikakatkaisuksi 0 ja tallenna palautettu sulkemisfunktio, jotta voit kutsua sitä tehtävän päätyttyä.

## Käyttöesimerkki

```js
toast('Muutokset tallennettu', 3)
toastRender((body, close) => {
  body.textContent = 'Mukautettu sisältö'
  close()
})
toastErr('Verkkopyyntö epäonnistui')
```

## Parametrit ja vienti

- `toast(msg, timeout_s = 5, dom = null)`：näyttää pelkkää tekstiä sisältävän ilmoituskaistan ja palauttaa sen sulkemiseen tarkoitetun `close()`-funktion, kun `timeout_s = 0` kaistaa ei suljeta automaattisesti
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` mukauttaa sisällön ja palauttaa siivousfunktion
- `toastErr(msg, timeout_s = 5, dom = null)`：käyttää samaa alustavaa toteutusta ja näyttää punaisella muotoillun virheilmoituskaistan
- oletusvienti on sama kuin `toast`
