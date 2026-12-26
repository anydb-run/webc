# Flugvottunarkóði stjörnustría

Litið á appelsínugula hreyfimyndleguna á hvítu kortinu. Dragið striguna niðar til að miða á fluguþætti með sömu mynstri og haldu til að skota. Ef þú hittir sömu fluguþætti í heill 300 millisekúndur, færist ein súla af lífsstiku niður. Þegar þú sleppur, færist eða skiptir um markmið, kemur ófullkomna hlutinn af lífsstiku aftur. Þegar súla fellur annað sinn, velur fluguþættinn tilvildarlega annan úr hinum fjórum fluguþættum og skiptir stað. Fylgdu brelstu jaðri til að miða aftur á frumstundarmynstrið og þegar fjórar súlur hafa faldast verður fluguþættinn niðurlagður. Hvert leikur tekur 25 sekúndur. Aftalningartími breytist úr grænum í gulnum og í síðustu 5 sekúndum í rauðan og blikkar mjúklega. Ef rangt markmið er niðurlagt, staðfesting mistókust eða tíminn rennur út, sýnir hvíta kortið „Staðfesting mistókust". Smelltu „Smelltu hér til að spila aftur" til að fá nýja spurning.

- Á snertiskjá má nota tvo fingur samtímis til að miða og skota. Á borðtölvum dragið striguna með mús, haltu á F eða skotknapp til að skota.
- Ef spurning, myndlegskýring eða framsending bíður meira en 8 sekúndur, er núverandi aðgerð afstudd. Smelltu á endurprófun til að fá nýja spurning. Innreiðaðar aðgerðir eru ekki endurframsendar sjálfkrafa.
- Þegar fókus tapast, stoppar sýnatökur og teikning. Þar til gluggi er virkaður, birtist startknappur og eftir að fókus er endurtekinn heldur sjálfkrafa áfram. Aftalningartími heldur áfram; ef tíminn er útrúnaður er enn á endurprófunarsíðunni þegar farið er aftur á síðuna.
- Appelsínugulur piltur bendir á tvívíða SVG-myndleg. Þrívíð agnarmynstur innan fluguþættisins byrjar frá tilviljunarhorni og snýr einum heilu hringi um lóðréttaröð, sýnt í endurlagningu. Leikurinn er endurgreiddur með [Captcha3d](../Captcha3d); við tungumálaskiptingu er núverandi spurning, miðstöðastaður og prógress varðveitt.

## Samtenging

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` skilar `[id, hint, field]`. Efnanúmerið er 16 baitar, mynddæmið er SVG Blob og leikjugögnin eru Uint8Array.
- `submit(id, commands, trace, signal)` skilar `[PASS]` eða `[RETRY]`. Óhæft svar inniheldur ekki nýja spurningu. Netvillur eru kastaðar beint.
- `commands` er einn baitur á 50 ms fresti. Ferillinn er `[inntakstegund, tími í ms, sýnipunktar]`, og hver punktur inniheldur millisekúndur frá sendingu, lárétt og lóðrétt hnit miðað við teikniborð og brotamerki. Vísbendill allrar síðunnar er aðeins skráður á virkum tíma efnisins, að hámarki 63 punktar. Ef engin hreyfivísbending berst er punktaröðin tóm.
- Kallaðu `unmount()` til að hreinsa hlustanir, hreyfimyndir, heimilisfang mynddæmisins og ólokkaðar beiðnir. Þegar glugga er lokað skilar hann false; þegar náð er skilar hann true.

Í staðbundinni sýningu er Wasm kallað inni í Worker, sem hentar til að prófa stýringarnar. Til að sannreyna á þjónu skal nota [Captcha.api](../Captcha.api).
