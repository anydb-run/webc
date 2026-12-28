# Edîtina li cihê xwe ya nivîsa yek-rêzî

Ji bo nivîsên kurt wek navê bikarhêner an navê nîşanî guncaw e. Bi xêzkirina qîmîjê an du caran li nirxa heyî biximê, qutiya têketinê dê rêza nîşandanê biguhezîne û nivîsa orjînal hilbijêre. Bi Enter an tikandina nîşana rastê biparêze; bi Esc an tikandina nîşana X betelîne. Dema fokus ji qutiya têketinê dûr dikeve, taslak tê parastin.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Navê bikarhêner', 'Ev navê bikarhêner ji berê hatiye girtin')
```

- `rename(value)` nivîsa ku valahiyên ser û dawî jê hatine rakirin werdigire. Piştî parastina serkeftî `1` vedigere; dema were redkirin `0` vedigere; xeletiya torê rasterast derdikeve. Vegerandina asînkron tê piştgirîkirin.
- Naveroka vala nayê şandin. Dema naver neguherîbe, rasterast tê veşartin. Di serkeftî nebûna parastinê de têketin tê parastin û piştî guhertinê dikare ji nû ve were ceribandin. Tenê dema guhertina rastîn bi serkeftî pêk were, `onSaved(value)` ya vebijarkî tê gazîkirin.
- Parametreya dawî `autocomplete` ya qutiya têketinê ya bingehîn e; nirxa wê ya bingehîn `off` e.
- `init(title, invalid?)` etîket û peyama redkirinê nû dike. Dema ziman tê guhertin, dikare ji nû ve were gazîkirin; têketina heyî bêguher dimîne.
- Bişkojkeke derveyî dikare `start()` bihewîne da ku edîtê dest pê bike. Dema ji rûpelê tê derketin, `unmount()` tê gazîkirin.

Dema çend qutiyên têketinê bi hev re tên şandin, dikare `editForm` a [EditRow](https://webc.site/zh/ui/EditRow) were bikaranîn da ku form li rûpelek cuda were girêdan.
