# RPC에 로그인이 필요할 때 자동으로 로그인 창을 엽니다

`webc add Auth.hix`를 실행하여 [Auth](https://webc.site/zh/ui/Auth)와 RPC 어댑터를 설치합니다. 사이트 전체에서 [api의 init(url)](https://webc.site/zh/ui/api)을 이미 호출한 경우에는 계정 관리만 초기화하고 로그인 방식만 선택하면 되며, 팝업을 다시 바인딩할 필요가 없습니다.

## 단독 연결

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## 계정 인터페이스의 반환값

어댑터는 [Auth의 계정 인터페이스](https://webc.site/zh/ui/Auth)를 직접 사용합니다. 연결하여 생성된 RPC에서 각 함수가 성공했을 때의 결과는 다음과 같습니다.

- `accountLi()`는 `[uid, name, state, method, account?, avatar?]`로 구성된 배열을 반환하며, 빈 목록은 `[]`를 반환합니다. 타사 계정의 `method`는 플랫폼 ID이고, 플랫폼 이름은 프런트엔드에서 번역합니다. 선택 사항인 `avatar`는 아바타 주소입니다.
- `loginEmail(email, password)`와 `switchAccount(uid)`는 `[uid, name]`을 반환합니다. 휴대폰 비밀번호, SMS, 타사 로그인도 이 형식을 사용합니다.
- `signout(uid)`, `signoutAll()`, `forget(uid)`는 `ACCEPTED`(1)를 반환합니다. 작업이 거부되면 `REJECTED`(0)를, 로그인 시 계정이 등록되지 않았으면 `NOT_REGISTERED`(-1)를 반환합니다. 요청에 예외가 발생하면 그대로 던집니다.

## 로그인 팝업과 원래 요청

- `authHix()`는 `authDialog`를 RPC에 바인딩합니다. 사용자 정의 팝업을 사용할 때는 `init(dialog)`를 호출하며, 두 방식 모두 해제 함수를 반환합니다.
- `dialog()`는 `[result, close]`를 반환합니다. 로그인에 성공하면 `await result`로 `[uid, name]`을 얻고, 닫으면 `false`를 얻습니다. `close()`는 화면만 닫으며, 이미 제출된 로그인은 계속 실행됩니다.
- `NeedSignin`를 수신하면 동시 요청들이 하나의 팝업을 공유합니다. 각 요청은 여전히 원래 상태로 실패하며, 로그인 성공 후 비즈니스에서 재시도 여부를 결정합니다. 계정 관리가 초기화되지 않았으면 팝업을 띄우지 않습니다.
- 사이트를 전환할 때 `offDialog()`를 호출하여 팝업을 닫고 바인딩을 해제한 다음, `offEmail()`, `offAccounts()`, `offRpc()`를 호출하여 나머지 설정을 해제합니다.
