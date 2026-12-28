# Disposición adaptativa da primeira pantalla da páxina de inicio

Na pantalla ancha, o título, a descrición e os botóns de acción van á esquerda, e o logotipo á dereita. Na pantalla estreita, o logotipo e o título van lado a lado e centrados, e a descrición e os botóns ocupan cada un unha liña. Ao cambiar de disposición, mantéñense os nodos orixinais e o progreso das animacións.

## Exemplo de integración

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Un novo paradigma de desenvolvemento para a intelixencia artificial</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Todos os compoñentes</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentación</a>
      </div>
    </div>
  </div>
</section>
```

## Puntos clave de uso

- O compoñente só fornece estilos; non é necesario chamar a ningunha función de montaxe. O logotipo pode ser unha imaxe ou un contedor cun canvas. A interacción e a limpeza son responsabilidade do desenvolvemento.
- A descrición e a zona de accións poden omitirse. Na pantalla estreita, dous botóns teñen a mesma anchura e un único botón ocupa toda a zona de accións. Os textos longos poden cambiar de liña.
- Estableza no nodo raíz `--hero-title` e `--hero-title-sm` para axustar o tamaño do título na pantalla ancha e na estreita. O botón principal herda `--bg-main`.

## Uso do logotipo de marca

Engadir `Branded` ao nodo raíz, usar `<h1><span>nome da marca</span></h1>` para conservar o texto do título e establecer `--hero-aspect` como a relación de aspecto do logotipo tipográfico. A fonte SVG do logotipo tipográfico impórtase mediante JS `?raw` e pásase a [Word3d](../../../Word3d/i18n/zh/README.md); xa non se usa `--hero-word`. En pantallas estreitas, réstase a marxe ao ancho total e divídese pola relación de aspecto do logotipo tipográfico máis un, obténdose así a altura común do icono e do logotipo. Se o icono ten un espazo transparente uniforme nos catro lados, especifique a proporción do espazo dun só lado con `--hero-inset`. En pantallas amplias, o icono colócase en función da altura do contido da esquerda e limítase o tamaño cando non hai bastante espazo. Nos modos de impresión e cor forzada móstrase o título orixinal.

Os `--hero-wide` e `--hero-narrow` controlan, respectivamente, o ancho máximo da zona de texto en pantalla ancha en chinés e o do contido completo do grupo en pantalla estreita. O resumo usa `--hero-ink` e `--hero-edge` para controlar a cor da tinta e a do bordo inferior. A plantilla fornece `--hero-chars` no nodo raíz en función da lonxitude da tradución actual como valor inicial da primeira pantalla; ao activar `heroView`, monta simultaneamente o componte de script puro [textFit](../../../textFit/i18n/zh/README.md), que mediante medición nun canva fora de pantalla e programación dinámica calcula automaticamente o `--hero-size` máis axeitado ao ancho de cada lingua. Os caracteres de ancho completo en chinés teñen un mínimo de 16 píxeis; en pantalla estreita o máximo é de 22 píxeis e en pantalla ancha de 26 píxeis; as frases curtas alíñanse mediante espazamento entre caracteres.

Cando o título deba moverse co icono, use a estrutura de título do [logotipo tipográfico tridimensional](../../../Word3d/i18n/zh/README.md). A imaxe estática de reserva introdúcese por JS dende [Stage3d](../../../Stage3d/i18n/zh/README.md) e móntase cando sexa necesario. O [resumo tridimensional](../../../Text3d/i18n/zh/README.md) traza as liñas na orde de lectura e colorease en sincronía co logotipo. Cando se desactiven os efectos dinámicos, móstrase a tradución orixinal.
