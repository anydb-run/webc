# scan 문자 스캔 및 이스케이프

Markdown 및 수식 파서에서 함께 사용하는 순수 JS 도구입니다. 필요에 따라 가져오며 파서, 스타일 또는 글꼴은 로드하지 않습니다.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

인덱스는 JavaScript 문자열의 UTF-16 코드 단위로 계산되며, `slice`에 직접 전달할 수 있습니다.

- `scanWhile(src, i, match)`는 `i`부터 시작하여 `match(문자 코드)`를 만족하지 않는 첫 번째 위치를 반환하며, 끝까지 스캔한 경우 문자열 길이를 반환합니다.
- `skipWs(src, i)`는 공백과 탭을 건너뜁니다. `runEnd(src, i, cc)`는 이미 일치한 문자부터 시작하여 연속된 동일 문자의 종료 위치를 반환합니다.
- `pairEnd(src, start, left, right, skip, stop)`은 왼쪽 괄호 다음 위치부터 시작하여 짝을 이루는 오른쪽 괄호의 위치를 반환합니다. 중첩 및 백슬래시 이스케이프를 지원하며, 오른쪽 괄호가 없으면 `-1`을 반환합니다. 선택 사항인 `skip(src, i, cc)`는 건너뛸 마지막 인덱스를 반환하고, `stop(cc)`는 최상위 수준에서 조기 종료를 허용하며 중첩 상태에서 트리거되면 `-1`을 반환합니다.
- `escHtml(text)`는 HTML 텍스트의 특수 문자를 이스케이프합니다.
