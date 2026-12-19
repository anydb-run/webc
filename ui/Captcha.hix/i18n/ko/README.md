# hix 요청에 인증 코드 연결하기

[hix](https://crates.io/crates/hix)의 Rust 백엔드는 [hix_captcha](https://crates.io/crates/hix_captcha)를 사용하여 인증 코드 요청을 처리하고, [captcha_verify](https://crates.io/crates/captcha_verify)를 통해 문제를 생성하고 검증합니다. 프런트엔드에서 `webc add Captcha.hix`를 실행하면 인증 코드 구성 요소와 네트워크 종속성이 함께 설치됩니다.

## 로컬 데모

Hix 저장소의 `demo` 디렉터리에서 `./build.sh`를 실행한 후 `PORT=18762 ./target/debug/hix_demo`를 실행합니다. 이 페이지의 상호작용 데모는 `POST /captcha`를 통해 실제 문제를 가져와 문제 이미지 크기와 WebP 크기를 표시합니다. 모든 점을 클릭한 후 `todo.verify`를 호출하면 Rust에서 검증합니다. 오답 시 새로운 문제가 제공되며, 할 일 데이터는 그대로 유지됩니다.

브라우저 내에서만 체험하고 싶다면 [Captcha](https://webc.site/zh/ui/Captcha)의 오프라인 데모를 여세요.

## 전체 사이트 기본 구성

`webc add api`를 실행한 후 [init(url)](https://webc.site/zh/ui/api)를 호출합니다. `ui/Captcha.hix/default.js`에는 이미 인증 코드 팝업이 바인딩되어 있습니다. 이 파일은 문제 가져오기 함수 구성만 담당하며, 정답은 어댑터를 통해 원래 RPC로 전달됩니다.

검증이 필요한 요청은 차례대로 대기열에 쌓입니다. 현재 요청 차례가 되어서야 팝업이 열리고 인증 코드 구성 요소가 로드되며, 이 기간 동안 `Load`가 표시됩니다. 요청을 취소하거나 사이트를 해지하면 만료된 인증 코드는 마운트되지 않습니다.

## 인증 코드 단독 활성화

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## 문제 가져오기 사용자 지정

`ui/Captcha.hix/default.js`를 편집합니다. `init(fetchChallenge)`는 문제 가져오기 함수를 등록하고 해지 함수를 반환합니다. 기본 `load(signal)`은 `AbortSignal`을 받아 `Promise<Uint8Array>`를 반환합니다.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## 유광 점 선택

기본적으로 문제당 한 라운드입니다. 구성 요소는 서버에서 반환된 애니메이션 WebP를 브라우저에 직접 전달하여 재생하며, 세 개의 힌트 아이콘을 순서대로 표시합니다. 사용자가 모든 점을 클릭하면 어댑터는 문제 식별자와 원본 이미지 좌표를 정답으로 인코딩하여 현재 호출을 재시도합니다. 문제가 변경되면 이전 애니메이션과 힌트 이미지의 임시 URL이 해제됩니다.

## 문제 가져오기 및 제출 결과

- `POST /captcha`의 응답 본문은 hix의 바이너리 문제입니다. 어댑터는 이를 `[seed, round_li, width, height]`로 디코딩하여 [Captcha](https://webc.site/zh/ui/Captcha)에 전달합니다. 요청이 실패하면 오류가 발생됩니다.
- `send(answer)`는 인코딩된 정답으로 원래 RPC를 재시도합니다. 다시 인증 코드가 필요할 경우 문제 바이트를 반환하며, 빈 바이트 배열은 문제를 재가져와야 함을 나타냅니다. `true`를 반환하면 인증 코드 프로세스가 종료되었음을 의미하며, 원래 RPC의 비즈니스 결과나 오류는 여전히 원래 호출 측에서 받습니다.
- 일반 요청 또는 스트리밍 요청의 첫 프레임에서 `STATE_CAPTCHA`를 받으면 자동으로 팝업이 열립니다. 이미 문제가 있는 경우 바로 표시하며, 문제가 없거나 새로고침을 클릭할 때만 `POST https://api.example.com/v1/captcha`를 요청합니다.
- 클라이언트가 원래 호출을 단독으로 재시도할 경우, 정답을 요청 본문의 `extra_li`에 `EXTRA_CAPTCHA_ANSWER` 유형으로 기록합니다. 정답은 바이너리 형식으로 직접 사용하며, 기타 확장은 그대로 유지됩니다. 오답 시 동일한 팝업에서 문제가 교체됩니다. 비즈니스 요청을 보내기 전에 반드시 인증을 먼저 해야 하는 경우 `reqCap` 또는 `streamCap`를 호출합니다.
- 여러 요청이 차례대로 팝업을 표시하고 각자 정답을 제출합니다. 팝업을 닫으면 해당 요청은 `AbortError`로 종료됩니다. 사이트를 전환하기 전에 `unset()`을 호출하여 팝업을 닫고, 대기열을 취소하며, 구성을 해지합니다.
