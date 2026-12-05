# 모달 팝업(오버레이, 닫기 버튼 및 Esc 키로 닫기 지원)

중앙 정렬된 퍼블 글래스 모달 오버레이로, 커스텀 카드 내용 및 닫기 콜백을 지원합니다.

## 사용 예제

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, '알림 내용')
  $add(card, title)
  return () => {}
})
```

## 매개변수 설명

- `render(card, boxClose)`: 모달 콘텐츠를 마운트하고 정리 클로저를 반환할 수 있습니다
- `dom`: 마운트 대상 컨테이너로, 기본값은 `$root()`
- `cls`: 루트 노드 `.Box`에 추가할 클래스명(예: `Wide` 와이드 모달)
- `onClose`: 모달이 닫힌 후의 알림 콜백
- `closable`: 오버레이, 우측 상단 버튼, `Esc` 키로 닫기를 허용할지 여부, 기본값 `true`
