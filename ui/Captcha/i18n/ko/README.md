# 다중 라운드 바이너리 포인트 선택 캡처

제로 의존성 바이너리 프레임 프로토콜 기반 포인트 선택 캡처 컴포넌트로, 다국어 실시간 전환 및 생성·인증 인터페이스 주소 설정을 지원하며, 클릭 검증은 전적으로 백엔드에서 처리됩니다.

- 마운트: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` 언마운트 함수를 반환합니다.
- 팝업: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` 글래스 팝업에서 인증을 수행하고 백엔드에서 반환된 바이너리 통과 토큰 `Uint8Array`를 반환합니다.
- 프로토콜 디코딩 모듈은 `js/` 디렉터리에 위치하며, 위치 배열을 반환하고 동적 객체 할당이 없습니다.

## 매개변수

- `dom`: 마운트 컨테이너 노드
- `create_url`: 바이너리 챌린지 프레임을 가져오는 `GET` 인터페이스 주소 (필수)
- `verify_url`: 바이너리 클릭 좌표를 제출하는 `POST` 인터페이스 주소 (필수)
- `browser_id`: 브라우저 연결 식별자 `string | Uint8Array` (필수, 기본값 자동 생성 없음)
- `fetch_bin`: 바이너리 요청기 (필수), 시그니처는 `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: 인증 성공 콜백, 백엔드에서 반환된 통과 토큰 `Uint8Array`를 수신합니다.
