# 서드파티 인증 로그인 플러그인

[Auth](../Auth/)를 대상으로 하는 독립적인 서드파티 계정 로그인 플러그인으로, 필요에 따라 인증 콜백과 플랫폼 목록을 주입하며 로그인 폼을 열 때 [DropBar](../DropBar/)를 동적으로 로드합니다.

## 사용법

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- 매개변수는 위치 순서대로 전달합니다: `(authorize, provider_li)`.
- 각 항목의 형식은 `[표시 이름, CSS 클래스명, 플랫폼 숫자 ID]`이며, ID는 `1`부터 `8`까지를 피해야 합니다.
- `provider_li.js`에는 자주 사용되는 9개 플랫폼과 관련 아이콘 스타일이 내장되어 있습니다. 사용자 정의 플랫폼을 사용할 경우 이 파일을 가져오지 않아도 됩니다.
