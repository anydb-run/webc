# WebC · 웹 페이지 컴포넌트 프레임워크

최소주의 무프레임 함수형 웹 컴포넌트 체계와 다국어 정적 사이트 빌딩 도구 체인.

각 모듈은 독립 디렉토리에 소스 코드, 스타일, 다국어 용어 항목 및 미리보기 진입점을 보관하며, 제로 npm 의존성으로 빌드하고 직접 다운로드·수정하거나 온라인 주소를 통해 가져올 수 있는 네이티브 ESM 산출물을 생성할 수 있습니다.

컴파일러가 [Yuku](https://www.npmjs.com/package/yuku)를 사용하여 `$i18n` 호출을 식별하고 변환합니다. 개발 시에는 키 이름으로 단어를 가져오고, 배포 시에는 인덱스로 단어를 가져오며, 언어 전환 시에는 해당 위치에 인터페이스 텍스트를 새로고침합니다.

## 빠른 시작

글로벌 커맨드라인 도구 설치([Bun](https://bun.sh/) 사전 설치 필요):

```sh
bun i -g @webc.site/cli
```

사이트 초기화, 컴포넌트 생성, 로컬 미리보기, 필요 시 공용 컴포넌트 가져오기 및 정적 사이트 빌드:

```sh
# 작업 공간 디렉터리에서 새 사이트 초기화(webc 및 skill 병렬 클론/업데이트, 자동 상대 심볼릭 링크 생성)
webc init my-site

# 새 컴포넌트 스캐폴드 생성
webc new Alert

# 쇼케이스 사이트 또는 단일 컴포넌트 미리보기 실행 (http://127.0.0.1:3000 접속)
webc dev
webc dev Copy

# 공용 컴포넌트 및 의존성을 ext/webc에 다운로드 (package.json 변경 없음)
webc add Copy Toast

# 2단계 빌드로 독립 컴포넌트 패키지 생성 (dist/dl: 소스 다운로드 가능, dist/pub: 온라인 가져오기 및 npm 패키지)
webc dl
webc pub

# 정적 사이트 빌드 및 미리보기
webc site --preview
```

브라우저 또는 프론트엔드 코드에서 2단계 빌드 산출물을 직접 가져올 수도 있습니다 (순수 스타일 컴포넌트는 사이드 이팩트로만 가져옴):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

WebC 소스 저장소에서 개발할 때:

```sh
bun i
bun dev
bun test
```

## 문서 내비게이션

빠른 입문:

- [사이트 생성 및 개발](./start/init.md): 도구 설치, 사이트 초기화, 디렉토리 역할 및 로컬 개발 명령
- [사이트 설정 및 문서 구성](./start/site.md): `site.nt` 라우팅, `index.nt` 및 `name.md` 그룹화와 템플릿 오버라이드
- [컴포넌트 재사용 및 심볼릭 링크 관리](./start/add.md): `webc add` 심볼릭 링크로 공용 컴포넌트 및 전달 의존성 재사용

컴포넌트 개발:

- [컴포넌트 개발 프로세스](./guide/dev.md): 4계층 재사용 아키텍처, 스캐폴딩 생성, 로직 작성 및 인수 절차
- [스타일 및 시ーム리스 디자인 명세](./guide/styl.md): `Lg`/`Bg`/`Btn` 기반 체계, 클래스 이름 충돌 방지 및 리퀴드 글래스 명세
- [데모 작성 및 디버깅 가이드](./guide/demo.md): 제로 백엔드 미리보기, 온디맨드 다국어, 핫 리로딩 및 브라우저 인수 체크리스트
- [컴파일 시 다국어 및 문서 명세](./guide/i18n.md): 용어 항목 형식, `$i18n` 매크로, 동적 데이터 소스 갱신 및 `webc tran` 자동 번역
- [컴포넌트 페이지](../../ui/): 전체 공개 모듈 및 실시간 인터랙티브 데모 열람

빌드 및 협업:

- [컴포넌트 2단계 배포 및 온라인 가져오기](./ship/pack.md): `webc dl`, `webc pub`, 온라인 URL 가져오기 및 독립 용어 항목 컴파일
- [정적 사이트 빌드 및 배포](./ship/deploy.md): `page`, `s3`, `app` 3가지 모드, 인덱스 생성 및 커밋 전 게이트
- [AI 협업 및 Skill 명세](./ship/skill.md): `webc.skill` 자동 연결, 명세 체크리스트 및 협업 클로즈드 루프

## 패키지 구조 및 디렉토리

- [@webc.site/3d](../../pkg/3d/): WGSL 셰이더 컴프레서, Rspack 로더 및 WebGPU 검증 도구, 상세 내용 [3D 도구 문서](../../pkg/3d/i18n/zh/README.md) 참조
- [@webc.site/cli](../../pkg/cli/): 스캐폴딩, 디버깅, 번역, 2단계 배포, 컴포넌트 다운로드 및 사이트 빌드 커맨드라인, 상세 내용 [커맨드라인 문서](../../pkg/cli/i18n/zh/README.md) 참조
- [@webc.site/compile](../../pkg/compile/): `$i18n` AST 컴파일러, 의존성 스캐너 및 `.nt` 언어 패키지 검증기
- [@webc.site/pugc](../../pkg/pugc/): Pug 동형 템플릿 컴파일러, 서버-side HTML 및 브라우저-side 증분 DOM 모듈 생성
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus 검증, 부트스트랩 생성기 및 `$i18n` 컴파일 변환을 통합한 [Rsbuild](https://rsbuild.dev/) 플러그인
- [@webc.site/site](../../pkg/site/): Pug 및 Markdown 기반 정적 사이트 및 다국어 패키지 엔진, 상세 내용 [사이트 빌드 인터페이스](../../pkg/site/i18n/zh/README.md) 참조

디렉토리 역할:

- `ui/<모듈명>/`: 독립적으로 참조 및 다운로드 가능한 1급 모듈 전체로, 순수 JS 유틸리티(스몰카멜케이스 네이밍), 기본 스타일(파스칼케이스 순수 스타일 사이드 이팩트 엔트리) 및 인터랙션/레이아웃/3D 컴포넌트(파스칼케이스, `demo/` 및 `i18n/<언어>/` 포함)로 구분됩니다. 전체 목록은 [컴포넌트 페이지](../../ui/) 참조.
- `site/`: 쇼케이스 사이트 조립 레이어로, [site.nt](../../site/site.nt) 및 Pug 템플릿 기반으로 전체 사이트 스퀘일과 인터랙션 아일랜드를 조립합니다.

## AI를 위한 Skill 명세

공용 스펙 리포지토리 `webc.skill`에는 프로그래밍 에이전트를 위한 정제된 규칙이 포함되어 있습니다. `webc init my-site`를 실행하거나 하위 사이트에서 `bun i`( `webc hook install` 트리거)를 실행하면 모두 부모 디렉터리인 `../webc`와 `../skill`을 병렬로 클론하거나 업데이트하고 상대 경로 심볼릭 링크를 자동으로 생성합니다. 전체 스펙 목록 및 협업 워크플로우는 [인공지능 협업 및 Skill 스펙](./ship/skill.md)을 참조하십시오. 개발 전에 WebC 루트 디렉터리에서 [`./misc/compList.js`](../../misc/compList.js)를 실행하여 기존 컴포넌트를 확인하십시오.

## 테스트 및 검증

저장소 루트 디렉토리에서 `bun test` 및 `bun run check` 실행, `$i18n` 컴파일 시 리라이팅, 의존성 바운더리 격리, 헤드리스 컴포넌트 런타임, Markdown/MathML 파서, 2단계 배포 빌드 및 정적 사이트 빌드 커버. 번역 및 배포 사용법은 [컴파일 시 다국어 및 문서 명세](./guide/i18n.md), [정적 사이트 빌드 및 배포](./ship/deploy.md) 및 [커맨드라인 문서](../../pkg/cli/i18n/zh/README.md) 참조.
