# JinuLab — jinulab.com

직접 해 본 과정과 확인된 규격을 기록하는 개인 정적 블로그입니다.
순수 HTML + CSS 한 장으로 만들었고, GitHub Pages가 저장소 루트(브랜치 `main`)를 그대로 서빙합니다.

- 최종 주소: <https://jinulab.com/>
- 문의 메일: <contact@jinulab.com>
- 저장소: GitHub Pages로 연결된 이 저장소(소유 계정 정보는 비공개)

## 1. 사이트 구조

```text
/
├── index.html                     홈 (최신 글 카드, 카테고리 필터)
├── about/index.html               소개
├── privacy/index.html             개인정보처리방침
├── contact/index.html             문의 (contact@jinulab.com)
├── posts/
│   ├── line-stickers-ai-real-log/index.html
│   ├── paypal-business-line-settlement/index.html
│   ├── ai-sticker-platforms-comparison/index.html
│   └── github-actions-quota-and-static-blog/index.html
├── assets/
│   ├── css/style.css
│   ├── js/filter.js               홈 카테고리 필터 (해시 #cat-line 등)
│   ├── favicon.svg
│   └── images/                    WebP 미리보기 4장 + OG 카드 + 아이콘
├── 404.html
├── sitemap.xml                    https://jinulab.com/... 기준
├── robots.txt                     Sitemap: https://jinulab.com/sitemap.xml
├── .nojekyll                      Jekyll 처리 비활성화
└── README.md
```

- 모든 내부 링크는 **상대 경로**입니다. 그래서 GitHub Pages 미리보기(`/<repo>/` 하위 경로)와 커스텀 도메인 루트(`/`) 양쪽에서 모두 동작합니다.
- `canonical`, Open Graph `og:url`, `sitemap.xml`, JSON-LD는 모두 `https://jinulab.com/...` 기준으로 작성되어 있습니다.
- 본문은 마크다운이 아닌 시맨틱 HTML로 직접 작성되어 있습니다 (`**`, `##` 같은 마크다운 기호가 화면에 노출되지 않음).
- 광고 자리: 각 페이지의 `<aside class="ad-slot" data-ad-position="...">` 주석 위치가 AdSense 광고 단위 자리입니다 (승인 후 주석을 지우고 광고 코드 삽입).

## 2. 로컬 미리보기

```bash
cd jinulab
python3 -m http.server 8000
# http://localhost:8000/ 접속
```

## 3. GitHub Pages 활성화 (최초 1회)

이 저장소는 빈 공개 저장소로 만든 뒤 `main` 브랜치에 첫 커밋을 푸시한 상태입니다. 아직 Pages가 꺼져 있다면:

1. GitHub의 이 저장소 → **Settings → Pages** 접속
2. **Build and deployment → Source**: `Deploy from a branch`
3. **Branch**: `main` / `/ (root)` 선택 → **Save**
4. 1~2분 뒤 GitHub Pages 미리보기 주소(`https://<사용자명>.github.io/jinulab/`)에서 HTTP 200 확인

> 참고: GitHub Free 요금제에서 Pages는 **공개 저장소**에서만 사용할 수 있습니다(이 저장소는 public).
> 커스텀 도메인을 연결하기 전에는 **CNAME을 추가하지 마세요.** 미리보기 주소가 커스텀 도메인으로 바뀌거나 404가 날 수 있습니다.

## 4. Cloudflare Registrar로 도메인 등록 + DNS 연결

### 4-1. 도메인 등록 (`jinulab.com`)

1. Cloudflare 대시보드 로그인 → **Domain Registration → Register Domains**
2. `jinulab.com` 검색 → 결제 화면의 **최종 금액 확인** 후 등록
   - 2026-12-28 확인 기준: 연 **USD $11.17**, 갱신 가격 동일, WHOIS 개인정보 비공개 무료
   - 등록 시 Cloudflare 계정에 자동으로 DNS 존이 생성됩니다.
3. 결제 수단(카드 또는 PayPal)과 계정 이메일 인증을 마칩니다.

### 4-2. GitHub Pages에 커스텀 도메인 먼저 등록

공식 문서(GitHub Docs — Managing a custom domain)는 **먼저 GitHub Pages 설정에 커스텀 도메인을 넣고, 그다음에 DNS를 바꾸라**고 안내합니다 (순서를 반대로 하면 서브도메인 점유 위험).

1. GitHub의 이 저장소 → **Settings → Pages**
2. **Custom domain**에 `jinulab.com` 입력 → **Save**
3. GitHub이 `main` 브랜치 루트에 `CNAME` 파일(`jinulab.com`)을 자동 커밋합니다. (로컬에서 `git pull`로 받아 두면 됩니다.)
4. 아직 DNS가 없어 `DNS check unsuccessful`로 표시되는 것이 정상입니다.

### 4-3. Cloudflare DNS 레코드

Cloudflare 대시보드 → `jinulab.com` → **DNS → Records**에서 아래 레코드를 추가하고, 기존에 자동 생성된 레코드(예: `A @` → Cloudflare 주차 IP 등)는 삭제합니다.

