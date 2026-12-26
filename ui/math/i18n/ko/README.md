# math 경량 LaTeX를 네이티브 MathML로 변환 및 필요 시 폰트 로드

순수 JS로 LaTeX 수식을 네이티브 MathML로 컴파일합니다. [Markdown](../../../markdown/i18n/zh/README.md)와 [scan](../../../scan/i18n/zh/README.md)의 문자 스캔, 괄호 매칭 및 이스케이프 로직을 공유하며, 서드파티 파서 의존성이 없습니다.

## 연동 요점

최소 호출 `mathml(tex)`은 인라인 수식의 HTML 문자열을 반환합니다. 단독 줄로 표시하려면 두 번째 인수로 `true`를 전달합니다. 브라우저 환경에서는 `mathFontEnsure(url)`로 폰트를 로드할 수 있으며, 정적 페이지에서는 `mathHeadHtml(url)`로 헤더 내용을 생성합니다.

## 사용법

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// 정적 사이트 생성(SSG) 시 수식이 포함된 페이지에서만 site.nt math.font 설정에 따라 헤더 태그를 주입
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## 특징

- 최상위 표현식을 하나씩 파싱하여 출력하고, `<annotation encoding="application/x-tex">` 내에 수식 소스를 보존
- 위아래첨자, 분수, 근호, 행렬, `cases`, `align`, 그리스 문자 및 미적분 연산자 지원
- 모듈을 임포트할 때 `18s@0.2.26/m.css`를 자동으로 동적 로드하며, 사이트는 `site.nt`의 `math.font`를 통해 설정을 덮어쓸 수 있고, 수식이 없는 페이지에서는 폰트 및 스크립트 오버헤드가 없습니다

## 파라미터 및 내보내기

- 기본 내보내기는 `mathml(tex, block = false)`입니다. `tex`는 LaTeX 소스이며, `block`이 true일 경우 `display="block"`을 추가하고 네이티브 MathML 문자열을 반환합니다.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: 문서에 폰트 스타일시트와 기본 타이포그래피 규칙을 주입합니다. `doc`가 없으면 `false`를 반환합니다. 최초 주입 시 `true`를 반환하고, 이미 존재하거나 동일한 내용의 스타일이 있으면 `false`를 반환합니다. 다른 `css_url`을 전달하면 기존 링크 주소가 업데이트됩니다.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: 정적 페이지 헤더에 사용되는 `<link data-webc-math>`와 인라인 `<style data-webc-math>` 문자열을 생성합니다.
- 상수 `MATH_CSS`, `MATH_CSS_URL`, `MATH_FONT_FAMILY`를 내보내며, 각각 기본 타이포그래피 규칙, 기본 폰트 주소, 폰트 패밀리 이름 `m`을 제공합니다.
