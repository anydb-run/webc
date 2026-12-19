# 유동 점선 선택 캡챠

상단 안내 순서에 따라 유동하는 성운에서 세 가지 도형을 차례로 클릭하세요. 이미 표시된 숫자를 클릭하면 해당 클릭 및 이후의 클릭이 취소되고, 새로고침 버튼을 클릭하면 문제가 변경됩니다.

`webc add Captcha`를 실행하여 구성 요소를 설치하고, 콜백을 통해 문제와 검증 결과를 제공합니다. [hix](https://crates.io/crates/hix) 백엔드를 사용할 경우 `webc add Captcha.hix`를 직접 실행하며, [캡챠 연동](https://webc.site/zh/ui/Captcha.hix)을 참조하세요.

## 기본 연동

[api](https://webc.site/zh/ui/api)로 전체 사이트 요청을 초기화한 후, `Captcha.hix/default.js`가 자동으로 문제를 가져오고 [Box](https://webc.site/zh/ui/Box)를 열어 정답으로 원본 요청을 재시도합니다. 페이지에서 팝업을 생성하거나 제출 함수를 등록할 필요가 없습니다.

## 독립 연동

문제 가져오기와 제출은 모두 필수 작업이며, 각 검증 시 독립적으로 초기화됩니다.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## 문제 가져오기 및 검증의 반환값

두 콜백 모두 배열을 직접 반환하거나 동일한 배열을 비동기적으로 반환할 수 있습니다. 상수는 `./ui/Captcha/_.js`에서 가져옵니다.

- `load(signal)`은 문제 하나인 `[seed, round_li, width, height]`를 반환합니다. `seed`는 제출 시 그대로 전달되는 문제 식별자이며, 너비와 높이는 원본 이미지의 픽셀을 사용합니다.
- `round_li`의 각 라운드는 `[kind, hint_li, image]`입니다. 점선 선택 문제의 `kind`는 `KIND_ICON`(번호 1)입니다. `hint_li`는 클릭 순서대로 정렬된 SVG Blob이며, 클릭 횟수는 `hint_li.length`입니다. `image`는 애니메이션 WebP Blob입니다.
- `submit(seed, click_li, signal)`은 라운드별로 병합된 원본 좌표 `[[x, y], ...]`를 받습니다. 통과 시 `[PASS]`를 반환합니다. 오답 시 `[RETRY]`를 반환하면 구성 요소가 `load`를 다시 호출하고, `[RETRY, next]`를 반환하면 바로 다음 문제를 표시합니다. `next`는 `load`의 반환 형식과 동일합니다.
- 요청 예외 발생 시 오류를 발생시키며, 여전히 마운트된 구성 요소는 3초 후 문제를 다시 가져옵니다. 두 콜백 모두 `AbortSignal`을 받으며, 언마운트 시 현재 요청이 중단됩니다.

## 마운트 및 팝업

- `mount(dom, onDone?, challenge?)`는 언마운트 함수를 반환합니다. 통과 후 `onDone()`이 호출됩니다.
- `open(signal?, challenge?, dom?)`는 바인딩된 팝업을 열고, 통과 시 `true`를, 닫히거나 중단 시 `false`를 반환합니다. 기존 문제와 지정된 팝업 컨테이너를 전달할 수 있습니다.
- 임베드 시 `const unmount = mount(dom, onDone)`을 사용하고, 페이지를 떠날 때 `unmount()`를 호출합니다.
- 임베드만 필요한 경우 기본 내보내기 `Captcha(dom, load, submit, onDone?, challenge?)`를 사용할 수도 있으며, 이 역시 위치별로 문제 가져오기 및 제출 함수를 전달합니다.
- 이미 디코딩된 `challenge`를 전달하면 첫 번째 문제 가져오기를 건너뛸 수 있습니다.

## 로컬 데모

데모는 사이트의 `/captcha/` 디렉터리에서 정적 파일을 로드하고, Web Worker 내에서 서버와 공유하는 Rust 코드를 실행합니다. 레이아웃, 입자 그리기, 애니메이션 WebP 인코딩 및 점선 선택 검증은 모두 브라우저 내에서 완료되므로 비즈니스 인터페이스에 연동할 필요가 없습니다.

임베드와 팝업은 각각 현재 문제를 보유합니다. 새로고침 시 기존 문제가 교체되며, 오답이나 만료 시 새 문제가 생성됩니다. 팝업을 닫거나 구성 요소를 언마운트하면 해당 Worker가 종료됩니다.

데모를 업데이트할 때 `captcha_verify` 디렉터리에서 `./wasm.sh`와 `bun tests/wasm.js`를 실행하고, `npm/`에 있는 `captcha_verify.js`와 `captcha_verify_bg.wasm`을 함께 본 사이트의 `public/captcha/`로 복사합니다.

정식 연동 시 서버에서 문제를 생성하고 검증 정답을 처리하며, 브라우저는 수신한 애니메이션을 직접 재생합니다. 구성 요소는 문제 이미지 영역에 따라 원본 좌표만 변환하고, 확대/축소나 줄 바꿈 시 안내 바가 클릭 위치에 포함되지 않습니다.