| Type | Name | Content | Proxy status |
| --- | --- | --- | --- |
| A | `@` (jinulab.com) | `185.199.108.153` | DNS only (회색 구름) |
| A | `@` (jinulab.com) | `185.199.109.153` | DNS only |
| A | `@` (jinulab.com) | `185.199.110.153` | DNS only |
| A | `@` (jinulab.com) | `185.199.111.153` | DNS only |
| CNAME | `www` | `<사용자명>.github.io` | DNS only |
| (선택) AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` | DNS only |

- 위 4개 A 레코드와 `www` CNAME은 GitHub Pages 공식 문서의 값입니다. `<사용자명>`에는 Pages 저장소를 소유한 GitHub 계정명을 넣습니다.
- **처음에는 Proxy status를 `DNS only`(회색 구름)로** 두고 인증서와 DNS 확인을 끝내는 것이 덜 헷갈립니다.
- 와일드카드 레코드(`*.jinulab.com`)는 만들지 마세요 (도메인 탈취 위험).
- 나중에 서브도메인을 추가하려면 같은 존에서 `CNAME tools → <사용자명>.github.io` 같은 레코드만 추가하면 됩니다.

### 4-4. 확인과 HTTPS

1. DNS 전파 확인 (최대 24시간, 보통 수 분~1시간):

   ```bash
   dig +short jinulab.com A
   # 185.199.108.153 ~ 185.199.111.153 이 나와야 함
   dig +short www.jinulab.com CNAME
   # <사용자명>.github.io.
   ```

2. GitHub Pages 설정 화면에서 **DNS check successful** 확인
3. 같은 화면에서 **Enforce HTTPS** 체크 (인증서 발급까지 수십 분~최대 24시간)
4. `curl -I https://jinulab.com/` → `HTTP/2 200` 확인, `https://www.jinulab.com/` → `jinulab.com`으로 리디렉트되는지 확인
5. 필요하면 Cloudflare SSL/TLS 모드가 **Full (strict)** 인지 확인합니다.
6. (선택) 프록시를 켜고 싶다면 HTTPS가 정상 동작하는 것을 확인한 뒤 켜세요.

## 5. 애드센스(Google AdSense)

### 신청 전 체크

- 필수 페이지 4개(`/`, `/about/`, `/privacy/`, `/contact/`)와 글 4편이 모두 게시되어 있습니다.
- `privacy` 페이지에 쿠키·제3자 광고(Google AdSense)·맞춤형 광고 거부 방법·문의처가 포함되어 있습니다.
- `sitemap.xml`, `robots.txt`가 루트에 있습니다.
- **`ads.txt`는 아직 없습니다.** 애드센스 publisher ID가 없는데 가짜 ID를 넣으면 안 되므로 일부러 비워 두었습니다.

### 신청 순서

1. <https://adsense.google.com> → **사이트 → 사이트 추가** → `https://jinulab.com` (도메인 연결·HTTPS 후)
2. 소유권 확인 코드를 `index.html`의 `<head>`에 임시로 넣거나, AdSense가 안내하는 방법(ads.txt 또는 메타 태그)으로 확인
3. 심사 신청 → 승인 대기 (보통 며칠~2주)
4. **승인 후 발급된 pub-ID로 `ads.txt` 만들기** — 저장소 루트에 `ads.txt` 파일을 만들고 아래 한 줄을 넣습니다. `pub-` 뒤 숫자는 본인 ID로 바꾸세요.

   ```text
   google.com, pub-################, DIRECT, f08c47fec0942fa0
   ```

5. 광고 코드 삽입: 각 페이지에서 `<!-- AdSense 광고 단위 자리 (article-top) ... -->` 처럼 주석이 달린 `<aside class="ad-slot">` 안에 AdSense 광고 단위 코드를 넣습니다. 주석을 지우면 `.ad-slot:empty` 규칙이 풀려 광고가 표시됩니다. 광고 단위를 넣지 않은 슬롯은 화면에 보이지 않습니다.
6. `index.html` 등 모든 페이지 `<head>`에 AdSense 스크립트(`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-..." crossorigin="anonymous"></script>`)를 추가합니다.

## 6. 검색엔진 등록 (권장)

1. <https://search.google.com/search-console> → **속성 추가 → 도메인** → `jinulab.com` → Cloudflare DNS에 TXT 레코드 추가
2. **Sitemaps**에 `https://jinulab.com/sitemap.xml` 제출
3. 네이버 서치어드바이저에도 `jinulab.com` 등록 후 사이트맵 제출 (선택)

## 7. 글 추가·수정 방법

- 새 글: `posts/<slug>/index.html` 폴더를 만들고 기존 글 HTML을 복사해 `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, 본문을 수정합니다. `sitemap.xml`에도 `<url>` 항목을 추가하세요.
- 홈 카드: `index.html`의 `.post-list` 안에 `<article class="post-card" data-cat="...">`를 추가합니다 (`data-cat`: `line` / `channel` / `ops` 중 하나).
- 이미지: `assets/images/`에 WebP(가로 1200px 권장)로 넣고 `width`/`height`/`alt`를 함께 적습니다.
- 본문 링크: 루트 페이지는 `about/`, 글 페이지는 `../../about/`, 이미지는 `../../assets/images/...` 형태의 상대 경로를 씁니다.

## 8. 운영 메모

- 문의 메일: `contact@jinulab.com` (포워딩 주소, 공개 사이트에는 이 주소만 노출)
- 글은 운영자 본인의 기록만 싣습니다 (허위·과장·없는 경험담 금지, 개인정보·회사 내부 정보 비공개, AI 도구 사용 사실 공개).
- 공개 페이지에는 실명·개인 계정·개인 블로그 링크를 넣지 않습니다. 작성자 표기는 `JinuLab` / `JinuLab 운영자`로 통일합니다.
- `robots.txt`는 전체 허용 + sitemap 안내입니다.
