# KISTS 핵심 연구 영역 및 국가과제 디텍션 파이프라인

## 1. 4대 핵심 전략 연구·자문 영역
1. **AI · 로보틱스 · 자율주행**: 피지컬 AI 동향 조사, 자율주행 SW 검증, 제조·산업용 AI 적용성 평가 및 R&D 로드맵 설계
2. **로봇물류 · 디지털 트윈**: 자율주행 기반 물류로봇 현장실증, 물류 자동화 시뮬레이션 및 표준화 전략 수립
3. **바이오 · 딥테크**: AI×바이오 클러스터·연구데이터 거점 기획, 신약 후보물질 탐색 생태계 및 딥테크 사업화
4. **과학기술 정책 · 기술가치평가**: 국가·지자체 R&D 과제 기획 및 중간·최종 평가 대응, IP·기술가치평가(Valuation) 및 IR 고도화

## 2. 국가과제 디텍션 아키텍처
```text
[공식 API / RSS 소스 (.env: ISTS_GRANT_SOURCES)]
        │  (Rate Limit 1.2s / Timeout 8s / robots.txt 준수)
        ▼
scripts/fetch_grants.mjs  (--dry-run 기본값, --write 시 스냅샷 후 저장)
  - SHA-256 기반 중복 제거 (agency|title|url)
  - 키워드(+15) + 우선 부처/전문기관(+20) 적합도 스코어링 (0~100, 기준 >= 30)
  - 필수 필드 스키마 검증 (id, agency, track, title, deadline, fitScore, url)
        │
        ▼
assets/data/grants.json  (정적 데이터 피드)
        │
        ▼
src/scripts/grants-ui.js  (부처·과제 형태 필터링 및 카드 렌더링)
```

## 3. `assets/data/grants.json` 스키마 규격
```json
{
  "updatedAt": "2026-12-19T00:00:00Z",
  "count": 3,
  "items": [
    {
      "id": "G-01",
      "agency": "산업통상자원부",
      "track": "로봇물류·자율주행",
      "title": "자율주행 기반 물류로봇 현장실증 및 표준화 전략",
      "deadline": "2027-01-24",
      "fitScore": 95,
      "url": "#contact"
    }
  ]
}
```
- **필수 문자열 필드**: `id`, `agency`, `track`, `title`, `deadline`, `url` (빈 문자열 불가)
- **필수 수치 필드**: `fitScore` (`0 <= fitScore <= 100`)

## 4. 크롤링·수집 안전가드 및 실행 방법
- **공식 소스 우선**: NTIS, IRIS, 나라장터(G2B), 과기정통부·산업부·중기부 공식 API/RSS만 `.env`의 `ISTS_GRANT_SOURCES`에 등록합니다.
- **시크릿 격리**: API 인증키가 필요한 경우 `.env`에만 저장하고 저장소에는 절대 커밋하지 않습니다.
- **검증 및 갱신 명령**:
  ```bash
  # 1) 기본 드라이런 (파일 미수정, 스키마·스코어 검증)
  node scripts/fetch_grants.mjs --dry-run

  # 2) 실제 반영 (자동으로 .bak-snapshot/grants.<timestamp>.json 백업 후 저장)
  node scripts/fetch_grants.mjs --write
  ```
