---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Design de Markdown com Máquina de Estados Zero-Regex e MathML sob Demanda

Para controlar o tamanho do bundle da primeira tela e eliminar o custo de retrocesso de expressões regulares complexas, implementamos a análise em `ui/markdown` inteiramente com base em uma máquina de estados de códigos de caracteres, carregando `ui/math` de forma adiada e sob demanda quando há fórmulas presentes.

## Pipeline Principal

1. Varredura da primeira linha e remoção de pares chave-valor do Frontmatter, preservando o título do documento original e os metadados de data
2. A máquina de estados em nível de bloco identifica títulos, tabelas GFM, listas de tarefas, GitHub Alerts e blocos de fórmulas `$$...$$`
3. A varredura em nível de linha identifica códigos entre crases, links, ênfases e fórmulas inline `$...$`, emitindo a marcação `has_math`
4. Após a limpeza e filtragem de segurança contra XSS de tags e atributos de protocolo perigosos, importe `ui/math` conforme necessário para carregar dinamicamente a folha de estilo de fonte matemática `18s` (configurável em `math.font` dentro de `site.nt`)
