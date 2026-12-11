# Pêncereya modî (piştgirî ji bo perdeya tarî, bişkojka girtinê û girtin bi Esc)

Qata modala ya şûşeya mat a navendkirî, ku piştgirî dide naveroka kartê ya xwerûkirî, tikandina pardeyê û girtina bi kîlîta `Esc`.

## Mînakên bikaranînê

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Naveroka agahdarî')
  $add(card, title)
  return () => {}
})
```

## Şîroveya parametran

- `render(card, boxClose)`：naveoka penceşeyê ve girêdide û dikare girtina paqijkirinê vegerîne
- `dom`：containera armancê veqetîne, bi awayê bingehîn `$root()` bi kar tîne
- Klasa zêde ya ku bi girêka kokê `.Box` re tê girêdan (wek `Wide` ji bo pencereya pop-up a fireh)
- `onClose`：paşgirtina agahdarkirinê piştî girtina pencereya pop-up
- `closable`: ka parde, bişkoka girtinê û girtina bi `Esc` destûrdayî ne an na; bi xweber `true`
