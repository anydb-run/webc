# Kristallkall ja kaarepadrun

Lohista suurtükku sihtimiseks, vajuta tulemisnuppu või F-klahvi, et lasta üks kristallipilt. Puuteekraan, hiir ja klaviatuur toetavad pikka vajutamist kiireks järjest tulendamiseks; vabasta kõik tulemisvõtmised või kaota fookus, et peatuda. Seriaalne ja kiire tulendus jagavad 100 ms jahtumisaega. Sihtimisjoone katkeine lõik lõpeb esimese kristallkogu välisserva kohal. Üles-alla lohutamine muudab ainult pudeli suu kaldenurga välisilmet. Löögil kallutuvad kere ja punktipilv koos kergelt tagasi; kogu tipu 6-segmentne kaarelõik-elutulp lüheneb iga kord kolmandiku segmendiga, ambervärv näitab aktiivse segmendi jäänukogust.

Kere muutub järelejäänud elu hoo all järk-järgult jääsinisest teesmärjaks, kuldseks, oranži ja roosiks; sisemine punktipilv säilitab algsa külma toonide kihistuse. Asendusrühmitusele pääsevad kered liiguvad punase löögiringsga; pärast maandumist ring kaob, paljastudes praegusele elutasemele vastav kerevärv.

Iga kere kogub iseseisvalt osutuste arvu. Iga 3 osutuse korral kaotatakse 1 segment; esimesed 5 segmenti toetavad igaüks kord kogu rühma asendusrühmituse, kokku 18 purustamist. Asendusrühmituse ajal lahkuvad kõik kuus keret algasendist ja 500 ms pärast taastub kahjuarvutus. Sellel ajal saab endiselt sihutada ja pidevalt tulutada; suurtükul on tagasilöök ja kristallipiltudel on osakestest jälg. Need mürsud ei vähenda elu ega arvutata tagasi pärast asendusrühmituse lõppu. Tavaline rändlennu kestab 0,8 kuni 1,3 sekundit; tiivad on nihutatud 0 kuni 250 millisekundit.

