# Dritarja modale (mbështet maskën, butonin e mbylljes dhe mbylljen me Esc)

Shtresë modale me efekt xhami të turbullt, e qendërzuar, që mbështet përmbajtje të personalizueshme të kartës, klikim mbi mbulesë dhe mbyllje me shkurtimin `Esc`.

## Shembull përdorimi

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Përmbajtja e njoftimit')
  $add(card, title)
  return () => {}
})
```

## Përshkrimi i parametrave

- `render(card, boxClose)`：Ngarkon përmbajtjen e dritares pop-up dhe mund të kthejë një funksion pastrimi
- `dom`：Kontejneri ku ngarkohet, me `$root()` si zgjedhje parazgjedhje
- Klasa shtesë që i shtohet nyjës rrënjë `.Box` (p.sh. `Wide` për një dritare pop-up të gjerë)
- Kthimi i njoftimit pas mbylljes së dritares pop-up
- `closable`: a lejohet mbyllja përmes mbulesës, butonit të mbylljes dhe tastit `Esc`; vlera parazgjedhje është `true`
