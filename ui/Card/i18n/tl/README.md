# Walang-hangganang frosted glass na card at listahan

Mga link/operation card na may translucent na glass-like texture at adaptive grid listahan; kapag i-hover, lilitaw ang manipis na arrow sa kanan at sinusuportahan ang highlight sa active state.

## Mga pangunahing punto sa pag-integrate

Kapag tinawag ang `Card(dom)` para i-mount, at pagkatapos ginamit ang `init(item_li, index?)` para ipakita ang ordinaryong link, ang browser ang responsable sa pag-jump. Kapag ipinasa ang `onPick(item, index)`, ang click ay unang paliparin ang napiling item, at pagkatapos ay ipinapasa ang orihinal na entry at index sa callback para ang application ang humawak sa nabigasyon. Gamitin ang `setActive(-1)` para alisin ang highlight, at kapag aalis na sa page, tawagin ang `unmount()`.

## Halimbawa ng paggamit

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'I-copy ang component sa isang pag-click', '/Copy']], 0)
```

## Mga parameter at export

- Ang `Card(dom, onPick?)` ay nagbabalik ng `[init, setActive, unmount]`. Bawat item ay nasa format na `[name, brief, href?]`. Kapag hindi isinama ang index sa `init`, mananatili ang valid na napiling posisyon.
- Named export na `cardOne(dom, name, brief, href, onTap)`: i-mount ang isang card at ibalik ang `unmount()`
- Ang `.Card > .Name` ay gumagamit ng horizontal na flex layout na pinapayagan ang pag-wrapping, upang madaling ipakita ang mga status label nang side-by-side sa tabi ng pamagat
- `.Card.Draft`：variant ng draft state, gumagamit ng dashed na amber na payat na border at light warm na glass na background, upang hiwalain ang mga hindi pa na-publish na entry sa development mode
