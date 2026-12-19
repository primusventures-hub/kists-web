# 과학기술전략연구원 (KISTS) 출범 및 정적 배포 체크리스트

## 1. 프론트엔드·접근성·법적 고지 점검
- [x] 국문 명칭(`과학기술전략연구원 (KISTS)`), 영문 명칭(`Korea Institute for Science and Technology Strategy`), 직함(`대표원장 박대한 (공학박사)`) 반영
- [x] `src/privacy.html` 개인정보처리방침 정적 페이지 신설 및 푸터 법적 고지 바(`개인정보처리방침`, `이메일무단수집거부`, `저작권 및 법적 고지`, Copyright) 반영
- [x] `src/index.html` / `src/scripts/main.js` 모달 접근성(`role="dialog"`, `aria-modal="true"`, `ESC` 닫기, 포커스 트랩·복귀)
- [x] `assets/media/` 4종 슬롯 마크업 및 안전한 fallback 처리 연결
- [x] `assets/docs/과학기술전략연구원(KISTS)_기관소개서_2026.pdf` 링크 연결 및 누락 시 안내 모달 처리
- [ ] `assets/media/` 4종 실이미지(`hero-atrium.webp`, `track-ai-robotics.webp`, `track-logistics-twin.webp`, `track-bio-deeptech.webp`) 배치
- [ ] `assets/docs/과학기술전략연구원(KISTS)_기관소개서_2026.pdf` 최종본 배치

## 2. 과제 디텍션 및 GitHub · Vercel · Resend 배포 구성
- [x] `scripts/fetch_grants.mjs --dry-run` 실행 및 스키마 검증 완료
- [x] `scripts/build_dist.mjs` 작성 및 `dist/` 정적 배포 번들 생성 (`./assets/` 경로 자동 치환, `privacy.html` 포함)
- [x] `vercel.json` (`buildCommand`, `outputDirectory: "dist"`, 보안 헤더) 및 `api/contact.js` (Resend API 서버리스 문의 폼) 구성
- [x] `.github/workflows/ci.yml` (GitHub Actions 자동 문법·드라이런·빌드 검증) 및 `.env.example` 작성
- [x] `netlify.toml` (대체 정적 호스팅 호환용) 유지
- [ ] GitHub 전용 리포지토리 생성 및 `origin` push (프라이머스 계정/조직과 분리 권장)
- [ ] Vercel에 GitHub 리포지토리 연결 후 환경변수(`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`) 등록 및 도메인 인증(SPF/DKIM)
- [ ] `.env`에 공식 API/RSS 소스(`ISTS_GRANT_SOURCES`) 등록 후 `--dry-run` → `--write` 실연동 확인

## 3. 정적 배포·에셋 운영 규칙 (`thementors` / `primusventures` 비교 요약)
1. **원본과 산출물 분리**: 수정은 항상 `src/`와 `assets/`에서만 수행하고, `dist/`는 `node scripts/build_dist.mjs`로 재생성합니다(`dist/`는 `.gitignore` 유지).
2. **데이터와 UI 분리**: 과제 공고 목록은 HTML에 하드코딩하지 않고 `assets/data/grants.json`으로만 갱신합니다.
3. **안전가드 및 개인정보 보호**: 실주소(개인 거주지), 개인 휴대폰 번호, 사업자등록번호, 계좌번호, API 키는 저장소 파일에 기록하지 않으며, 공식 사업장 주소와 업무용 대표 채널만 공개합니다.

## 4. 출범 잔여 행정 트래킹 (a1 ~ a4)
- [ ] **a1. 유사 상호 및 상표권 검색**: KIPRIS(35류·42류) 및 인터넷등기소 유사 상호 확인 (**특히 `KIST`·`KISTI` 등 국책연구기관과의 약칭 `KISTS` 혼동·상표 저촉 여부 필수 검토**)
- [ ] **a2. 사업용 계좌 개설·전용 카드 및 직인 제작**: 프라이머스/무아스터디카페 계좌와 완전 분리된 KISTS 전용 사업용 계좌 개설, 홈택스 사업용 계좌·카드 등록, 연구원 직인 제작
- [ ] **a3. 도메인 선점 및 공식 이메일 개설**: `kists.or.kr`, `kists.re.kr`, `ists.or.kr`, `ists.re.kr` 등록 가능 여부 확인 후 선점, 공식 이메일(`director@<확정도메인>`) 및 SPF/DKIM/DMARC 설정
- [ ] **a4. 나라장터(G2B) 및 연구관리시스템 등록**: 조달청 나라장터 경쟁입찰참가자격 등록(학술연구용역 업종코드 확인), 범부처통합연구지원시스템(IRIS)·NTIS 기관/연구자 정보 등록

## 5. 실정보 치환 체크리스트 (공개 배포 직전)
| 항목 | 현재 상태(플레이스홀더) | 치환 대상 위치 | 주의사항 |
|---|---|---|---|
| 공식 도메인 | `kists.or.kr` (임시 표기) | `src/index.html`, `src/privacy.html`, `docs/ONEPAGER_DRAFT.md`, Netlify Custom Domain | a3 도메인 확정 후 치환 |
| 공식 이메일 | `director@kists.or.kr` | `src/index.html`, `src/privacy.html` | a3 메일 개설 후 치환 (개인 메일 사용 금지) |
| 사업장 소재지 | `경기도 화성시 (공식 사업장 주소 확정 후 공개)` | `src/index.html`, `src/privacy.html` | 개인 거주지 노출 금지, 공식 사업장 주소만 기재 |
| 대표 연락처 | 웹 푸터 미노출 (이메일 우선) | 필요 시 업무용 대표번호만 추가 | 개인 휴대폰 번호 공개 금지 |
| 사업자등록번호 | 저장소 미기재 (`[사업자등록번호_치환]`) | 오프라인 최종 조판 PDF, 계약·세금계산서 | Git 저장소 하드코딩 금지 |
| 기관소개서 PDF | 미배치(안내 모달 작동) | `assets/docs/과학기술전략연구원(KISTS)_기관소개서_2026.pdf` | 배치 후 `node scripts/build_dist.mjs` 재실행 |
