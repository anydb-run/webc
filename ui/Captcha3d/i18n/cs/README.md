---
publish: false
---

# Křišťálové létající talíře a obloukové stíhačky

Představení nezávislé hry ukazuje pět létajících talířů. Přetahováním stíhačky zaměřujte a podržením tlačítka palte. Každý zásah odečte jednu jednotku energie a talíř se stranou uhne.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` je 5761 bajtů dat vygenerovaných generátorem úloh, obsahující počáteční fázi pohybu a prokládaně uloženou jasnost vzoru. Komponenta nepřistupuje ke správnému řešení, legendě ani síti.
- `onBreak(commands, input, x, y)` přijímá záznam operací, typ vstupu a polohu zásahu. Souřadnicový systém má rozměry 1000 × 1200. Po vypršení času se spustí `onExpire()`. Spustí se pouze jeden z obou výsledků.
- `setActive(false)` uvolní tlačítko a zastaví kreslení, přičemž čas pokračuje v plynutí. Odebrání se provádí pomocí `drop()`.
- WebGPU zajišťuje mlhoviny, odrazy krystalů a obálku létajících talířů. Při omezení dynamických efektů, ztrátě zařízení nebo absenci WebGPU zůstanou zachovány ploché létající talíře, vzory a stejné operace.
- Texty poskytuje slovník komponenty. Posuvná kolejnice a popis sdílejí středovou osu vodorovně; při změně jazyka se na místě aktualizuje text, název pro zpřístupnění i čísla odpočítávání.
