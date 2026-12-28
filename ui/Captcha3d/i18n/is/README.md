# Kristakúlur og sveigibrautarskotstaða

Draga skottið til að miðmarka, ýta á hleypisknappinn eða lyklann F til að hleypa kristakúlu. Skermur, mýs og lyklaborð styðja öll lang-þrýstingu fyrir samfelldum hleypi; sleppa öllum hleypilyklum eða tapa fókus og hleypur stöðvast. Skot og samfelldur hleypur deila 100 ms kælingartíma. Miðmerkingarbrotlinan stöðvast við ytri jaðar fyrstu kristakúlunnar. Lárétta dráttur breytir aðeins útliti hnitshorns skotmunnarinnar. Þegar kúla er skotin hreyfist kúluskurn og punktumólin saman með léttum halla og hápu. Þrjáskiptig boga-lifsmælir á toppi kúlunnar minnkar um eina skiptingu fyrir hvert skot. Kúluskurn sýnir í röð: ísblár, blágrænn og rauður.

Kúlan sem fær þrjú skot fyrst í hverri umferð springur; molar flytjast út frá upphafspunktumólinni. Stjörnuþoka rýmar og breytir lit; gömul ámynd rúllar upp og út, ný ámynd rúllar inn undir neðan. Þegar skáhallin ljósblika fer yfir, svippast ámyndin milli appelsínugulra punkta á ljósu grunni og hvítra punkta á appelsínugulum grunni; fyrsta umferð hefur ljósan grunn. Appelsínuguli grunnur fylgir píladreifingu, þrúbuhrings innskýring ofan varanlegri en neðan. Umferð miðju skiptir um allar punktumöl og ámyndir, 800 ms síðar tekur skaðaslag á. Umferð miðju er hætta við miðmerkingu og samfelldan hleyp, skothrautur og afturhrautur sýna eðlilega, engin tilbót í skadaskurð. Þegar sextu umferð er brotin, skipunir loka, sýnt er síðasta sprenging og boðast til kalla. Venjulegur farvegur varir 0,8 til 1,3 sekúndur, báðar venglar á 0 til 250 ms.

