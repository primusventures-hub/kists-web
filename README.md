# 과학기술전략연구원 (Institute for Science and Technology Strategy, ISTS)

- 정체성: 기술·정책·사업화·평가 및 R&D 전략을 다루는 독립 연구·자문 트랙 (Est. 2026)
- 리더십: 원장 박대한 (공학박사)
- 브랜드 분리: 기존 상가운영/부동산 브랜드(프라이머스, 무아스터디카페 등)와 완전 분리

## 디렉터리 구조
- `src/` : `index.html`, `styles/tokens.css`, `scripts/main.js`, `scripts/grants-ui.js`
- `scripts/` : `fetch_grants.mjs` (과제 디텍션·스코어링·스키마 검증), `build_dist.mjs` (정적 배포 번들 빌더)
- `assets/` : `brand/`, `media/` (4종 비주얼 슬롯), `docs/` (기관소개서 PDF), `data/grants.json`
- `docs/` : `CONCEPT_AND_CI.md`, `RESEARCH_AND_GRANTS.md`, `MEDIA_PROMPTS.md`, `ONEPAGER_DRAFT.md`, `LAUNCH_CHECKLIST.md`
- `dist/` : Netlify/도메인 이관용 정적 배포 번들 (`gitignored`, `node scripts/build_dist.mjs`로 생성)
- `netlify.toml` : Netlify 정적 배포 및 보안 헤더 설정

## 로컬 실행 및 검증
```bash
cd "$HOME/Projects/ists-web"

# 1) 과제 디텍션 드라이런 및 스키마 검증
node scripts/fetch_grants.mjs --dry-run

# 2) 정적 배포 번들(dist/) 생성
node scripts/build_dist.mjs

# 3) 로컬 미리보기
python3 -m http.server 8000
# 개발 원본: http://localhost:8000/src/
# 배포 번들: http://localhost:8000/dist/
```
