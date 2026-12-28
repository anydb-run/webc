---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Deseño de Markdown con máquina de estados sen expresións regulares e MathML baixo demanda

Para controlar o tamaño do paquete da primeira pantalla e eliminar o custo de retroceso das expresións regulares complexas, implementamos en `ui/markdown` a análise integramente mediante unha máquina de estados baseada en códigos de caracteres e, cando existen fórmulas, cargamos de forma diferida e baixo demanda `ui/math`.

## Fluxo de traballo principal

1. Escaneo da primeira liña e extracción das pares clave-valor do Frontmatter, conservando o título do documento orixinal e os metadatos da data
2. A máquina de estados a nivel de bloque identifica títulos, táboas GFM, listas de tarefas, alertas de GitHub e bloques de fórmulas `$$...$$`
3. O escaneo a nivel de liña identifica código entre crases, ligazóns, énfase e fórmulas inline `$...$`, e xera a marca `has_math`
4. Despois de limpar e filtrar mediante XSS as etiquetas perigosas e os atributos de protocolo, importar segundo sexa necesario `ui/math` para cargar dinamicamente a folla de estilos da fonte matemática `18s` (configurable mediante `math.font` en `site.nt`)
