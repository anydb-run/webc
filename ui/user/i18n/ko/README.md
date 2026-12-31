# 로그인 상태 및 플러그인 등록

`user`는 UI도 스타일도 없는 순수 스크립트 인프라로, [Auth](../Auth/) 및 각 플러그인형 로그인 구성 요소([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/))가 계정 상태, 탭 간 브로드캐스트 및 프로토콜 상수를 공유하도록 제공됩니다.

## 전역 상태 및 세션 인터페이스

- `USER_ID`: 현재 로그인한 사용자 ID이며, 로그인하지 않은 상태에서는 `0`입니다.
- `USER`: 현재 사용자 행 배열 `[uid, name, state, via, account?, avatar?]`이며, 로그인하지 않은 상태에서는 `null`입니다.
- `USER_LI`: 로컬 계정 목록 스냅샷
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: 계정 백엔드 인터페이스를 바인딩합니다.
- `onAuth(renderUser, showError?)`: 계정 변경을 구독하며, 최초 구독 시 즉시 조회를 트리거하고 최신 스냅샷을 재생합니다.
- `authRefresh()`: 현재 계정 스냅샷을 새로고치고 동일 출처의 탭에 알립니다.
- `setBroadcast(name)`: `BroadcastChannel` 탭 간 무효화 알림을 활성화하거나 비활성화합니다.
- `use(...plugin_li)`: 플러그인 ID에 따라 플러그인을 등록하거나 교체하며, 해당 등록만 해제하는 정리 함수를 반환합니다.
- `pluginLi()` / `onPlugin(fn)`: 현재 등록된 플러그인 목록을 읽거나 구독합니다.
- `sessionNew(onState?)`: 완전히 분리된 세션 및 플러그인 등록 인스턴스를 생성하며, 데모 및 다중 인스턴스 시나리오에 사용됩니다.

## 프로토콜 상수

모든 상태 코드, 모드 번호 및 배열 인덱스 상수는 `./ui/user/_.js`에서 일괄적으로 가져오며, 객체 인터페이스 없이 순수 배열 튜플로 통신합니다:

- 결과 및 상태: `NOT_REGISTERED`(-1), `REJECTED`(0), `ACCEPTED`(1), `EXITED`(0), `SIGNIN`(1), `CURRENT`(2)
- 모드 및 플러그인 번호: `EMAIL`(1), `SIGNUP`(2), `RESET`(3), `SMS`(4), `PHONE`(5), `PROVIDER`(6), `MANAGE`(7), `ACCOUNT`(8)
- 플러그인 유형: `PLUG_CHANNEL`(1), `PLUG_OAUTH`(2), `PLUG_ACCOUNT`(3)
- 계정 행 인덱스: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
