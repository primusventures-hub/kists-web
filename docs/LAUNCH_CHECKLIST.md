# ISTS 출범 및 정적 배포 체크리스트

## 1. 프론트엔드·접근성·에셋 점검
- [x] `src/index.html` / `src/scripts/main.js` 모달 접근성(`role="dialog"`, `aria-modal="true"`, `ESC` 닫기, 포커스 트랩·복귀)
- [x] `assets/media/` 4종 슬롯 마크업 및 안전한 fallback 처리 연결
- [x] `assets/docs/과학기술전략연구원(ISTS)_기관소개서_2026.pdf` 링크 연결 및 누락 시 안내 모달 처리
- [ ] `assets/media/` 4종 실이미지(`hero-atrium.webp`, `track-ai-robotics.webp`, `track-logistics-twin.webp`, `track-bio-deeptech.webp`) 배치
- [ ] `assets/docs/과학기술전략연구원(ISTS)_기관소개서_2026.pdf` 최종본 배치

## 2. 과제 디텍션 및 정적 배포 번들 (`dist/`)
- [x] `scripts/fetch_grants.mjs --dry-run` 실행 및 스키마 검증 완료
- [x] `scripts/build_dist.mjs` 작성 및 `dist/` 정적 배포 번들 생성 (`./assets/` 경로 자동 치환)
- [x] `netlify.toml` 배포 설정 (`publish = "dist"`, 기본 보안 헤더) 작성
- [ ] `.env`에 공식 API/RSS 소스(`ISTS_GRANT_SOURCES`) 등록 후 `--dry-run` → `--write` 실연동 확인
- [ ] Netlify 신규 사이트(프라이머스 계정/사이트와 분리) 연결 및 프리뷰 URL 검증

## 3. 정적 배포·에셋 운영 규칙 (`thementors` / `primusventures` 비교 요약)
1. **원본과 산출물 분리**: 수정은 항상 `src/`와 `assets/`에서만 수행하고, `dist/`는 `node scripts/build_dist.mjs`로 재생성합니다(`dist/`는 `.gitignore` 유지).
2. **데이터와 UI 분리**: 과제 공고 목록은 HTML에 하드코딩하지 않고 `assets/data/grants.json`으로만 갱신합니다.
3. **안전가드 준수**: 실연락처·사업자번호·계좌번호·API 키는 저장소 파일에 기록하지 않으며, 배포 직전 환경변수 또는 비공개 오프라인 PDF에만 반영합니다.

## 4. 출범 잔여 행정 트래킹 (a1 ~ a4)
- [ ] **a1. 유사 상호 및 상표권 검색**: KIPRIS(특허정보검색서비스) 42류(과학기술 연구·자문)·35류(경영자문) 검색 및 인터넷등기소 관할 구역 유사 상호 확인
- [ ] **a2. 사업용 계좌 개설·전용 카드 및 직인 제작**: 프라이머스/무아스터디카페 계좌와 완전 분리된 ISTS 전용 사업용 계좌 개설, 홈택스 사업용 계좌·카드 등록, 연구원 직인 제작
- [ ] **a3. 도메인 선점 및 공식 이메일 개설**: `ists.or.kr`, `ists.re.kr`(및 보조 `.kr`/`.com`) 등록 가능 여부 확인 후 선점, Google Workspace 등 공식 이메일(`director@<도메인>`) 및 SPF/DKIM/DMARC 설정
- [ ] **a4. 나라장터(G2B) 및 연구관리시스템 등록**: 조달청 나라장터 경쟁입찰참가자격 등록(학술연구용역 업종코드 확인), 범부처통합연구지원시스템(IRIS)·NTIS 기관/연구자 정보 등록

## 5. 실정보 치환 체크리스트 (공개 배포 직전)
| 항목 | 현재 플레이스홀더 | 치환 대상 위치 | 비고 |
|---|---|---|---|
| 공식 도메인 | `ists.or.kr` (임시 표기) | `src/index.html`, `docs/ONEPAGER_DRAFT.md`, Netlify Custom Domain | a3 완료 후 확정 |
| 공식 이메일 | `director@ists.or.kr` | `src/index.html` Footer | a3 메일 개설 후 치환 |
| 대표 연락처 | `010-0000-0000` | `src/index.html` Footer (또는 대표번호/이메일 단독 표기) | 개인 휴대폰 노출 여부 검토 |
| 사업자등록번호 | 미기재 (`[사업자등록번호_치환]`) | 최종 조판 PDF(`기관소개서_2026.pdf`), 계약·세금계산서 | Git 저장소 하드코딩 금지 |
| 기관소개서 PDF | 파일 미배치(안내 모달 작동) | `assets/docs/과학기술전략연구원(ISTS)_기관소개서_2026.pdf` | 배치 후 `build_dist.mjs` 재실행 |
