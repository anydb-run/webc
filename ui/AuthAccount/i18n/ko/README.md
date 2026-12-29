# 다중 계정 관리 플러그인

[Auth](../Auth/) 대상 독립형 계정 목록 및 전환 플러그인으로, 미등록 시 [ManageList](../ManageList/)、[Avatar](../Avatar/)、[Pop](../Pop/) 및 [Scroll](../Scroll/)를 로드하지 않습니다.

## 사용법

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- 선택 파라미터 `renderAvatar(dom, avatar)`로 아바타 렌더링을 커스텀할 수 있으며, 생략 시 기본적으로 [Avatar](../Avatar/)를 사용합니다.
- 목록에서 로그아웃된 계정의 재로그인 동작은 현재 등록된 채널과 제3자 플러그인에 의해 동적으로 결정됩니다.
- 이 플러그인이 등록되지 않으면 `Auth`가 바로 로그인 폼으로 진입하며 계정 목록과 목록으로 돌아가기 버튼이 표시되지 않습니다.
