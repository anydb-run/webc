# math 경량 LaTeX를 네이티브 MathML로 변환 및 필요 시 폰트 로드

의존성 없이 순수 JS로 구현된 LaTeX 수학 공식 파서 및 네이티브 MathML 컴파일러. 자체 호스팅 Latin Modern Math WOFF2 폰트와 필요 시 주입 툴이 내장되어 있습니다.

## 사용법

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// 클라이언트에서 @font-face 및 타이포그래피 스타일 필요 시 주입
mathFontEnsure()

// 정적 사이트 생성(SSG) 시 공식이 포함된 페이지에만 헤더 태그 주입
const head_tags = mathHeadHtml('/font/math.woff2')
```

## 특징

- 어휘 분석 및 AST 컴파일 결과로 네이티브 `<math>`, `semantics` 및 `<annotation encoding="application/x-tex">` 출력
- 위아래첨자, 분수, 근호, 행렬, `cases`, `align`, 그리스 문자 및 미적분 연산자 지원
- `font/math.woff2`(Latin Modern Math) 자체 호스팅, `ui/markdown`과 연동하여 필요 시 동적 로드. 공식이 없는 페이지는 폰트·스크립트 오버헤드 0
