# KISTS 미디어 에셋 4종 규격 및 생성 프롬프트 가이드

## 1. `assets/media/` 파일 슬롯 규격
모든 이미지는 `assets/media/` 아래에 아래 정확한 파일명으로 배치합니다. 파일이 아직 배치되지 않은 상태에서도 `src/scripts/main.js`가 자동으로 안전한 fallback UI(네이비 아키텍처 그리드 및 도메인 코드 카드)를 표시해 깨진 이미지 아이콘이 노출되지 않습니다.

| 슬롯 키 | 저장 경로 | 권장 비율 / 해상도 | 포맷 / 용량 목표 | 적용 섹션 |
|---|---|---|---|---|
| `hero-atrium` | `assets/media/hero-atrium.webp` | 16:9 / 1920×1080 | WebP (< 250KB) | Hero 배경 레이어 |
| `track-ai-robotics` | `assets/media/track-ai-robotics.webp` | 16:9 / 1280×720 | WebP (< 160KB) | Research 도메인 01 |
| `track-logistics-twin` | `assets/media/track-logistics-twin.webp` | 16:9 / 1280×720 | WebP (< 160KB) | Research 도메인 02 |
| `track-bio-deeptech` | `assets/media/track-bio-deeptech.webp` | 16:9 / 1280×720 | WebP (< 160KB) | Research 도메인 03 |

## 2. 공통 아트 디렉션
- **톤앤매너**: 공공·학술 연구기관과 딥테크 전략자문에 어울리는 차분하고 신뢰감 있는 에디토리얼 건축·산업 사진 톤.
- **컬러 팔레트**: 딥 네이비(`#0F2942`), 슬레이트 블루(`#3A6EA5`), 쿨 그레이, 깨끗한 자연광/실내 확산광.
- **금지 요소**: 과도한 네온 사이버펑크, SF 홀로그램 남발, 인물 클로즈업(초상권 이슈 방지), 텍스트·워터마크·로고 삽입.

## 3. 슬롯별 생성/수급 프롬프트
### 3-1. Hero 아트리움 (`hero-atrium.webp`)
> Architectural editorial photograph of a modern science and technology research institute atrium, minimalist glass and concrete geometry, soft cool daylight, subtle deep navy and slate steel accents, wide-angle horizontal composition, calm authoritative atmosphere, no text, no watermark, ultra clean 16:9.

### 3-2. AI·로보틱스·자율주행 (`track-ai-robotics.webp`)
> Editorial industrial photography of a precision humanoid or articulated robotic arm and autonomous mobility sensor testbed inside a clean high-tech R&D laboratory, muted navy and brushed aluminum palette, crisp laboratory lighting, documentary realism, no text, no neon glow, 16:9.

### 3-3. 로봇물류·디지털 트윈 (`track-logistics-twin.webp`)
> Clean wide-angle photograph of autonomous mobile robots (AMR) operating in an organized smart logistics fulfillment center with subtle architectural lines, cool steel-blue and white lighting, precision engineering aesthetic, documentary style, no text or logos, 16:9.

### 3-4. 바이오·딥테크 (`track-bio-deeptech.webp`)
> Editorial documentary photograph of a modern automated bio-research and deep-tech analytical laboratory, glass precision instruments, cleanroom surfaces, soft daylight with cool navy and silver tones, high credibility scientific aesthetic, no text, no watermark, 16:9.

## 4. 배치 후 검증 절차
1. 4종 WebP 파일을 `assets/media/`에 복사합니다.
2. `node scripts/build_dist.mjs`로 `dist/` 번들을 재생성합니다.
3. 로컬 서버(`python3 -m http.server 8000`)에서 `http://localhost:8000/src/` 및 `http://localhost:8000/dist/`를 열어 4개 슬롯의 실제 이미지 렌더링 및 해상도를 확인합니다.
