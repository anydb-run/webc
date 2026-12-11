---
title: Diseño de Markdown con máquina de estados sin regex y MathML bajo demanda
date: 2026-12-02T10:00:00Z
---

# Diseño de Markdown con máquina de estados sin regex y MathML bajo demanda

Para controlar el tamaño del paquete de la primera carga y eliminar el sobrecosto de retroceso de expresiones regulares complejas, implementamos el análisis completamente basado en una máquina de estados de códigos de carácter en `ui/markdown` y cargamos de forma diferida `ui/math` bajo demanda cuando hay fórmulas.

## Pipeline principal

1. Escaneo de la primera línea y extracción de pares clave-valor del Frontmatter, preservando los metadatos de título y fecha del documento original
2. La máquina de estados a nivel de bloque identifica títulos, tablas GFM, listas de tareas, GitHub Alert y bloques de fórmulas `$$...$$`
3. El escaneo en línea identifica código con comillas invertidas, enlaces, énfasis y fórmulas en línea `$...$`, y emite la marca `has_math`
4. Tras la limpieza segura de XSS que filtra etiquetas y atributos de protocolos peligrosos, se incorpora `ui/math` y la fuente autoalojada `math.woff2` bajo demanda
