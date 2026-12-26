# Cod de verificare pentru zbor prin nebuloasă

Priviți legenda dinamică portocalie de pe cartea cu fundal alb, trageți avionul de luptă de mai jos pentru a viza discul zburător cu același model și apăsați pentru a trage. Lovirea continuă a aceluiași disc zburător timp de 300 de milisecunde scade o casetă. La eliberare, retragere sau schimbarea țintei, partea nededucată a barei de sănătate revine. La a doua scădere a sănătății, discul zburător alege aleatoriu unul dintre celelalte patru discuri zburătoare pentru a schimba poziția. Urmați marginea luminoasă pentru a reviza modelul inițial; scăderea a patru casete distruge discul zburător. Fiecare rundă durează 25 de secunde. Bara de numărare inversă trece de la verde la galben, iar în ultimele 5 secunde devine roșie și clipște ușor. După distrugerea unei ținte greșite, eșecul verificării sau expirarea timpului, cartea cu fundal alb afișează „Verificare eșuată". Faceți clic pe „Faceți clic aici pentru o altă rundă" pentru a obține o nouă problemă.

- Pe ecranul tactil, puteți viza și trage simultan cu două degete. Pe desktop, trageți avionul de luptă cu mouse-ul; apăsați tasta F sau butonul de tragere pentru a trage.
- Dacă preluarea problemei, decodarea legendei sau așteptarea pentru trimitere depășesc 8 secunde, operațiunea curentă este întreruptă; trebuie să faceți clic pentru a reîncerca și a prelua o nouă problemă. Operațiile deja trimise nu sunt retransmise automat.
- La pierderea focusului, eșantionarea și desenarea se opresc. În așteptarea activării ferestrei, este afișat un buton de pornire; după reobținerea focusului, procesul se reia automat. Numărarea inversă continuă; dacă s-a expirat timpul limită, la revenirea pe pagină, rămâneți tot pe pagina de repetare.
- Săgeata portocalie indică legenda SVG bidimensională. Modelul de particule tridimensionale din discul zburător pornește de la un unghi aleatoriu și se rotește o tură completă în jurul axei verticale, afișat în buclă. Jocul este randat prin [Captcha3d](../Captcha3d); la schimbarea limbii, se păstrează problema curentă, poziția de vizare și progresul.

## Integrare

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` returnează `[id, hint, field]`. ID-ul întrebării are 16 octeți, ilustrația este un SVG Blob, iar datele jocului sunt un Uint8Array.
- `submit(id, commands, trace, signal)` returnează `[PASS]` sau `[RETRY]`. Răspunsul de eșec nu include o problemă nouă. Excepțiile de rețea sunt aruncate direct.
- `commands` conține un octet la fiecare 50 de milisecunde. Traiectoria este `[tip de intrare, durată în milisecunde, puncte de eșantionare]`, fiecare punct incluzând timpul scurs de la trimitere, coordonatele orizontale și verticale relative la pânză și un marker de întrerupere. Doar în timpul activității acestei întrebări se înregistrează întregul pointer al paginii, păstrându-se maximum 63 de puncte. Dacă nu se primește niciun eveniment de mișcare, lista de puncte este goală.
- Apelați `unmount()` pentru a curăța ascultătorii, animațiile, adresa ilustrației și cererile neterminate. Închiderea ferestrei pop-up returnează false; la succes, returnează true.

Demonstrația locală apelează Wasm într-un Worker, fiind potrivită pentru testarea operațiunilor. Pentru validarea pe server, utilizați [Captcha.api](../Captcha.api).
