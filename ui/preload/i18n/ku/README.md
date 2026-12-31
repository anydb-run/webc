# Pêşbarandina modûlê bi preload

`preload(loader)` `[load, peek]` vedigerîne. Barandina rastîn tenê dema `load()` ji bo yekem carî tê bangkirin dest pê dike; bangdanên hevdem ên heman modûlê heman Promise parve dikin. Piştî têkçûnê, bangdana paşîn barandinê ji nû ve dest pê dike. `peek()` modûla ku hatiye barandin bi awayekî hevdem vedigerîne; heke hîn neqediya be, `undefined` vedigerîne.

`onIntent(button, load)` dema nîşanker dikeve serê, tê pêçandin an bi klavyeyê tê fokuskirin, pêşbarandinê dike û fonksiyona rakirina guhdarîyê vedigerîne. Tê pêşniyarkirin ku tenê modûlê pêşî were barandin; piştî ku bikarhêner pirtikîne, daneyên karîgerî bên daxwazkirin, û `lazyView` an `lazyDialog` bikar bînin da ku çawa dem û hewldana ji nû ve were nîşandan.

## Parametre û Derxistin

- `loadCached(loader)` fonksiyoneke baranê vedigire. Di bangkirina yekem û bangkirinên hevdem de heman Promise tê parvekirin; piştî serkeftinê nirxa veşartî bi awayekî hevdem tê vegerandin, û di serneketinê de dikare ji nû ve were ceribandin. Ji bo rewşên ku pêdivî bi montajkirina hevdem a pêkhateyên berê hatine baranê heye, guncaw e.
- `loadOnce(loader)` tenê fonksiyona barandinê vedigerîne; ji bo bişkojk û pencereyên pop-up ên ku ne hewce ne encama xwendinê bi awayekî hevdem bistînin guncaw e. Bangdanên hevdem heman Promise parve dikin û piştî têkçûnê dikarin ji nû ve bên hewldan.
- `preload(loader)`: `loader()` Promise an encama importkirina modûlê ya ku lê were çawa dem vedigerîne. `load()` Promise-a hevpar a barandinê vedigerîne; heke barandin têk biçe, depoyê tê valakirin da ku di hewldana paşîn de ji nû ve were bikaranîn, û `peek()` modûla ku qediya ye vedigerîne.
- `onIntent(el, load)`: bûyerên `pointerenter`, `pointerdown` û `focus` ên `el` dişibe û `load()` bang dike; fonksiyona rakirina guhdarîyê vedigerîne. Dema bûyer tên çêkirin, xeletiyên barandinê tên paşguhkirin; di barandina fermî de hîn jî dikare `load()` ji nû ve bên bangkirin û xeletî bên rêvebirin.