```js
const game = Captcha3d(stage)
await game.prepare()
const start = game.play(field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- Iga sekundi kohta simuleeritakse 20 sammu; ühe partiiga on maksimaalselt 1200 sammu (60 sekundit). Kaadrikaoduses jälgitakse viimast liuguri asendit; kiire järjest tulendus arvutatakse tagasi ainult, kui pinnit püsib vajutatuna. Kui purustamine toimub poolel teel, lõpetatakse tegutsemine ja aeg selles sammu. Lohutamine sihuti suhtelise nihke järgi; liugurile üheklõps ei muuda suunda.
- `field` on väljastaja genereeritud 2440 baiti suurune andmestik, mis sisaldab 8 baiti väikeseotsaga liikumisseemnet, 6 rühma, millest igas on 192 põimitult salvestatud kolmemõõtmelist valimispunkti, ning 64 järjestatud kahemõõtmelist kontuurpunkti. `Captcha3d(stage, track, hintCanvas)`-i kutsumisel kasutavad illustratsioon ja mäng ühist seadet, punktide puhverit ning kaadri tsüklit. Illustratsiooni lõuendi väljajätmise korral saab mängu eraldi debugida. Komponent ei pääse juurde õige palli numbrile ega võrgule.
- `onBreak(commands, input, x, y, elapsed)` saab operatsioonide logi, sisenditüübi, purustamiskoha ja algusest arvestatud möödunud millisekunte. `play` tagastab selle lehekülje monotoonse kellaja järgi algusnäidu, mida kasutatakse valimiseks. Kanga koordinaadistik on 1000 × 1260 (ülal on varutud 60 ühikut tagasiloenduse alale; Wasm-i taasesitusel on mõõt endiselt 1000 × 1200). Ajapiirangu ületamine või seadme kaotus töö ajal käivitab `onExpire()`; kahest tulemusest realizeerub ainult üks.
- Teema vahetamisel oodatakse esmalt `game.prepare()` valmimist, seejärel kutsutakse `game.play(field, onBreak, onExpire)`, kordkasutades kanga, mustrite puhvrit ja WebGPU torustikku. `game.stop()` lõpetab ainult jooksva mänguringi.
- `setActive(false)` vabastab klahve ja peatab joonistamise; aeg jätkab voolamist. Lahutamisel kasutatakse `drop()`.
- WebGPU ühtne renderdamine: udukogumute voolavus ja parallaks, kristallkera kestad ja punktimahutid, löögilaine soojusvalgus ja orbiiat jäänudkiirguskaarad, sihi katkestatud joon, kontsentriline hõljuv 6-ruuduline kaarekujuline terviseriba, tagasilugemise klaasrib, tulistamisnupp, vedeliku pinnal asuv tulistusplatvorm ja harunev maoksik. DOM-kiht hoiab alles ainult ligipääsetavad soojusalad, tekstid, klahvikaante ja juhendimullid; ilma 2D/SVG pildivaruta. Mudelid genereeritakse teravike ja pinnaproovide põhjal, kerge ruumilise moonutuse ja juhuslike hajusate punktidega. Ülesande genereerimisel kirjutatakse väikese nurga juhuslik kaldumine punktikoordinaatidesse. Mängus toimub horisontaalne pidev pöörlemine 360° ja vertikaalne edasi-tagasi võnkumine; iga mudel järgib legendi eelmääratletud baasoriendatsiooni; silindri, kuubi ja kolmnurgprisma ülakeha on esimeses kaadris näha. Juhusliku kaldumise ja võnkumise lisamisel hoitakse baasi suhtes kogu kalde alla 15°. Iga kera valib sõltumatult kiiruse ja suuna. Punktimahutid kasutavad poolläbipaistmatuid punkte; kaugus-distsants eristatakse sügavuse varjestuse, tooni ja heleduse abil. Sihtjoonega kontaktis olev esimene kera suurendatakse sujuvalt 1,25 korda, kera kesta muutub läbipaistvaks, säilitatakse peen heleda äär. Tabamisel kasutatakse endiselt algset raadiust. Igaülesandes laaditakse punktandmed ühe korra; jälgitakse kristallkera idendi järgi hüpete liikumist.
- Kristalllibeja heleda tsooni tsükkel kordub iga 1,6 s. WebGPU arvutab viimase poolsekundi lohutamise põhjal vedeliku pinna kaldu ja lainet. Tulistamisel muundub alus punaseks, vedeliku tase tõuseb ja moodustub vaht; peatamisel taastub kõik järk-järgult. Animatsioon taaskasutab olemasolevat toimingute logi.
- Tekstid tulevad komponenti sõnastikust. Libeja ja selgitus jagavad horisontaalset keskpunkti; keelenöörmisel uuendatakse paigal tekst, ligipäsetuse nimed ja tagasinloenduse numbrid.

## Iseseise veaotsing

WebC hoiustuses käivita `bun pkg/3d/src/_.js preview ui/Captcha3d`, et vaadata iseseisvalt ettevaadet, klõpsa taasesitamist. Kasuta `bun pkg/3d/src/_.js shot ui/Captcha3d` sihtimise, lennutee, löögi, asendusrühmituse ja maandumuse pildi kontrollimiseks.

- `js/aim.js` ühendab liuguri asendi, kiirdetekstuse ja keret suurendamisel nähtava lõikespunkti.
- `js/input.js` ühendab klaviatuuri ja näiditaja toimingud ning proovib simuleeritud sammude kaupa. `js/motion.js` arvestab osutusi, elu vähendamist ja asendusrühmitust.
- `js/pose.js` kirjutab simulatsiooni tulemused iga kaadri joonistamisandmetesse. `js/render.js` haldab WebGPU ressurse ja esitust. `js/crystal.js` värvib kere vastavalt järelejäänud elule.
