# По потреби комбинујте подешавања налога

За креирање странице подешавања користите `init(load)`, а поља додајте редом приказивања помоћу `push`. Свака инстанца се конфигурише засебно; поља која нису додата не приказују се. За минималну конфигурацију довољно је једно поље.

```js
const settings = init(load).push(nameField(rename))
```

При отварању странице подешавања најпре се приказује `Load`, а након што подаци буду спремни приказује се преглед. Мени и дијалог за потврду брисања учитавају се тек при отварању листе контаката; током учитавања приказује се `Load`. Компоненте за унос броја телефона, кода за потврду, лозинке или обрезивање слике учитавају се тек при уласку на страницу за уређивање. Током чекања можете се вратити, а закаснели резултати неће преписати тренутну страницу.

Прекидач „Већ постоји аватар“ у примеру служи за поређење два начина приступа: отпремања и обрезивања. Ако се искључи, а затим поново укључи, вратиће се последњи сачувани аватар. Прекидач утиче само на пример; при интеграцији стање приказивања одређује адреса аватара у подацима.

## Комбинована поља

`push(...field_li)` враћа исту функцију за монтирање и подржава ланчано позивање. Ако се поља додају док је страница отворена, постојећи уноси и обрнути бројач за кодове за потврду чувају се.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` је `init` из [Auth](https://webc.site/zh/ui/Auth). Можете и директно позвати `const unmount = settings(dom, uid, onSaved, onBack)`. Када се пренесе `onBack`, на почетној страници се приказује дугме за повратак. Након успешног чувања, опционална функција `onSaved` обавештава спољашњи систем да освежи листу налога. При напуштању странице позовите `unmount()`.

## Начини уређивања

- Када аватар не постоји, приказује се „Аватар“; кликом на текст или оловку директно изаберите слику. Када аватар већ постоји, кликом на слику или оловку отворите [ImgCrop](https://webc.site/zh/ui/ImgCrop) и можете поново обрезатьи или заменити слику. Аватар се ажурира тек након чувања.
- Корисничко име се уређује на месту помоћу [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter сачува, Esc поништава.
- Лозинка и контакт подаци уређују се на засебним страницама. При повратку се одбацује несачуван садржај. Почетна страница подешавања приказује само главну е-пошту и главни број телефона.

## Учитавање података

`load(uid, signal)` враћа `[корисничко име, листа е-пошта, листа бројева телефона, адреса аватара, да ли је подешена лозинка]`. Сваки контакт је у формату `[вредност, да ли је главни]`. За сваку врсту контаката постоји тачно један главни унос; празна листа се означава са `[]`, а одсуство аватара са празним низом. Не враћајте лозинку.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` је кориснички ID реда чија су подешавања отворена и може се разликовати од тренутног налога. Сервер треба да на основу тог ID-а провери статус пријављивања и дозволе за радње. У случају неуспеха учитавања могуће је покушати поново; при напуштању странице подешавања учитавање се прекида, а закаснели резултати занемарују се.

## Čuvanje podataka

Kop-back funkcija može direktno vratiti rezultat ili Promise. Osim kod slanja i slanja koda za potvrdu, uspešno čuvanje vraća `1`, odbijanje vraća `0`, a izuzetak zahteva se direktno bacuje. Pri neuspehu unos se zadržava. Tokom čuvanja ponovno slanje je onemogućeno. Nakon povratka ili zatvaranja modalnog prozora, već poslate operacije se nastavljaju izvršavati, a nakon uspeha i dalje se notifikuje spoljašnje osvežavanje.

- `rename(uid, name)` čuva korisničko ime sa uklonjenim razmacima na početku i kraju, što odgovara imenu za prikaz u listi naloza.
- `upload(uid, file)` prima iseckan PNG fajl veličine 512 × 512. Pri uspehu vraća URL avatara za prikaz, pri neuspehu prazan string. Prikaz avatara može se prilagoditi pomoću `avatarField(upload, renderAvatar)`, gde `renderAvatar(dom, url)` vraća funkciju za uklanjanje. URL avatara mora biti čitljiv sa platna. Ako je vrednost za prikaz identifikator resursa, može se prosluti i treći parametar `source(value, container)` koji vraća URL slike za čitanje.
- Četvrti parametar u `avatarField(upload, renderAvatar, source, min_size)` određuje minimalnu dužinu ivice isečka na originalnoj slici. Podrazumevano se za prikaz u 2× razini zadržava 256 piksela. Kada se koristi podrazumevana renderizacija, može se napisati kao `avatarField(upload, undefined, undefined, 320)`. Ako dekodovanje slike ne uspe ili je dimenzija premala, čuvanje nije moguće.
- `changePassword(uid, current, next)` Мења лозинку. При првом постављању лозинке `current` је празан низ. Интерфејс проверава нову лозинку двапут, а сервер проверава тренутну и нову лозинку.

## Више адреса е-поште и бројева телефона

Обе врсте контакт-података користе исти скуп радњи. Првим кликом на оловку податак се директно додаје. Ако већ постоји запис, кликом на оловку отвара се листа за управљање, а дугме са знаком плус на дну омогућава додавање додатних записа. Сваки запис се може уређивати. Преко менија осталих ставки могу се поставити као главне или потврдити за брисање. Да би се главна ставка обрисала, прво треба другу ставку поставити као главну.

- `send(uid, value, signal)` Шаље код за потврду на нову адресу е-поште или број телефона и враћа број секунди чекања пре следећег покушаја. У случају неуспеха шаље изузетак. Отказивање уређивања прекида слање. Бројеви телефона садрже међународни позивни број, на пример `+8613900000000`.
- `save(uid, previous, value, code)` Проверава и додаје или замењује контакт-податак. При додавању `previous` је празан низ, а прва ставка се аутоматски поставља као главна. При замењивању претходно стање главне ставке се задржава.
- `primary(uid, value)` Поставља задату ставку као једину главну ставку те врсте. Претходна главна ставка остаје као обична ставка.
- `remove(uid, value)` Брише неглавну ставку.

## Проширења

`settings.push(customField)` Додаје прилагођену компоненту. `customField(dom, uid, profile, onSaved, open)` прима чвор за монтирање, кориснички ID, тренутни профил, повратну функцију за освежавање и функцију за отварање подстранице. Компонента може обухватати [EditRow](https://webc.site/zh/ui/EditRow); након успешног чувања позива се `onSaved?.()`, а враћа функцију за уклањање којом се ослобађају њени слушалици и ресурси.

Позивом `open(view)` отвара се подстраница. `view(body, setTitle, back)` монтира садржај у `body`, позивом `setTitle(text)` ажурира наслов и враћа функцију за уклањање. `back()` се позива након успешног чувања или отказивања. За вишеструке нивое страница може се помоћу `open(view, previous)` одредити како да се претходна страница поново изгради; ако се изостави, враћа се почетна страница подешавања.
