---
publish: false
---

# Kristalvlieë en Boogbaanvegters

Die onafhanklike spel wys vyf vlieë. Sleep die vegter om te mik, hou ingedruk om te skiet. Elke treffer haal 'n energiesel af en die vlieë ontduik horisontaal.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` is 5761 bytes data wat deur die vraagkant gegenereer word, wat die aanvanklike bewegingsfasis en deurskakel gestoorde patroonhelderheid insluit. Die komponent kry nie toegang tot die korrekte antwoord, legende of netwerk nie.
- `onBreak(commands, input, x, y)` ontvang die bedieningsrekord, ingaftipe en breekposisie. Die koördinaatstelsel is 1000 × 1200. 'n Uityt ontset `onExpire()`. Net een van die twee uitkomste word ontset.
- `setActive(false)` los sleutels vry en stop die weergawe; tyd gaan aan. Onlaaiing gebruik `drop()`.
- WebGPU is verantwoordelik vir sterreneuels, kristalrefleksies en die vlie-romp. By verminderde dinamiese effekte, toestelverlies of sonder WebGPU word platte vlieë, patrone en dieselfde bedienings behou.
- Die teks word deur die komponent-leksikon verskaf. Die glybaan en beskrywing deel die horisontale middelpunt. By taalwisseling word die teks, toeganklikheidsname en omtel-syfers op die plek opdateer.
