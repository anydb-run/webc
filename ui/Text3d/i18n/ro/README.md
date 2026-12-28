# Text 3D multilingv

Conturul este sincronizat între text și glife. Pe stratul de bază se aplică mai întâi hașurarea oblică; apoi se ridică distanțierele mai joase și scheletul holot al strătului superior, după care se injectează culoarea solidă de jos în sus. La închidere, stratul de bază se estompează, hașurarea oblică apare doar în interiorul trăsăturilor stratului de bază, iar contrapunctul glifelor rămâne transparent. Fonturile, legăturile și încadrarea pe rând sunt gestionate de navigator; textul pe mai multe rânduri limitează înălțimea de ridicare la marginea superioară a formelor glifice reale.

Este suficient să plasați un fișier `.Brief` care conține exclusiv text, lângă [logotipul 3D](../../../Word3d/i18n/zh/README.md). La utilizarea izolată, gazda furnizează dispozitivul, [parametrile logotipului](../../../wgpu/draft/letter.js) și bucla de cadre.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Înainte de inițializare, scrieți în `pose` cele trei culori ale gradientului de suprafață și culoarea peretelui lateral. În fiecare cadru, actualizați parametrii și apelați `draw(progress, force)`; progresul de scriere ia valori de la 0 la 1. Modificările de dimensiune, font sau traducere activează refacerea tiparului de către gazdă.
- După trimiterea pe canvas, preia nodul de text original, fără a suprapune un al doilea strat de text. Apelați `hide()` când gazda este invizibilă sau când efectele dinamice sunt reduse, iar `dispose()` la dezinstalare. Textul gol, conținutul multi-nod și mediile în care nu se poate crea un canvas păstrează tiparul original.
- [Trăsăturile chinezesti](../../js/han.js) controlează doar ordinea apariției. Fiecare pereche de cifre hexazecimale reprezintă pe rând coordonatele orizontală și verticală; spația indică ridicarea pensulei. Caracterele neconfigurate se desfășoară pe glif în ordinea de citire, iar ligaturile și simbolurile combinate păstrează tiparul pe tot rândul.
