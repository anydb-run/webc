# markdown 정규식 없는 상태 머신 Markdown 파서

순수 JS 상태 머신으로 구현한 CommonMark / GFM / Frontmatter / Math Markdown 파서 및 HTML 컴파일러. 핵심 파싱 코드는 정규식이 전혀 없으며, 동형 HTML 보안 필터를 내장하고 필요에 따라 `ui/math`를 동적으로 임포트하여 수식을 렌더링합니다.

## 사용법

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)`와 `toHtml(md_text, opt)`는 렌더링 옵션을 공유합니다. `mdOptions()`를 호출할 때마다 독립적인 인스턴스가 생성됩니다.

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank`는 각각 줄 바꿈, 1단계 제목 제거, 제목 ID 생성, 외부 링크 새 창 열기를 제어합니다.
- `setPrefix(href_prefix, src_prefix = '')`는 링크와 리소스 접두사를 한 번에 설정하며, 리소스 접두사가 비어 있으면 링크 접두사를 재사용합니다.
- `setHrefResolve(resolve)`는 사용자 정의 링크 파싱 함수를 설정합니다. 시그니처는 `resolve(raw, is_img)`이며, `is_img`로 이미지 주소를 구분합니다. 비어 있지 않은 문자열을 반환하면 우선적으로 사용하고, 빈 값을 반환하면 접두사 결합으로 되돌아갑니다.
- `setMathRender(render)`는 수식 렌더링 함수를 주입합니다. 시그니처는 `render(tex, display)`이며, `display`가 true일 경우 블록 수준 수식을 렌더링합니다. 생략 시 기본 MathML을 반환합니다.
- `setMathFont(url)`은 비동기 렌더링 시 로드할 글꼴 스타일시트를 지정하며, 빈 문자열이면 로드를 비활성화합니다.
- `parse(md_text = '')`는 블록 수준 AST, `meta`, `has_math`를 반환합니다. `mdBrief(md_text = '')`는 `[title, body, meta]`를 반환합니다. `render(md_text = '', opt?)`와 `toHtml(md_text = '', opt?)`는 `{ html, title, desc, toc_li, meta, has_math }`를 반환합니다.

## 특징

- 브라우저, Node 및 Bun과 호환되는 순수 문자 기반 정규식 상태 머신
- Frontmatter（`tag`, `date`, `author`, `publish`만 인식하며, 모두 생략 가능; `tag`는 `#a #b` 또는 리스트 표기법 지원; `publish: false`로 지정된 페이지는 개발 모드에서 초안으로 미리보기하고, 프로덕션 빌드 시 제외; 제목은 첫 번째 H1만 추출）, GFM 테이블, 태스크 체크박스, GitHub Alert 인용 블록, 제목 앵커 TOC 지원
- 동형 상태 머신 XSS 필터를 내장하여 `javascript:`, `vbscript:`, 이미지 이외의 `data:`, 그리고 위험한 태그/이벤트를 차단합니다.
- `$100`과 같은 가격과 `$E=mc^2$` / `$$...$$`와 같은 인라인 수식을 자동으로 구분하며, 필요에 따라 `../math/_.js`를 동적으로 임포트합니다.
