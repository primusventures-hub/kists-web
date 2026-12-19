# 과학기술전략연구원 (KISTS) 브랜드 콘셉트·CI 및 정적 자산 운영 기준

## 1. 기관 정체성 및 브랜드 분리 원칙
- **국문명**: 과학기술전략연구원 (KISTS)
- **영문명**: Korea Institute for Science and Technology Strategy (**KISTS**)
- **핵심 포지셔닝**: AI·로보틱스·자율주행·로봇물류·바이오 등 첨단 기술 분야의 R&D 기획, 공공 정책 연구, 기술가치평가 및 사업화 전략을 수행하는 독립 연구·자문 기관 (Est. 2026)
- **리더십**: 대표원장 박대한 (공학박사) · 소재지: 경기도 화성시 (공식 사업장 주소 확정 후 공개)
- **독립 트랙 분리 원칙**:
  - 기존 상가운영·부동산·공간사업 계열(프라이머스, 무아스터디카페 등)과 도메인·이메일·계좌·명함·웹 저장소·배포 계정을 완전히 분리합니다.
  - 국책연구기관(KIST, KISTI, STEPI, KIET, IITP 등)과 명칭·약칭·로고·도메인 혼동이 발생하지 않도록 민간 독립 연구·자문 기관임을 명확히 고지합니다.

## 2. 비주얼 아이덴티티(CI) 및 디자인 토큰 (`src/styles/tokens.css`)
| 토큰 | HEX 값 | 적용 용도 |
|---|---|---|
| `--ists-navy` | `#0F2942` | 주 브랜드 컬러, 섹션 타이틀, 필터 활성 상태 |
| `--ists-navy-dark` | `#091A2B` | 히어로 배경, 푸터, 고대비 헤더/표지 |
| `--ists-blue` | `#3A6EA5` | 워드마크 언더라인, CTA 버튼, 태그·호버 강조 |
| `--ists-bg` | `#FFFFFF` | 기본 페이지 배경 |
| `--ists-surface` | `#F5F7FA` | 교차 섹션 배경 (`Research`, `Insights`) |
| `--ists-border` | `#E2E8F0` | 카드·헤더·구분선 보더 |
| `--ists-text` / `--ists-muted` | `#1E293B` / `#64748B` | 본문 및 보조 설명 텍스트 |

- **타이포그래피**: `"Pretendard", "Inter", -apple-system, BlinkMacSystemFont, sans-serif` (한글 `word-break: keep-all`, 본문 `line-height: 1.65`)
- **워드마크 규격**: 영문 볼드체 `ISTS` 하단에 `--ists-blue` 2px 포인트 라인을 배치하고, 우측에 국문 `과학기술전략연구원`을 병기합니다.
- **오프라인 자산**: CI 원본 파일은 `assets/brand/`에 버전별(SVG/PNG/PDF)로 보관하며, 명함·기관소개서·PPT 표지 모두 동일 토큰을 사용합니다.

## 3. 정적 배포 및 에셋 관리 규칙 (`thementors` / `primusventures` 계열 비교)
기존 `thementors.co.kr` 및 `primusventures.netlify.app` 웹사이트·IR 구축·운영 방식의 장점(정돈된 정적 레이아웃, 빠른 배포, 문서·데이터 분리)을 계승하되, ISTS는 연구·자문·공공과제 특성에 맞게 아래와 같이 표준화합니다.

| 구분 | `thementors.co.kr` / `primusventures.netlify.app` 계열 | `ists-web` (과학기술전략연구원) |
|---|---|---|
| 사업·브랜드 트랙 | 멘토링·공간/벤처·부동산 운영 트랙 | 독립 과학기술 정책·R&D·기술가치평가 연구 트랙 (완전 분리) |
| 소스/배포 구조 | 정적 HTML/CSS/JS 직접 배포 또는 단일 폴더 구성 | `src/`(원본) + `assets/`(에셋/데이터) → `scripts/build_dist.mjs` → `dist/`(배포 번들) |
| 데이터 분리 | 정적 마크업 중심 또는 수동 업데이트 | `assets/data/grants.json` 분리 + `scripts/fetch_grants.mjs`(`--dry-run`·스키마 검증) |
| 미디어·문서 관리 | 실이미지/PDF 직접 참조 | `assets/media/` 4종 슬롯 + 안전한 fallback UI, `assets/docs/` PDF 존재 확인 및 누락 안내 모달 |
| 보안·시크릿 가드 | 기본 배포 설정 | `SECURITY_SAFEGUARDS.md` 기반 민감정보 하드코딩 금지, `.env`·`.bak-snapshot/`·`dist/` gitignore 격리 |
| 배포 대상 | Netlify / 커스텀 도메인 | `netlify.toml`(`publish = "dist"`) 기반 Netlify 프리뷰 후 `ists.or.kr` / `ists.re.kr` 이관 |
