# Sobre o WebC

O WebC é composto pelos pacotes de primitivas centrais `@webc.site/*` e pelos módulos distribuíveis `ui/`, mantendo a fronteira arquitetural de que "o conteúdo otimizado para SEO é renderizado diretamente de forma estática, enquanto a interatividade é hidratada em ilhas isoladas".

## Verificação de renderização sob demanda de fórmulas

Esta página contém fórmulas matemáticas. O servidor de construção e desenvolvimento as identificará automaticamente e injetará, conforme necessário, a folha de estilo de fontes matemáticas configurada no `site.nt` (`m.css` independente para `18s`) e as tags MathML nativas; páginas sem fórmulas não gerarão nenhum script de fórmula nem sobrecarga de carregamento de fontes.

A equação de energia inline $E = mc^2$ e a fórmula da sustentação $L = \frac{1}{2}\rho v^2 S C_L$, além da integral de Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Camadas da arquitetura

| Camada | Diretório | Responsabilidade |
| :--- | :--- | :--- |
| Primitivas de base | `pkg/` | Primitivas do Web DOM, i18n em tempo de compilação, Rsbuild, motor SSG |
| Módulos distribuíveis | `ui/` | Primitivas de estilo, utilitários em JS puro, componentes interativos, Markdown sem expressões regulares e MathML |
| Montagem de sites | `site/` | Regras de roteamento `site.nt`, templates de esqueleto em Pug, ilhas dinâmicas leves |
