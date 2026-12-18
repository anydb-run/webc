# Daudzkārtu binārā klikšķu izvēles CAPTCHA

Izmantojot `@i18n.site/icode` binārās kodēšanas protokolu, noklikšķināšanas CAPTCHA komponents ar iebūvētu `POST /captcha` izaicinājuma saņemšanu, atjaunināšanu tajā pašā vietā neveiksmes gadījumā, reāllaika pārrakstīšanu starp vairākām valodām un FIFO secīgu uznirstošo logu rindu. Pielāgots `hix` ietvara servera puses CAPTCHA starpārsteklei un aktīvajai validācijai ar `reqCap`.

- Piestiprināšana: `Captcha(dom, onSubmit, opt_li?)` atgriež atinstalēšanas funkciju. Ar `POST` pieprasījumu no `CAP_PATH` (noklusējuma vērtība: `/captcha`) tiek saņemts `Challenge` kadrs; pēc noklikšķināšanas pabeigšanas tiek kodēts `(Seed, Vec<(u16, u16)>)` un izsaukts `onSubmit(frame, signal)`: ja atgriež `Uint8Array`, izaicinājums tiek atjaunināts tajā pašā vietā; ja atgriež `false`, izaicinājums tiek saņemts no jauna; ja atgriež `true` vai `undefined`, tiek sasniegts pabeigšanas stāvoklis un tiek izsaukts `CAP_DONE`.
- Uznirstošais logs: `captchaOpen(onSubmit, opt_li?)` palaiž CAPTCHA stikla uznirstošajā logā un tālāk nodod `onSubmit`. Pabeigšanas gadījumā atgriež `true`, bet uznirstošā loga aizvēršanas vai ārējā `CAP_SIGNAL` pārtraukšanas gadījumā atgriež `undefined`.
- Integrācija: `captchaSolver(opt_li?)` atgriež `[handler, abort]` — FIFO secīgo uznirstošo logu apstrādātāju; `captchaSolve` ir noklusējuma eksemplārs, ko var tieši ievadīt `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Vienlaikus izraisot vairākus CAPTCHA pieprasījumus, uznirstošie logi tiek atvērti secībā „kurš pirms, tas labāks"; ja rindā gaidošo izsaukumu pārtrauc `AbortSignal`, tas nekavējoties beidzas, neapturot pašreizējo uznirstošo logu, bet pašreizējā aktīvā izsaukuma pārtraukšana vai uznirstošā loga aizvēršana pārslēdz uz nākamo gaidošo vienumu.
- Kodēšana un dekodēšana: `js/codec.js` atkārtoti izmanto `@i18n.site/icode` eksportētos `challengeDecode` un `clickEncode`; koordinātas tiek nodotas tieši kā skaitļu masīvs.

## Konstantas opcijām (`[[atslēga, vērtība], ...]`)

- `CAP_PATH`: `POST` ceļš vai adrese izaicinājuma kadra saņemšanai; noklusējuma vērtība — `/captcha`.
- `CAP_CHALLENGE`: opcionāls iepriekš ielādēts binārais izaicinājuma kadrs `Uint8Array`; ja izanalizēšana neizdodas, automātiski atgriežas pie `CAP_PATH`.
- `CAP_DOM`: opcionāls mezgls, kuram piestiprināts uznirstošais logs.
- `CAP_SIGNAL`: opcionāls `AbortSignal`; pārtraukšanas gadījumā aizver uznirstošo logu un atceļ neizpildītos pieprasījumus.
- `CAP_DONE`: opcionāla pabeigšanas atgriezeniskā saite, kas tiek izsaukta pēc apstiprināšanas stāvokļa ekrāna beigas.
- `SOLVER_FN` / `SOLVER_ABORT`: konstantes, kas apzīmē `captchaSolver()` atgrieztā tupļa indeksus.
