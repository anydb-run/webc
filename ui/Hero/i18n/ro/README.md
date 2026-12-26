# Dispoziție adaptivă a secțiunii hero de pe pagina de start

Pe ecranele late, titlul, descrierea și butoanele de acțiune se așază în stânga, iar sigla în dreapta. Pe ecranele înguste, sigla și titlul sunt aliniate orizontal în centru, iar descrierea și butoanele ocupă fiecare câte o linie. La comutarea dispoziției, nodurile existente și starea animațiilor se păstrează.

## Exemplu de integrare

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">O nouă paradigmă de dezvoltare creată pentru inteligența artificială</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Toate componentele</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentație</a>
      </div>
    </div>
  </div>
</section>
```

## Puncte cheie de utilizare

- Componenta furnizează doar stiluri; nu este necesară apelarea unei funcții de montare. Sigla poate fi o imagine sau un container care conține un canvas. Interacțiunea și curățarea sunt responsabilitatea utilizatorului.
- Descrierea și zona de acțiuni pot fi omise. Pe ecranele înguste, cele două butoane au aceeași lățime, iar un singur buton ocupă întreaga zonă de acțiuni. Textele lungi pot fi înfășurate pe mai multe linii.
- Setați `--hero-title` și `--hero-title-sm` pe nodul rădăcină pentru a ajusta dimensiunea fontului titlului pe ecranele late, respectiv înguste. Butonul principal păstrează `--bg-main`.

## Folosirea logotipului de brand

Se adaugă `Branded` pe nodul rădăcină, textul titlului fiind păstrat prin `<h1><span>nume-marcă</span></h1>`, iar `--hero-aspect` este setat la raportul lățime-înălțime al logotipului. Codul sursă SVG al logotipului este importat prin JS `?raw` și transmis către [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` nu mai este utilizat. Pe ecrane înguste, din lățimea totală se scade spațiul inter-elemente, iar rezultatul se împarte la raportul lățime-înălțime al logotipului plus unu, obținându-se înălțimea comună a iconei și a logotipului. Dacă iconița are margini transparente egale pe toate cele patru laturi, proporția marginii per latură se specifică prin `--hero-inset`. Pe ecrane late, iconița se aliniază la înălțimea conținutului din stânga, cu dimensiunea limitată când spațiul nu este suficient. În modurile de tipărire și de forțare a culorilor se afișează titlul original.

`--hero-wide` și `--hero-narrow` controlează, respectiv, lățimea maximă a zonei de text pe ecran larg (limba chineză) și a întregului grup de conținut pe ecran îngust. Introducerea folosește `--hero-ink` și `--hero-edge` pentru a controla culoarea textului și a marginii inferioare. Șablonul oferă `--hero-chars` la nodul rădăcină ca valoare inițială pentru primul ecran, în funcție de lungimea traducerii curente; când `heroView` este activat, se montează simultan componenta de script pur [textFit](../../../textFit/i18n/zh/README.md), care prin măsurare pe un canvas off-screen și programare dinamică calculează automat valoarea cea mai potrivită pentru lățimea fiecărei limbi a `--hero-size`. Caracterele chineze full-width au minim 16 pixeli, pe ecran îngust maxim 22 pixeli, pe ecran larg maxim 26 pixeli; frazele scurte sunt aliniate prin spațiere între caractere.

Când titlul trebuie să se miște odată cu iconița, se utilizează structura de titlu din [Word3d](../../../Word3d/i18n/zh/README.md). Imaginea de rezervă statică este transmisă prin JS de [Stage3d](../../../Stage3d/i18n/zh/README.md) și este montată la necesitate. [Text3d](../../../Text3d/i18n/zh/README.md) trasează contururile în ordinea de citire, în sincronizare cu colorarea logotipului. La dezactivarea efectelor dinamice se afișează textul original.
