# AHHA 대시보드 — PWA 래퍼 호스팅 가이드

이 폴더(`pwa/`)는 **설치형 PWA**를 만들기 위한 래퍼입니다.
Apps Script 앱은 iframe 샌드박스라 직접 PWA가 안 되므로, 이 작은 페이지가
앱을 **iframe으로 감싸고** manifest·service worker로 **설치 가능**하게 만듭니다.

> 이미 Apps Script 쪽에 `setXFrameOptionsMode(ALLOWALL)`이 있어 임베드 허용됨.
> 래퍼는 V2 주소를 가리킴: `AKfycbyjjpikHxnRHVQ4jiBMcbyeOEnBHlkqNnF881AUA2Fh4qjnC2fTwCspH0U7ofv0RWev`

## 폴더 구성
```
pwa/
├─ index.html            # V2 앱을 iframe으로 표시 + SW 등록
├─ manifest.webmanifest  # 앱 이름/아이콘/standalone
├─ sw.js                 # 셸 캐시(오프라인 껍데기)
├─ icon-192.png          # 아이콘(₩)
└─ icon-512.png
```
**조건: 반드시 HTTPS 정적 호스팅**(서비스워커는 HTTPS+동일출처 필수).

## 방법 A — GitHub Pages (무료, 권장)
1. github.com 가입/로그인 → 새 repo 생성 (예: `ahha-dash`, Public)
2. 이 `pwa/` 폴더의 **5개 파일을 repo 루트에 업로드**(드래그&드롭) → Commit
3. repo **Settings → Pages → Source: `main` 브랜치 / `/root`** 저장
4. 1~2분 후 주소 발급: `https://<아이디>.github.io/ahha-dash/`
5. 그 주소를 **휴대폰 Chrome/Safari로 열고** → 설치/홈 화면에 추가

## 방법 B — Netlify Drop (가장 빠름)
1. https://app.netlify.com/drop 접속(로그인)
2. `pwa/` **폴더 통째로 드래그&드롭** → 즉시 `https://....netlify.app` 발급
3. 그 주소를 휴대폰으로 열어 설치

## 설치 후
- 홈 화면 아이콘(₩) → 탭하면 **주소창 없는 전체화면**으로 대시보드가 열림
- 최초 1회 비밀번호 입력(이후 기억됨)
- 데이터/시세는 실시간(네트워크 필요). 오프라인이면 껍데기만 열림.

## 주소가 바뀌면 (V2 → 정식 승격 등)
`index.html`의 `iframe src`만 새 /exec 주소로 바꿔 다시 업로드.
