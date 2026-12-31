# 사이트 요청 구성

`webc add net`을 실행하여 컴포넌트를 설치하고, `init(url)`로 사이트 요청 주소를 설정합니다.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)`은 완전한 HTTP 또는 HTTPS URL 문자열을 인수로 받습니다. 요청 경로는 단일 `/`로 시작하며, 예: `apiUrl('/user')`. URL이 설정되지 않은 상태에서 호출하면 오류가 발생합니다.
- `setFetch(fn)`로 전송 함수 `(url, init) => Promise<Response>`를 주입합니다. `langFetch`는 전송 전에 언어 헤더를 추가합니다.
- `setOnError(fn)`의 콜백은 요청 주소와 상태 코드 또는 오류 객체를 인수로 받습니다. 의도적으로 중단해도 오류 콜백은 트리거되지 않습니다.
- 사이트를 벗어나면 `offError()`를 호출하여 콜백을 등록 해제하고, `unset()`을 호출하여 URL 바인딩을 해제합니다.

## HTTP 인터페이스 반환값

`apiUrl(path)`는 연결된 완전한 URL 문자열을 반환합니다. 아래 요청 함수들은 모두 `(path, init?)`을 받으며, 기본적으로 자격 증명과 현재 언어 헤더를 포함합니다. `await`를 사용하여 결과를 읽습니다.

- `fReq`는 원본 `Response`를 반환하므로 응답 헤더나 스트림을 읽을 수 있습니다.
- `fTxt`는 본문 문자열을 반환하며, 본문이 비어 있으면 빈 문자열을 반환합니다.
- `fJson`은 파싱된 JSON 값을 반환하며, 본문이 비어 있으면 `undefined`를 반환하고 형식이 잘못되면 파싱 예외를 발생시킵니다.
- `fBin`은 `Uint8Array`를 반환하므로 CAPTCHA와 같은 바이너리 데이터를 읽기에 적합합니다.
- `fRaw`는 `[status, bytes]`를 반환하며, 각각 숫자 상태 코드와 `Uint8Array`입니다. 이 함수는 통합된 HTTP 상태 검사 및 오류 콜백을 건너뛰고, 네트워크 예외는 직접 발생시킵니다.

앞의 네 함수는 `fReq`의 오류 처리를 공유합니다. 네트워크 요청이 실패하면 원본 오류를 발생시킵니다. HTTP 상태가 2xx, 0, 301 또는 304일 경우 응답을 반환하고, 그 외 상태에서는 오류 콜백을 트리거하며 원본 `Response`를 발생시킵니다.
