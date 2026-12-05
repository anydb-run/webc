# 스택형 경량 메시지 알림 바(일반 및 오류 상태 지원)

화면 우측 상단에 수동으로 닫거나 자동으로 사라지는 메시지 플로팅 바를 중첩하여 표시하며, Web 및 Lynx와 호환됩니다.

## 사용 예시

```js
import { toast, toastErr } from './Toast/_.js'

toast('변경 사항이 저장되었습니다', 3)
toastErr('네트워크 요청 실패')
```

## 매개변수 및 내보내기

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: 알림 바를 표시하고 닫기 함수인 `close()`를 반환하며, `timeout_s = 0`일 경우 자동으로 닫히지 않습니다
- `toastErr(msg_or_render, timeout_s = 5, dom)`: 빨간색 오류 스타일의 알림 바를 표시합니다
- 기본 내보내기는 `toast`와 동일합니다
