# webc

Web과 Lynx를 아우르는 프레임워크 없는 함수형 컴포넌트 체계 및 빌드 툴체인.

각 컴포넌트는 독립 디렉터리에 소스 코드·스타일·다국어 용어·프리뷰 진입점을 저장합니다. 빌드 단계에서는 npm 의존성 제로, 직접 다운로드·수정 또는 온라인 URL로 `import` 가능한 네이티브 ESM 산출물을 생성할 수 있습니다.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) 기반 컴파일 시점에 `$i18n` 호출을 위치 인덱스 기반 언어 팩 접근으로 재작성하며, 언어 전환 시 페이지 리로드 없이 UI 텍스트를 인플레이스 갱신합니다.

개발 시 컴포넌트별 용어를 온디맨드 로드하고 핫 리로드를 지원합니다. 독립 배포 패키지는 컴포넌트별 해당 언어를 온디맨드 로드합니다. 전체 사이트 빌드는 언어별로 콘텐츠 해시 파일로 병합하며, 선택적으로 오브젝트 스토리지에 업로드하거나 로컬 디렉터리에 기록합니다.

## 설치

전역으로 명령줄 도구 설치(먼저 [Bun](https://bun.sh/) 설치 필요):

```sh
bun i -g @webc.site/cli
```

## 사용

컴포넌트 생성, 데모 사이트 미리보기 시작, 2단계로 독립 컴포넌트 패키지 빌드 후 소비 프로젝트로 다운로드:

```sh
# 새 컴포넌트 스캐폴드 생성
webc new Alert

# 전체 컴포넌트 데모 사이트 미리보기 시작
webc dev

# 단일 컴포넌트 격리 디버깅 시작(Lynx 디버깅 스트림 선택적 활성화 가능)
webc dev Copy --lynx

# 1단계: 읽기 가능하고 npm 의존성 제로인 다운로드 가능한 컴포넌트를 dist/dl에 빌드
webc dl

# 2단계: dist/dl에서 온라인 URL 참조 및 npm 배포용 2층 패키지를 dist/pub에 빌드
webc pub

# CDN 또는 로컬 디렉터리에서 npm 의존성 없이 컴포넌트 및 그 의존성을 src/ui에 다운로드(package.json 수정 없이)
webc add Copy Toast -o src/ui

# 전체 사이트 프로덕션 리소스 및 콘텐츠 해시 언어 팩 빌드
webc build --target all
```

브라우저나 프론트엔드 코드에서 온라인 URL로 2단계 빌드 산출물을 직접 import해도 됩니다:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## 패키지 구조

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): 명령줄 도구, 스캐폴딩·디버깅·번역·2단계 빌드·npm 의존성 제로 다운로드·전체 사이트 패키징 워크플로우 통합
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` AST 컴파일러, import 의존성 스캐너 및 `.nt` 언어 팩 컴파일 검증기
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): 다국어 상태 관리, 전역 크로스-인스턴스 버스, 크로스-탭 브로드캐스트 및 듀얼-엔드 런타임 로더
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Web과 [Lynx](https://lynxjs.org/) 빌드 설정을 통합하는 [Rsbuild](https://rsbuild.dev/) 플러그인 및 데모 사이트 미들웨어
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): 브라우저 네이티브 노드 조작, 스타일 주입, 이벤트 바인딩, 클립보드 및 가상 스크롤바 프라이머티브
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI 기반 듀얼-엔드 정렬 노드 프라이머티브 및 메인/백그라운드 듀얼 스레드 브릿지
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): 미니멀 순수 함수형 반응형 값 컨테이너 및 파생 구독 프라이머티브

## 컴포넌트 디렉터리

각 컴포넌트는 `ui/<컴포넌트명>/` 아래에 위치하며, 모든 런타임 및 문서 리소스를 자체 포함합니다:

- `_.js`: 컴포넌트 메인 진입점, 마운트 함수 `(dom, ...args) => unmount` 내보내기
- `_.styl`: [Stylus](https://stylus-lang.com/) 스타일, 컴포넌트 루트 클래스명 스코프에 작성하며 컴포넌트 간 `@import` 사용 불가
- `i18n/<언어>/_.nt`: 단일 레벨 플랫 키-밸류 용어, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 템플릿 보간 지원
- `i18n/<언어>/README.md`: 컴포넌트 설명 문서, 첫 줄 제목은 데모 사이트 인덱스 요약에 사용
- `demo/`: 독립 프리뷰 진입점, 독립 다운로드 패키지 빌드 시 자동 무시

## 내장 컴포넌트

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): 라벨과 다행 설명이 있는 컨테이너 카드
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): 원클릭 복사 버튼, 상태 표시 및 자동 리셋 포함
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): 드롭다운 언어 선택기
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): 크로스 플랫폼 커스텀 플로팅 스크롤바 컨테이너
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): 상태 전환 탭 패널
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): 상단 라이트 알림, 자동 닫기·큐 교체·Esc 키로 종료 지원

## 번역 설정

`webc tran` 실행 또는 빌드 명령에 `--tran` 전달 시 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk)로 `.nt` 용어 및 문서 번역.

저장소 루트 디렉터리 `i18n.nt` 예시:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: 스캔 대상 번역 디렉터리 와일드카드
- `from`: 소스 언어 코드
- `to`: 대상 언어 코드 목록, 생략 시 도구 내장 전체 대상 언어로 번역

각 하위 패키지 인터페이스 설명 및 명령줄 전체 파라미터 목록은 [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) 문서를 참고하세요.