```js
const game = Captcha3d(stage)
await game.prepare()
const start = game.play(field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- 20 endurlíksunarstaðir á sekúndu, hámark 1200 staðir (60 sekúndur) í einu leik. Þegar rammatala fellur aftur, geymast síðasta skriðustöðu; aðeins samfelldur þrýstingur fyllir samfelldan hleyp. Ef sextu umferð er lokið við útfærslu, ljúka aðgerðir og tími við þann stað. Dráttur miðmarkar eftir samsvarandi hliðun, einkaskot á skriðu breytir ekki stefnu.
- `field` er 14600 bæta gögn úr spurningarhlið, inniheldur 8 bæta lítil-endurstaða hreyfissæð og sex umferðarhluta. Hver umferð inniheldur 6 hópa á 192 skiptar 3D úrtakspunkta og 64 raðaða 2D úmlínupunkta. Þegar gefið er inn í `Captcha3d(stage, track, hintCanvas)`, deila ámynd og leikur tækni, punktakvarn og ramaskerfi. Ámyndarskermur slemdur gerir leikinn sérstaklega hæfan að prófa. Hluti snertir ekki rétta kúlutölu eða net.
- `onBreak(commands, input, elapsed)` tekur við sex samfelldum umferðaratriðum, inntakategund og tíma í ms frá upphafi. `play` skilar upphafslestur af einri klóku síðunnar, til sýni. Skermur samstilltur er 1000 × 1260 (efri hluti 60 einingar niðurhrunarsvæði, Wasm endurspilun enn 1000 × 1200). Tímaúr eða tæki tapað við keyrslu kveikja á `onExpire()`. Aðeins eitt af tveimur útkomum kveikja.
- Áður en skipt er um verkefni bíður maður fyrst eftir `game.prepare()` og kallar síðan `game.play(field, onBreak, onExpire)`; þannig endurnýtir maður teiknivettvang, mynsturskammminni og WebGPU-ferl. `game.stop()` endar aðeins núverandi umferð.
- `setActive(false)` losar hornaborð og stöðvar teikning, tíminn líður enn. Afskraning með `drop()`.
- WebGPU sameinar myndun stjörnuþokurstraums og djúphniðunar, kristakúlu skurn og agnasnúðing, skotvarma og sprengingsbylgjur, miðmerkingarbrotlinu, samstöðva fljótandi þrískiptis boga-lifsmælaris, niðurhrunagjögnum mæli, hleypisknapp, flæðisskotmunn og greinst snörutíönd. DOM-hluti varðveitir aðeins aðgengisvarma, texta, lyklaröð og leiðbeiningarbolur, engin 2D/SVG myndtrygging. Hlutar úr kantum og yfirborðsúrð, með smá rúmmiðbreyting og handahöfðum dreifðum punktum. Við spurningagerð skrifast lítil handahöfð hallarnir inn í punktstakka. Í leiknum lárétta samfelld snún 360°, lóðrétt sveifla, hver hluti fylgir ámyndar viðmiðunarstefnu, hringlar, kúbarnir og þríhorn sýna efri flöt á fyrsta rammanum. Eftir að handahöfður halli og sveifla lögð, heldur heildarhalli frá viðmiðun innan 15°. Hver kúla veljir hraða og stefnu sjálfstætt. Punktumól notar glær punkta, næra og fjarlæg grein með djúphindun, lithlut og bjartleika. Fyrsta kúlan sem miðmerkingarlínan snertir stækkað þétt í 1,25 sinnum, skurn verður gjögnum, varðveitir þunnt ljósráð. Skot nota frumleiti radíus. Hver spurning flytur punkt gögn einu sinni, umferðar breyta aðeins GPU lesfrávika.
- Gjögnum hvíts kristalskriður skipt í sex hluta. Ísblær gjögnum flæði eykst með hámarks skotfjöldi í einni kúlu í þessari umferð, hver skrun fram með einum þriðjungi hluta. Skotfjöldi frá mismunandi kúlum felst ekki saman. Miðji skotmunnar varðveitir gjögnar svæði, flæði og þurrar sjást í gegnum skottið. WebGPU reiknar flæðishalli og sveiflu eftir síðustu hálfu sekúndu skrun. Við skot verður grunnur rauður, flæði hækka og þurrar myndast, eftir stöðvun endurist smátt og smátt. Myndgerð endurnýtir tiltæk aðgerðatökur.
- Textar koma frá einingarorðabók. Leiðin og lýsing deila láréttum miðju; þegar tungumál breytist, textar, aðgengisnafn og niðurtellslugögn eru uppfærð á staðnum.

## Sjálfstæð villuleiðsla

Í WebC vörunni keyra `bun pkg/3d/src/_.js preview ui/Captcha3d` fyrir sérstakan fyrirvara, skella fyrir endurspilun. Notaðu `bun pkg/3d/src/_.js shot ui/Captcha3d` til að skrauta miðmerkingu, skothrautur, skot, sprengingu, ámyndarúllun, bakgrunnsljósferð, skotmunnar hliðrun flæðis og síðustu umferðarmynd.

- `js/aim.js` sameinar staðsetningu rennibrautarinnar, ákvörðun geislans og sýnilega skurðpunktana eftir að kúlurnar eru stækkaðar.
- `js/input.js` sameinar lyklaborð- og bókstaf aðgerðir, sýni eftir endurlíksunarstað. `js/motion.js` lausnar skot, kælingar og umferðarskipti.
- `js/pose.js` skrifar niðurstöður hermdarinnar í teiknigögn hvers rammans. `js/render.js` sér um WebGPU-auðlindir og sendingu. `js/crystal.js` litar skel kúlunnar út frá eftirstandandi lífi hennar.
