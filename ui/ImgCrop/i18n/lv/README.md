# Atlasiet apgriešanas apgabalu sākotnējā attēlā

Noklikšķiniet uz augšējās samazinātās attēla versijas, lai ar piecām dažādām sākotnējā attēla malu attiecībām izmēģinātu apgriešanu. Mainot piemēru, izvēles rāmis atgriežas attēla centrā. Ar apakšējo augšupielādes ikonu var atlasīt vietējo attēlu.

Sākotnējais attēls proporcionāli aizpilda apgriešanas apgabala platumu. Ja attēla augstums pārsniedz 40 % no skatloga augstuma, to var pārlūkot, ritinot; mobilajā ierīcē var velkt uz augšu vai uz leju ārpus izvēles rāmja. Priekšskatījuma un augšupielādes pogas vienmēr atrodas zem apgriešanas apgabala.

Velcot izvēles rāmi, to pārvieto; velkot jebkuru stūri vai izmantojot divus pirkstus, maina tā izmēru. Noklikšķinot ārpus rāmja, tas pārvietojas uz šo vietu. Apakšā reāllaikā tiek parādīts apaļa profila attēla priekšskatījums; eksportējot tiek saglabāti kvadrātveida attēla visi četri stūri.

## Minimālais apgriešanas izmērs

`ImgCrop(dom, url, onReady?, min_size?)` ceturtais parametrs norāda apgriešanas rāmja minimālo malu garumu sākotnējā attēlā pikseļos; jānorāda pozitīvs vesels skaitlis. Pēc noklusējuma aprēķins balstās uz 128 px profila attēla attēlojumu 2× ekrānā, tāpēc minimālais malu garums ir 256 pikseļi. Visās ierīcēs tiek izmantots tas pats standarts, un norādītā vērtība tiek izmantota tieši.

Piemēram, `ImgCrop(dom, url, undefined, 320)` nosaka, ka izvēles rāmis jābūt vismaz 320 × 320 pikseļu liels. Ja kāda sākotnējā attēla mala ir īsāka par 320 pikseļiem, saskarne paziņos, ka jāizvēlas cits attēls. Ja nepieciešams, lai eksportētais 512 × 512 attēls neskalotu sākotnējo attēlu, norādiet `512`.

## Attēla saglabāšana

Saglabāšanas poga atrodas ārējā veidlapā. Kad lietotājs noklikšķina uz Saglabāt, izsaukējs ar `file()` iegūst apgriešanas rezultātu.

Fokusējot sākotnējo attēlu, ar virzības taustiņiem var pārvietot izvēles rāmi; turot nospiestu Shift, to var precīzi regulēt pa pikseļiem. Ar plusa taustiņu rāmi palielina, ar mīnusa taustiņu — samazina.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` var būt pašreizējā profila attēla adrese vai lokālās datnes īslaicīgā adrese. Attēliem no citām domēnu vietām attēlu servisam jāļauj pašreizējai lapai tos nolasīt, izmantojot CORS. Noklikšķinot uz augšupielādes ikonas, kas atrodas priekšskatījuma labajā pusē, var no jauna atlasīt JPG, PNG vai WebP attēlu.
- `onReady(ready)` ir opcionāls. Kad sākas ielāde vai attēla maiņa, tiek pārsūtīts `false`. Kamēr attēls tiek dekodēts, tiek rādīts [Load](https://webc.site/zh/ui/Load); `true` tiek pārsūtīts tikai tad, kad izmērs atbilst prasībām un priekšskatījums ir uzzīmēts.
- `stage` parāda sākotnējo attēlu un izvēles rāmi un pieņem tastatūras fokusu. `canvas` parāda apgriešanas priekšskatījumu.
- `file()` asinhroni atgriež 512 × 512 PNG failu. Ja attēls vēl nav gatavs, tiek atgriezts `null`. Komponents ir atbildīgs tikai par apgriešanu; augšupielādi veic izsaukējs.
- `unmount()` noņem komponentu un atbrīvo īslaicīgās adreses, kas radušās, mainot attēlu iekšienē. Ievadītās īslaicīgās adreses pēc atinstalēšanas atbrīvo izsaukējs.
