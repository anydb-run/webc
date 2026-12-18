# 전역 네트워크 및 인터페이스 설정

`@i18n.site/icode/hix/net.js` 기반의 경량 전역 설정 및 요청 도구 모듈로, `globalThis.fetch`를 수정하지 않습니다.

- `netConf(opt_li)`: `[키 상수, 값]` 튜플 목록에 따라 전역 API 접두사, 전송 계층, 인증 코드 처리기 및 오류 콜백을 설정
- `apiUrl(path)`: 상대 경로를 전역 `NET_API`(`CONF[NET_BASE]`) 접두사에 연결하고, 절대 주소는 그대로 반환
- `fReq` / `fTxt` / `fJson` / `fBin`: 기본적으로 자격 증명을 포함하고 현재 `@webc.site/i18n` 언어 헤더 `accept-language`를 자동으로 첨부하며, 네트워크 오류 또는 비성공 상태일 때 자동으로 `NET_ON_ERR`을 트리거
- `fRaw(url, init)`: `apiUrl`을 연결하고 자격 증명과 `accept-language`를 포함하여 `[status, Uint8Array]`를 반환하며, 상태 코드를 직접 구분해야 하는 바이너리 상호작용 컴포넌트에서 사용
- `optPick(opt_li, key)`: `[[키, 값], ...]` 목록에서 나중에 작성된 순서대로 덮어쓰며 설정 항목을 읽어옴

## 설정 항목 상수

- `NET_API`: 주 API 접두사로, `set(NET_BASE, val)`에 기록
- `NET_FETCH`: 사용자 정의 전송 함수 `(url, init) => Promise<Response>`이며, `null`을 전달하면 기본 `fetch`로 복원
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)`에 등록하는 인증 코드 처리 함수
- `NET_ON_ERR`: 전역 오류 콜백 `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// 전역 인터페이스 접두사, 인증 코드 팝업 및 오류 알림 설정
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
