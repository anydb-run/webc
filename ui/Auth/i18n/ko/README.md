# 플러그인식 로그인 및 계정 셸

`Auth`는 로그인, 가입, 비밀번호 재설정 팝업 및 내장 플로우 오케스트레이션을 담당하며, 자체적으로 특정 채널, 제3자 플랫폼 또는 계정 목록 구현을 포함하지 않습니다. 상태 관리, 브로드캐스트 및 프로토콜 상수는 순수 스크립트 모듈 [user](../user/)에 위치하며, 구체적인 기능은 `use(...)`를 통해 필요 시 등록됩니다：

- [AuthAccount](../AuthAccount/)：다중 계정 목록, 전환, 로그아웃 및 제거
- [AuthMail](../AuthMail/)：이메일 비밀번호 로그인, 가입 및 비밀번호 재설정
- [AuthSms](../AuthSms/)：휴대폰 비밀번호 로그인, SMS 인증 코드 로그인, 가입 및 비밀번호 재설정
- [AuthOauth](../AuthOauth/)：제3자 계정 OAuth 로그인

## 로드 및 전환

- 열 때 계정과 로딩 화면을 병렬로 읽습니다. 계정 스냅샷이 이미 있으면 해당 단계로 바로 진입합니다.
- 현재 단계의 탭 바, 서브 메뉴, 입력 필드를 병렬로 로드하며 [Load](../Load/)를 공유합니다. 로그인 방식으로 전환할 때, 이미 로드된 탭 바는 여전히 조작할 수 있고, 단계를 떠난 후에는 늦게 도착한 결과를 무시합니다.
- 서드파티 로그인을 활성화하면 인가 버튼과 로그인 폼을 병렬로 로드합니다. 폼이 사용 가능해지면 즉시 입력할 수 있으며, 인가 버튼 로딩에 실패하면 개별적으로 재시도할 수 있습니다. 서드파티 로그인만 사용 가능한 경우에는 이를 통해 로딩 안내를 표시합니다.
- 휴대폰 국가/지역 코드, 인증 코드, 약관 내용은 요구 시 로드합니다. 이미 로드된 로그인 방식으로 다시 전환할 때는 캐시를 바로 재사용합니다.

## 기본 사용법

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- 단일 로그인 방법만 활성화된 경우(예: `AuthMail`만 등록)에는 상단에 `TabLine` 전환 바가 표시되지 않습니다。
- 가입 또는 비밀번호 재설정에서 사용 가능한 채널이 하나만 있는 경우, 클릭 시 해당 폼으로 직접 이동하며 채널 선택 페이지를 생략합니다. 두 개 이상의 채널이 있는 경우 동적 선택 페이지를 표시하고, 사용 가능한 채널이 없는 경우 입구를 숨깁니다。
- `AuthAccount`가 등록되지 않은 경우, 열면 로그인 폼으로 직접 이동하며 계정 목록으로 돌아가는 버튼이 표시되지 않습니다。
- 독립 격리 인스턴스는 `authBind()`를 사용하며, `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`를 반환합니다。

## 데모 및 기능 토글

데모 페이지에는 「계정 관리」「이메일」「휴대폰 비밀번호」「SMS」「제3자 로그인」총 5개의 토글이 제공되며, `use(...)`를 실시간으로 호출하여 등록 플러그인을 전환하고, 네비게이션 바, 가입/비밀번호 재설정 채널 선택 페이지 및 계정 목록의 변화를 검증하는 데 사용됩니다。
