// KISTS Dedicated Strategic Domain Page Engine (01–07)
// Powers 7 non-overlapping sub-pages with full 6-language localization, live ecosystem track filtering,
// domain-specific research scopes, 4-stage execution workflows, and direct topic-preselected inquiry links.

const UI_LABELS = {
  en: {
    backHome: "← Back to KISTS Main",
    scopeEyebrow: "RESEARCH & TECHNICAL SCOPE",
    scopeTitle: "Core Technical Architecture & Analytical Pillars",
    workflowEyebrow: "4-STAGE EXECUTION WORKFLOW",
    workflowTitle: "Field Validation & Advisory Methodology",
    ecoEyebrow: "LIVE LINKED DIGITAL-TWIN TRACKS",
    ecoTitle: "Active Sectoral Collaboration Matrix",
    ecoEmpty: "All tracks are synchronized with KISTS Digital-Twin Matrix.",
    delivEyebrow: "STANDARD DELIVERABLES",
    delivTitle: "Verified Outputs & Direct Advisory",
    inquireBtn: "Request Domain Advisory →",
    brochureBtn: "Institute Profile PDF",
    allDomains: "Explore All 7 Strategic Domains",
    sourceLabel: "Official Source ↗",
    divHeading: "4 Core Research Divisions & Governance Councils"
  },
  ko: {
    backHome: "← 과학기술전략연구원 메인으로",
    scopeEyebrow: "연구개발 및 기술 범위",
    scopeTitle: "핵심 기술 아키텍처 및 세부 연구 영역",
    workflowEyebrow: "4단계 실증·자문 워크플로우",
    workflowTitle: "현장 검증 및 전략 수립 프로세스",
    ecoEyebrow: "실시간 연동 디지털트윈 트랙",
    ecoTitle: "해당 분야 산학연·산업 협력 R&D 매트릭스",
    ecoEmpty: "KISTS 디지털트윈 매트릭스와 실시간 연동됩니다.",
    delivEyebrow: "표준 산출물 및 자문 연계",
    delivTitle: "검증 기반 보고서 및 전담 자문 신청",
    inquireBtn: "해당 분야 자문 문의하기 →",
    brochureBtn: "기관소개서 PDF 보기",
    allDomains: "7대 전략 연구 도메인 전체 보기",
    sourceLabel: "공식 출처 ↗",
    divHeading: "4대 연구본부 및 심의·투자 자문 위원회"
  },
  ja: {
    backHome: "← KISTS メインへ戻る",
    scopeEyebrow: "研究開発・技術範囲",
    scopeTitle: "主要技術アーキテクチャおよび研究領域",
    workflowEyebrow: "4段階実証・助言プロセス",
    workflowTitle: "現場検証および戦略設計ワークフロー",
    ecoEyebrow: "連動デジタルツイントラック",
    ecoTitle: "該当分野の産学官連携R&Dマトリクス",
    ecoEmpty: "KISTSデジタルツインとリアルタイム連動しています。",
    delivEyebrow: "標準成果物・相談窓口",
    delivTitle: "検証済みレポートおよび専門助言の依頼",
    inquireBtn: "この分野の助言を相談 →",
    brochureBtn: "機関紹介PDF",
    allDomains: "7大戦略研究ドメイン一覧",
    sourceLabel: "公式出典 ↗",
    divHeading: "4大研究本部および評価・投資委員会"
  },
  zh: {
    backHome: "← 返回 KISTS 主页",
    scopeEyebrow: "研发与技术范围",
    scopeTitle: "核心技术架构与重点研究维度",
    workflowEyebrow: "4阶段实证与咨询流程",
    workflowTitle: "现场验证与战略交付方法论",
    ecoEyebrow: "实时联动数字孪生轨道",
    ecoTitle: "本领域产学研协同研发矩阵",
    ecoEmpty: "已与 KISTS 数字孪生矩阵实时同步。",
    delivEyebrow: "标准交付物与专项咨询",
    delivTitle: "实证报告与定向专家咨询",
    inquireBtn: "申请本领域专项咨询 →",
    brochureBtn: "机构简介 PDF",
    allDomains: "浏览全部 7 大战略研究领域",
    sourceLabel: "官方来源 ↗",
    divHeading: "四大研究学部与评审·投资委员会"
  },
  es: {
    backHome: "← Volver al inicio de KISTS",
    scopeEyebrow: "ALCANCE TÉCNICO Y DE I+D",
    scopeTitle: "Arquitectura Técnica y Pilares de Investigación",
    workflowEyebrow: "FLUJO DE EJECUCIÓN EN 4 ETAPAS",
    workflowTitle: "Validación de Campo y Metodología de Asesoría",
    ecoEyebrow: "LÍNEAS CONECTADAS DEL GEMELO DIGITAL",
    ecoTitle: "Matriz Sectorial Activa de Colaboración I+D",
    ecoEmpty: "Sincronizado con la matriz digital de KISTS.",
    delivEyebrow: "ENTREGABLES ESTÁNDAR",
    delivTitle: "Informes Verificados y Asesoría Directa",
    inquireBtn: "Solicitar asesoría en esta área →",
    brochureBtn: "PDF Institucional",
    allDomains: "Explorar los 7 Dominios Estratégicos",
    sourceLabel: "Fuente oficial ↗",
    divHeading: "4 Divisiones de Investigación y Consejos de Gobernanza"
  },
  fr: {
    backHome: "← Retour à l’accueil KISTS",
    scopeEyebrow: "PÉRIMÈTRE R&D ET TECHNIQUE",
    scopeTitle: "Architecture Technique et Piliers de Recherche",
    workflowEyebrow: "PROCESSUS D’EXÉCUTION EN 4 ÉTAPES",
    workflowTitle: "Validation Terrain et Méthodologie de Conseil",
    ecoEyebrow: "AXES LIÉS AU JUMEAU NUMÉRIQUE",
    ecoTitle: "Matrice Sectorielle Active de R&D Collaborative",
    ecoEmpty: "Synchronisé en direct avec le jumeau numérique KISTS.",
    delivEyebrow: "LIVRABLES STANDARDS",
    delivTitle: "Rapports Vérifiés et Conseil Dédié",
    inquireBtn: "Demander un conseil sur cet axe →",
    brochureBtn: "PDF Institutionnel",
    allDomains: "Explorer les 7 Domaines Stratégiques",
    sourceLabel: "Source officielle ↗",
    divHeading: "4 Divisions de Recherche et Conseils de Gouvernance"
  }
};

export const DOMAIN_PAGES = [
  {
    slug: "physical-ai",
    href: "./domain-physical-ai.html",
    num: "01",
    strip: "PHYSICAL AI",
    image: "../assets/media/track-ai-robotics.webp",
    sectors: ["mobility"],
    topic: "Physical AI, Robotics & Autonomous Logistics",
    kpis: [
      { val: "1,066", en: "Korea Robot Density (#1 Globally)", ko: "한국 로봇 밀도 (세계 1위 · 1만 명당)", src: "https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany", srcName: "IFR World Robotics" },
      { val: "603K", en: "Global Industrial Robot Installs (2026)", ko: "글로벌 산업용 로봇 연간 설치량 (2026)", src: "https://ifr.org/worldrobotics/report-2026", srcName: "IFR 2026" },
      { val: "7.0×", en: "Ratio vs. Global Average Density", ko: "글로벌 평균(152대) 대비 배수", src: "https://ifr.org/worldrobotics/report-2026", srcName: "IFR Benchmark" }
    ],
    en: {
      title: "Physical AI, Industrial Robotics & Autonomous Mobility",
      tagline: "Autonomous Systems. Verified in the Field.",
      lead: "KISTS bridges laboratory robotics breakthroughs and industrial factory/mobility deployment through rigorous TRL/MRL validation, safety certification alignment, and national R&D roadmapping.",
      scopes: [
        { code: "01-A", title: "Embodied AI & VLA Control Benchmarking", desc: "Evaluating vision-language-action (VLA) foundation models against real-world industrial manipulation latency, precision, and failure recovery thresholds." },
        { code: "01-B", title: "Autonomous Mobility & Edge Sensor Fusion", desc: "Safety-case verification and scenario testing for LiDAR/radar/vision fusion in industrial yards, autonomous shuttles, and off-highway machinery." },
        { code: "01-C", title: "Cobot & Humanoid Safety Alignment", desc: "Mapping ISO 10218, ISO/TS 15066, and Korean accredited testing standards (KOLAS) directly into corporate R&D specifications." },
        { code: "01-D", title: "National Robotics R&D & Testbed Roadmaps", desc: "Designing multi-year consortium architectures uniting domestic robot OEMs, component suppliers (actuators/reducers), and public testbeds." }
      ],
      steps: [
        { step: "STAGE 01", title: "System & TRL Diagnostics", desc: "Baseline audit of actuator/sensor BOM, control software maturity, and target industrial environment constraints." },
        { step: "STAGE 02", title: "Field KPI & Safety Mapping", desc: "Aligning engineering performance targets with accredited laboratory test protocols and regulatory requirements." },
        { step: "STAGE 03", title: "Digital-Twin Stress Validation", desc: "Simulating edge-case failures, cycle-time bottlenecks, and fleet scalability before full capital deployment." },
        { step: "STAGE 04", title: "Consortium & R&D Execution", desc: "Structuring national R&D proposals, commercialization milestones, and global market entry benchmarks." }
      ],
      deliverables: ["Physical AI Technology Dossier", "TRL/MRL Field Verification Report", "ISO/KOLAS Safety Alignment Matrix", "National R&D Consortium Roadmap"]
    },
    ko: {
      title: "피지컬 AI·산업용 로보틱스 및 자율 모빌리티",
      tagline: "자율 시스템. 공학·현장 실증 데이터로 검증합니다.",
      lead: "과학기술전략연구원(KISTS)은 연구실 수준의 로보틱스 기술을 실제 제조·모빌리티 현장에 안착시키기 위해 TRL/MRL 실증 검증, 안전 인증 정합성 분석, 국가·기업 R&D 로드맵을 통합 수행합니다.",
      scopes: [
        { code: "01-A", title: "임바디드 AI·VLA 제어 성능 벤치마킹", desc: "비전-언어-행동(VLA) 파운데이션 모델의 실제 제조 현장 정밀도, 추론 지연시간, 예외 복구 신뢰도를 정량 검증합니다." },
        { code: "01-B", title: "자율주행·엣지 센서 퓨전 실증", desc: "라이다·레이더·비전 융합 자율 모빌리티 및 특수목적 무인 이동체의 실환경 시나리오·안전성 평가를 설계합니다." },
        { code: "01-C", title: "협동로봇·휴머노이드 안전 규격 정합", desc: "ISO 10218, ISO/TS 15066 및 국내 공인시험성적서(KOLAS) 기준을 R&D 정량 목표에 선제적으로 매핑합니다." },
        { code: "01-D", title: "국가 로보틱스 R&D·테스트베드 기획", desc: "로봇 완성체·핵심부품(구동기·감속기)·공공 실증센터를 연계한 다년도 국가 R&D 컨소시엄 로드맵을 수립합니다." }
      ],
      steps: [
        { step: "STAGE 01", title: "시스템·TRL 정밀 진단", desc: "구동기·센서 BOM, 제어 소프트웨어 성숙도 및 도입 현장 환경 제약을 기준선으로 진단합니다." },
        { step: "STAGE 02", title: "현장 KPI·안전 규격 매핑", desc: "기업의 공학 성능 지표를 공인시험기관 평가 항목 및 국내외 안전 규격과 1:1 정합시킵니다." },
        { step: "STAGE 03", title: "디지털트윈 한계 시뮬레이션", desc: "설비 투자 전 예외 상황, 사이클타임 병목, 다기종 군집 확장성을 사전 검증합니다." },
        { step: "STAGE 04", title: "컨소시엄·사업화 실행", desc: "정부 대형 R&D 제안서 아키텍처, 기술사업화 마일스톤 및 글로벌 진출 전략을 완성합니다." }
      ],
      deliverables: ["피지컬 AI 기술 인텔리전스 보고서", "TRL/MRL 현장 실증 검증서", "ISO·KOLAS 안전 정합성 매트릭스", "국가 R&D 컨소시엄 로드맵"]
    }
  },
  {
    slug: "ai-bio",
    href: "./domain-ai-bio.html",
    num: "02",
    strip: "AI × BIO & SDL",
    image: "../assets/media/team-bio-sdl.webp",
    sectors: ["bio"],
    topic: "AI x Bio, Self-Driving Labs & Healthcare",
    kpis: [
      { val: "$101B", en: "Global Bioengineering Investment Momentum", ko: "글로벌 바이오엔지니어링 투자 규모", src: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech", srcName: "McKinsey Tech Trends" },
      { val: "5 Tracks", en: "Active AI × Bio & SDL R&D Tracks", ko: "KISTS 바이오·SDL 전담 협력 트랙", src: "./index.html#ecosystem", srcName: "KISTS Matrix" },
      { val: "SDL", en: "Closed-Loop Automated Lab Architecture", ko: "폐쇄루프 자율실험실(SDL) 거버넌스", src: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech", srcName: "AI for Science" }
    ],
    en: {
      title: "AI × Bio Hubs & Self-Driving Laboratories (SDL)",
      tagline: "Automated Science. Accelerated Discovery.",
      lead: "Structuring next-generation bio-foundation model data hubs, closed-loop automated wet-labs, and hospital-institute-pharma governance frameworks for Korea and global bio-clusters.",
      scopes: [
        { code: "02-A", title: "Bio-Foundation Model Data Hub Governance", desc: "Designing federated multi-omics, clinical imaging, and de-identified hospital data pipelines compliant with privacy and bioethics laws." },
        { code: "02-B", title: "Self-Driving Lab (SDL) Infrastructure", desc: "Planning liquid-handling robotics, closed-loop hypothesis generation, and high-throughput screening testbeds for drug discovery and synthetic biology." },
        { code: "02-C", title: "Pre-Clinical Technical & Regulatory Feasibility", desc: "Bridging AI target discovery with IND-enabling validation, MFDS/FDA digital guidance alignment, and translational milestones." },
        { code: "02-D", title: "Regional Bio-Cluster Masterplanning", desc: "Connecting universities, tertiary hospitals, CDMOs, and deep-tech bio ventures into measurable regional innovation ecosystems." }
      ],
      steps: [
        { step: "STAGE 01", title: "Bio-Data & Lab Audit", desc: "Assessing existing wet-lab automation readiness, data schema standardization, and IRB/privacy compliance gaps." },
        { step: "STAGE 02", title: "Hub Architecture Design", desc: "Specifying federated compute, robotic assay modules, and multi-institution IP/data-sharing governance." },
        { step: "STAGE 03", title: "Translational Feasibility", desc: "Benchmarking candidate pipelines on scientific defensibility, development timelines, and rNPV economics." },
        { step: "STAGE 04", title: "Cluster & Grant Mobilization", desc: "Structuring national bio-R&D consortiums, CDMO partnerships, and global co-development frameworks." }
      ],
      deliverables: ["Bio-Data Hub Masterplan", "Self-Driving Lab (SDL) Blueprint", "Pre-Clinical & Regulatory Dossier", "Bio-Cluster Governance Charter"]
    },
    ko: {
      title: "AI × 바이오 허브 및 자율실험실(SDL) 아키텍처",
      tagline: "자율실험실(SDL). 신약·바이오 연구 패러다임을 가속합니다.",
      lead: "AI 신약개발 생태계, 바이오 파운데이션 모델 데이터 거점, 병원·출연연·제약사 연계 자율실험실(SDL) 인프라 및 거버넌스 마스터플랜을 설계합니다.",
      scopes: [
        { code: "02-A", title: "바이오 데이터 허브 거버넌스", desc: "멀티오믹스·임상 데이터 가명처리, 연합학습 파이프라인 및 생명윤리·개인정보 법제 정합 구조를 설계합니다." },
        { code: "02-B", title: "자율실험실(SDL) 자동화 인프라", desc: "액체 핸들링 로봇, AI 가설 생성-실험-검증 폐쇄루프(Closed-loop) 기반 고속 스크리닝 테스트베드를 기획합니다." },
        { code: "02-C", title: "전임상 기술·인허가 타당성 검증", desc: "AI 후보물질 도출 단계에서 식약처(MFDS)·FDA 가이드라인 및 IND 진입 마일스톤을 선제 정합합니다." },
        { code: "02-D", title: "광역 바이오 클러스터 마스터플랜", desc: "상급종합병원·대학·CDMO·딥테크 바이오 벤처를 연계한 실증형 클러스터 운영 모델을 수립합니다." }
      ],
      steps: [
        { step: "STAGE 01", title: "바이오 데이터·실험실 진단", desc: "기존 습식 실험실 자동화 수준, 데이터 표준화 및 IRB·규제 정합성 공백을 정밀 진단합니다." },
        { step: "STAGE 02", title: "허브·SDL 아키텍처 설계", desc: "연산 인프라, 자동화 장비 모듈, 참여 기관 간 데이터·지식재산권 공유 거버넌스를 구조화합니다." },
        { step: "STAGE 03", title: "중개연구·사업성 검증", desc: "후보 파이프라인의 과학적 방어력, 개발 기간, rNPV 기반 기술가치와 사업화 리스크를 평가합니다." },
        { step: "STAGE 04", title: "클러스터·대형 R&D 연계", desc: "국가 바이오 대형 과제 컨소시엄 구성 및 글로벌 공동연구·CDMO 협력 체계를 구축합니다." }
      ],
      deliverables: ["바이오 데이터 허브 마스터플랜", "자율실험실(SDL) 구축 청사진", "전임상·인허가 타당성 보고서", "바이오 클러스터 거버넌스 설계서"]
    }
  },
  {
    slug: "smart-logistics",
    href: "./domain-smart-logistics.html",
    num: "03",
    strip: "SMART LOGISTICS",
    image: "../assets/media/track-logistics-twin.webp",
    sectors: ["logistics"],
    topic: "Physical AI, Robotics & Autonomous Logistics",
    kpis: [
      { val: "117.5K", en: "Global Professional Logistics Robots (2026)", ko: "글로벌 전문 물류 로봇 설치량 (2026)", src: "https://ifr.org/worldrobotics/report-2026", srcName: "IFR World Robotics" },
      { val: "+21%", en: "YoY Global Logistics Robotics Growth", ko: "물류 로봇 전년 대비 성장률", src: "https://ifr.org/worldrobotics/report-2026", srcName: "IFR 2026" },
      { val: "ISO 3691-4", en: "Driverless Industrial Truck Safety Standard", ko: "무인 산업차량·AMR 국제 안전 표준", src: "https://ifr.org/worldrobotics/report-2026", srcName: "Safety Alignment" }
    ],
    en: {
      title: "Smart Robotics Logistics & Fulfillment Digital Twin",
      tagline: "Throughput Simulation. Verified Industrial ROI.",
      lead: "End-to-end engineering validation for AMR fulfillment centers, cold-chain robotics, port/yard automation, safety certification, and CAPEX/OPEX payback modeling.",
      scopes: [
        { code: "03-A", title: "Fulfillment Throughput & Bottleneck Twin", desc: "Discrete-event and agent-based digital twin modeling of pick-rate, aisle congestion, charging queues, and peak-season resilience." },
        { code: "03-B", title: "Multi-Vendor Fleet (WMS/WCS/FMS) Integration", desc: "Interoperability audit across heterogeneous AMRs, AS/RS shuttles, and legacy Warehouse Management Systems (VDA 5050 alignment)." },
        { code: "03-C", title: "Industrial Safety & ISO 3691-4 Compliance", desc: "Human-robot shared floor zoning, emergency stop latency verification, and cold-chain/hazardous environment safety audits." },
        { code: "03-D", title: "Unit Economics & CAPEX Payback Modeling", desc: "Comparing lease vs. purchase, RaaS (Robotics-as-a-Service) structures, maintenance overhead, and labor-shift sensitivity." }
      ],
      steps: [
        { step: "STAGE 01", title: "Warehouse Telemetry Audit", desc: "Capturing SKU velocity, order profiles, floor layout geometry, and current labor/error baselines." },
        { step: "STAGE 02", title: "Digital-Twin Stress Modeling", desc: "Running 1.0× to 3.5× peak-load simulations to right-size AMR fleet counts and charging infrastructure." },
        { step: "STAGE 03", title: "Safety & FMS Verification", desc: "Auditing ISO 3691-4 safety zones, Wi-Fi/5G handover stability, and WMS/WCS API fail-safes." },
        { step: "STAGE 04", title: "ROI Sign-Off & Pilot Scale-Up", desc: "Delivering board-ready CAPEX payback dossiers and phased multi-site rollout specifications." }
      ],
      deliverables: ["Fulfillment Digital-Twin Simulation Report", "AMR Fleet Sizing & FMS Architecture", "ISO 3691-4 Safety Audit Checklist", "CAPEX/OPEX Payback & RaaS Model"]
    },
    ko: {
      title: "스마트 로보틱스 물류 및 풀필먼트 디지털 트윈",
      tagline: "물동량 시뮬레이션과 산업 ROI를 데이터로 검증합니다.",
      lead: "자율이동로봇(AMR) 풀필먼트 센터 실증, 이기종 군집제어(FMS) 정합성, ISO 3691-4 안전 표준 검증 및 설비투자(CAPEX) 회수기간(Payback) 모델링을 전담합니다.",
      scopes: [
        { code: "03-A", title: "풀필먼트 처리량·병목 디지털 트윈", desc: "피킹 처리량, 통로 교착, 충전 대기열, 성수기 피크 부하를 디지털 트윈으로 사전 시뮬레이션합니다." },
        { code: "03-B", title: "이기종 WMS·WCS·FMS 통합 정합", desc: "다기종 AMR·AS/RS 셔틀과 기존 물류시스템 간 VDA 5050 표준 인터페이스 및 제어 지연 리스크를 진단합니다." },
        { code: "03-C", title: "현장 안전·ISO 3691-4 표준 검증", desc: "작업자-로봇 혼재 구역 안전 구획, 비상정지 응답성 및 저온·콜드체인 환경 신뢰성을 감사합니다." },
        { code: "03-D", title: "유닛 이코노믹스·투자 회수(ROI) 모델", desc: "직접 도입 vs. RaaS(구독형 로봇), 유지보수 비용, 인력 교대 민감도를 반영한 이사회 보고용 ROI를 산출합니다." }
      ],
      steps: [
        { step: "STAGE 01", title: "물류센터 텔레메트리 진단", desc: "SKU 회전율, 주문 패턴, 동선 레이아웃 및 현행 작업 생산성·오류율 기준선을 계측합니다." },
        { step: "STAGE 02", title: "피크 부하 트윈 시뮬레이션", desc: "평시 대비 1.5~3.5배 물동량 시나리오로 적정 AMR 대수와 충전 인프라 규모를 최적화합니다." },
        { step: "STAGE 03", title: "안전·통신·FMS 통합 검증", desc: "ISO 3691-4 안전 구역, 사내 5G/Wi-Fi 핸드오버 안정성, WMS/WCS 장애 복구 절차를 점검합니다." },
        { step: "STAGE 04", title: "ROI 확정 및 다거점 확산", desc: "투자심의용 CAPEX 회수 보고서와 단계별 멀티센터 확산 표준 사양서를 납품합니다." }
      ],
      deliverables: ["풀필먼트 디지털트윈 시뮬레이션 보고서", "AMR 적정 대수·FMS 통합 설계서", "ISO 3691-4 안전성 감사 체크리스트", "CAPEX/OPEX·RaaS 투자 회수 모델"]
    }
  },
  {
    slug: "national-rd",
    href: "./domain-national-rd.html",
    num: "04",
    strip: "NATIONAL R&D",
    image: "../assets/media/team-policy-roundtable.webp",
    sectors: ["public"],
    topic: "National R&D Planning & Evaluation",
    kpis: [
      { val: "35.3T KRW", en: "2026 Korea National R&D Budget (+19.3%)", ko: "2026 대한민국 국가 R&D 예산 (+19.3%)", src: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1159", srcName: "MSIT 2026" },
      { val: "+106.1%", en: "2026 National AI R&D Budget Expansion", ko: "2026 국가 AI R&D 예산 전년 대비 증가율", src: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1159", srcName: "MSIT AI Track" },
      { val: "3 Ministries", en: "MSIT · MOTIE · MSS Full Lifecycle Coverage", ko: "과기정통부·산업부·중기부 전주기 대응", src: "./index.html#grants", srcName: "KISTS Program Feed" }
    ],
    en: {
      title: "National R&D Program Architecture, Policy & Evaluation",
      tagline: "RFP Architecture. Evidence-Backed Evaluation Defense.",
      lead: "End-to-end strategic planning, ex-ante feasibility, logic-model KPI design, and mock evaluation defense across Korean ministries (MSIT, MOTIE, MSS) and global S&T policy benchmarks.",
      scopes: [
        { code: "04-A", title: "Large-Scale RFP & Mission Program Design", desc: "Structuring problem statements, technology trees, budget justifications, and consortium roles aligned with national strategic technology roadmaps." },
        { code: "04-B", title: "Logic-Model KPI & Test-Report Alignment", desc: "Ensuring contracted quantitative metrics match accredited testing laboratory capabilities and verifiable commercialization evidence." },
        { code: "04-C", title: "Mid-Term & Final Evaluation Defense", desc: "Running structured mock evaluation panels with domain fellows 4 weeks ahead of official review, complete with Q&A defense decks." },
        { code: "04-D", title: "Regulatory Sandbox & Cross-Border Policy Mix", desc: "Benchmarking US, EU, Japan, and Korea regulatory frameworks to unlock demonstration exemptions and fast-track standards." }
      ],
      steps: [
        { step: "STAGE 01", title: "Policy & RFP Fit Analysis", desc: "Mapping national budget priorities, ministry evaluation rubrics, and competitive consortium positioning." },
        { step: "STAGE 02", title: "Logic-Model & KPI Engineering", desc: "Building causal input-output-outcome matrices with auditable quantitative milestones." },
        { step: "STAGE 03", title: "Mock Panel Stress Review", desc: "Simulating strict technical, economic, and policy-relevance questioning with external/internal reviewers." },
        { step: "STAGE 04", title: "Evaluation & Follow-On Scaling", desc: "Supporting formal presentation defense and linking completed R&D to follow-on commercialization programs." }
      ],
      deliverables: ["National R&D Master Proposal Blueprint", "Logic-Model KPI Verification Matrix", "Mock Panel Review & Q&A Defense Deck", "Regulatory Sandbox Policy Brief"]
    },
    ko: {
      title: "국가 R&D 사업 기획·정책 연구 및 성과평가 대응",
      tagline: "RFP 아키텍처와 객관적 성과평가 대응의 표준을 세웁니다.",
      lead: "과기정통부·산업부·중기부 대형 R&D 기획, 사전 타당성 검토, 논리모형 기반 정량 KPI 설계, 중간·최종 평가 모의심사 및 규제 샌드박스 정책 연구를 수행합니다.",
      scopes: [
        { code: "04-A", title: "대형 국가 R&D RFP·예타 기획", desc: "국가전략기술 로드맵에 부합하는 문제 정의, 기술트리, 예산 산출 근거 및 산학연 컨소시엄 역할 분담을 설계합니다." },
        { code: "04-B", title: "논리모형 KPI·시험성적서 정합", desc: "협약 정량지표와 공인시험기관 성적서·사업화 증빙 간의 범위 불일치를 사전 제거합니다." },
        { code: "04-C", title: "중간·최종평가 모의심사 대응", desc: "본 평가 4주 전 분야별 위원단 모의심사를 진행하고 핵심 질의응답(Q&A) 백업 덱을 구축합니다." },
        { code: "04-D", title: "규제 샌드박스·글로벌 정책 비교", desc: "미국·EU·일본·한국 규제 제도를 비교 분석해 실증 특례 신청과 표준 선점 전략을 도출합니다." }
      ],
      steps: [
        { step: "STAGE 01", title: "정책·공고 적합성 진단", desc: "부처별 예산 방향, 평가지표 배점 구조 및 컨소시엄 경쟁 우위를 정밀 분석합니다." },
        { step: "STAGE 02", title: "논리모형·정량 KPI 설계", desc: "투입-산출-성과 인과 구조와 감사 가능한 연차별 정량 마일스톤을 수립합니다." },
        { step: "STAGE 03", title: "모의평가 패널 스트레스 테스트", desc: "기술성·경제성·정책 부합성 관점의 고강도 모의심사로 취약 논리를 보완합니다." },
        { step: "STAGE 04", title: "본 평가 대응·후속 과제 연계", desc: "최종 발표 대응과 과제 종료 후 후속 사업화·스케일업 과제 연계를 지원합니다." }
      ],
      deliverables: ["국가 R&D 기획·제안서 마스터 블루프린트", "논리모형 KPI 정합성 검증표", "모의심사 리포트 및 Q&A 대응 덱", "규제 샌드박스 정책 제안서"]
    }
  },
  {
    slug: "valuation-ir",
    href: "./domain-valuation-ir.html",
    num: "05",
    strip: "VALUATION & IR",
    image: "../assets/media/team-valuation-advisory.webp",
    sectors: ["mobility", "bio", "semicon"],
    topic: "Deep-Tech Valuation, Tech Transfer & IR",
    kpis: [
      { val: "$21B", en: "Physical AI Capital Deployed (8M 2026)", ko: "글로벌 피지컬 AI 투자 규모 (2026 8M)", src: "https://www.marketscale.com/industries/industrial-iot/physical-ai-value-may-move-from-robot-hardware-to-deployment-mckinsey-finds", srcName: "McKinsey 2026" },
      { val: "$1T+", en: "Projected 2035 Deployment Value Pool", ko: "2035년 피지컬 AI 현장 배치 가치 전망", src: "https://www.marketscale.com/industries/industrial-iot/physical-ai-value-may-move-from-robot-hardware-to-deployment-mckinsey-finds", srcName: "McKinsey Outlook" },
      { val: "rNPV / DCF", en: "Engineering-Grounded Valuation Engine", ko: "공학 BOM·IP 기반 정량 가치평가 모델", src: "./index.html#insights", srcName: "KISTS Brief" }
    ],
    en: {
      title: "Deep-Tech Valuation, IP Defensibility & Institutional IR",
      tagline: "Engineering BOM to Investment-Grade rNPV.",
      lead: "Translating complex hardware, AI, and bio engineering assets into transparent IP defensibility scores, unit-economics models, policy-finance readiness (TIPS/TCB), and institutional VC data rooms.",
      scopes: [
        { code: "05-A", title: "IP & Patent Defensibility Scoring", desc: "Quantitative IPC/CPC claim-breadth analysis, design-around barrier mapping, and freedom-to-operate (FTO) risk screening." },
        { code: "05-B", title: "Engineering BOM & Unit Economics", desc: "Deconstructing component cost curves, scale-up yield assumptions, service overhead, and customer payback horizons." },
        { code: "05-C", title: "Risk-Adjusted Valuation (rNPV / DCF)", desc: "Stage-gated probability-weighted valuation models reconciled with global public/private deep-tech transaction comparables." },
        { code: "05-D", title: "Policy Finance (TIPS/TCB) & Institutional IR", desc: "Building a single source-of-truth data room serving technology credit assessments, sovereign funds, and global venture investors." }
      ],
      steps: [
        { step: "STAGE 01", title: "Technical & IP Due Diligence", desc: "Auditing core algorithms, hardware BOM, patent portfolio breadth, and incumbent switching costs." },
        { step: "STAGE 02", title: "Unit Economics & Market Sizing", desc: "Modeling bottom-up TAM/SAM/SOM grounded in verified industrial adoption and pricing elasticity." },
        { step: "STAGE 03", title: "rNPV / DCF & Scenario Modeling", desc: "Constructing base/upside/downside sensitivity tables and capital-runway milestone triggers." },
        { step: "STAGE 04", title: "Investor Data Room & Roadshow", desc: "Delivering institutional IR decks, TCB/TIPS technical narratives, and Q&A diligence memos." }
      ],
      deliverables: ["Deep-Tech Valuation Report (rNPV/DCF)", "IP Defensibility & White-Space Matrix", "BOM & Unit-Economics Financial Model", "Institutional VC & Policy-Finance IR Deck"]
    },
    ko: {
      title: "딥테크 기술가치평가, IP 방어력 및 기관 IR 전략",
      tagline: "공학 BOM 데이터에서 투자급 rNPV 가치평가까지.",
      lead: "딥테크 기업의 핵심 공학·특허 자산을 기관투자자와 정책금융이 즉시 신뢰할 수 있는 IP 방어력 지표, 유닛 이코노믹스, rNPV/DCF 가치평가 및 통합 IR 데이터룸으로 구조화합니다.",
      scopes: [
        { code: "05-A", title: "특허·IP 방어력 정량 평가", desc: "IPC/CPC 청구항 권리범위, 회피설계 난이도, 경쟁사 특허 장벽 및 FTO 리스크를 정량 점수화합니다." },
        { code: "05-B", title: "공학 BOM·유닛 이코노믹스 모델", desc: "부품 원가 곡선, 양산 수율 가정, 유지보수 비용 및 고객사 투자 회수기간을 투명하게 모델링합니다." },
        { code: "05-C", title: "위험조정 가치평가 (rNPV / DCF)", desc: "TRL 단계별 성공 확률과 글로벌 딥테크 투자·M&A 멀티플을 결합한 합리적 기업가치를 산출합니다." },
        { code: "05-D", title: "정책금융(TIPS·TCB) 및 기관 VC IR", desc: "기술신용평가(TCB), 스케일업 팁스, 글로벌 기관 VC 실사에 공통 대응하는 단일 데이터룸을 구축합니다." }
      ],
      steps: [
        { step: "STAGE 01", title: "기술·IP 정밀 실사(DD)", desc: "핵심 알고리즘·하드웨어 BOM·특허 포트폴리오 및 기존 대안 대비 전환장벽을 감사합니다." },
        { step: "STAGE 02", title: "유닛 이코노믹스·시장 산정", desc: "실제 산업 도입률과 가격 탄력성에 기반한 바텀업(Bottom-up) 시장 규모를 산출합니다." },
        { step: "STAGE 03", title: "rNPV·민감도 재무 모델링", desc: "기본·낙관·보수 시나리오별 가치 민감도와 투자 마일스톤 연계 자금 소요를 설계합니다." },
        { step: "STAGE 04", title: "기관 IR 데이터룸·실사 대응", desc: "투자심의용 IR 덱, TCB/TIPS 기술서술서 및 기관 투자자 실사 Q&A 메모를 완성합니다." }
      ],
      deliverables: ["딥테크 기술가치평가 보고서 (rNPV/DCF)", "IP 방어력·공백기술 분석 매트릭스", "BOM·유닛 이코노믹스 재무 모델", "기관 VC·정책금융 통합 IR 데이터룸"]
    }
  },
  {
    slug: "semicon-energy",
    href: "./domain-semicon-energy.html",
    num: "06",
    strip: "SEMICON & ENERGY",
    image: "../assets/media/hero-atrium.webp",
    sectors: ["semicon", "energy"],
    topic: "S&T Policy, Foresight & Regulatory Research",
    kpis: [
      { val: "10 Tracks", en: "5 Semicon/Materials + 5 Energy/Climate Tracks", ko: "반도체·소부장 5개 + 에너지·기후 5개 트랙", src: "./index.html#ecosystem", srcName: "KISTS Matrix" },
      { val: "2026–2040", en: "15-Year Strategic Supply-Chain Horizon", ko: "15년 중장기 공급망·전환 예측 지평", src: "https://www.isi.fraunhofer.de/en/competence-center/foresight.html", srcName: "Fraunhofer Foresight" },
      { val: "Dual Pillar", en: "AI Compute Hardware + Grid Decarbonization", ko: "AI 반도체 인프라 + 청정에너지 그리드", src: "./index.html#methods", srcName: "Policy Mix" }
    ],
    en: {
      title: "Semiconductor Supply Chain, Materials & Climate Tech",
      tagline: "Strategic Materials Sovereignty. Resilient Clean Grids.",
      lead: "Integrating sovereign AI semiconductor & advanced packaging roadmaps with industrial decarbonization, energy storage, and clean-grid resilience across 10 dedicated sectoral tracks.",
      scopes: [
        { code: "06-A", title: "AI Semiconductors & Advanced Packaging", desc: "Technology foresight for HBM, chiplets, glass substrates, power semiconductors (SiC/GaN), and EDA/verification ecosystems." },
        { code: "06-B", title: "Materials, Parts & Equipment (MPE) Chokepoints", desc: "Mapping global supply-chain concentration risks, localization TRL readiness, and cross-border joint R&D alliances." },
        { code: "06-C", title: "AI Data-Center Power & Grid Resilience", desc: "Analyzing clean baseload, SMR/ESS integration, grid-edge digital twins, and industrial energy-efficiency standards." },
        { code: "06-D", title: "Climate-Tech Policy Mix & CBAM Strategy", desc: "Aligning EU CBAM, IRA/NZIA incentives, and domestic carbon-neutral R&D subsidies into actionable corporate transition plans." }
      ],
      steps: [
        { step: "STAGE 01", title: "Supply-Chain & Policy Scan", desc: "Identifying critical material dependencies, export-control exposure, and carbon border compliance gaps." },
        { step: "STAGE 02", title: "TRL & Process Benchmarking", desc: "Evaluating domestic and global supplier maturity across yield, reliability, and qualification lead times." },
        { step: "STAGE 03", title: "Scenario & Policy-Mix Modeling", desc: "Simulating 2030/2035/2040 technology transitions under varying energy prices and trade regimes." },
        { step: "STAGE 04", title: "Strategic Roadmap & Consortium", desc: "Structuring sovereign R&D programs, anchor-buyer qualification tracks, and climate-tech investment plans." }
      ],
      deliverables: ["Semicon & MPE Supply-Chain Risk Map", "Advanced Packaging Foresight Brief", "AI-Era Grid & Energy Transition Study", "CBAM & Climate-Tech Policy Mix Report"]
    },
    ko: {
      title: "반도체·소부장 공급망 및 기후테크·에너지 전환",
      tagline: "전략 소부장 공급망 자립과 차세대 에너지 그리드 전환.",
      lead: "AI 반도체·첨단 패키징·핵심 소부장 공급망 안정화와 AI 시대 전력망·청정에너지·산업 탈탄소 전환을 10개 전담 공동 R&D 트랙으로 통합 연구합니다.",
      scopes: [
        { code: "06-A", title: "AI 반도체·첨단 패키징 기술예측", desc: "HBM·칩렛·유리기판·전력반도체(SiC/GaN) 및 설계·검증 생태계의 중장기 기술 격차와 로드맵을 분석합니다." },
        { code: "06-B", title: "소부장 공급망 병목·국산화 진단", desc: "핵심 소재·부품·장비의 글로벌 집중도 리스크, 국산화 TRL 성숙도 및 국제 공동 R&D 전략을 수립합니다." },
        { code: "06-C", title: "AI 데이터센터 전력·그리드 안정화", desc: "청정 기저전원, ESS·차세대 전력망 디지털 트윈, 산업 에너지 효율화 아키텍처를 설계합니다." },
        { code: "06-D", title: "기후테크 정책 믹스·CBAM 대응", desc: "EU 탄소국경조정제도(CBAM), 주요국 보조금 정책과 국내 탄소중립 R&D를 연계한 전환 전략을 도출합니다." }
      ],
      steps: [
        { step: "STAGE 01", title: "공급망·통상 리스크 스캔", desc: "핵심 소재 의존도, 수출통제 민감도 및 탄소 규제 대응 공백을 정밀 진단합니다." },
        { step: "STAGE 02", title: "공정·TRL 글로벌 벤치마킹", desc: "국내외 공급기업의 수율, 신뢰성 인증 기간, 양산 진입 장벽을 비교 평가합니다." },
        { step: "STAGE 03", title: "2030~2040 시나리오 모델링", desc: "에너지 단가·통상 환경 변화에 따른 기술 대안별 중장기 전환 시나리오를 시뮬레이션합니다." },
        { step: "STAGE 04", title: "전략 로드맵·컨소시엄 구축", desc: "수요기업 연계 실증 트랙, 국가 소부장·에너지 R&D 기획 및 투자 전략을 완성합니다." }
      ],
      deliverables: ["반도체·소부장 공급망 리스크 맵", "첨단 패키징 중장기 기술예측 보고서", "AI 시대 전력망·에너지 전환 연구서", "CBAM·기후테크 정책 믹스 전략서"]
    }
  },
  {
    slug: "living-twin",
    href: "./domain-living-twin.html",
    num: "07",
    strip: "15-YR TWIN DB",
    image: "../assets/media/team-ai-robotics.webp",
    sectors: ["all"],
    showDivisions: true,
    topic: "Commissioned Research & Joint R&D",
    kpis: [
      { val: "180 mo", en: "15-Year Longitudinal Platform (2026–2040)", ko: "15년(180개월) 종단 추적 아키텍처", src: "./index.html#evidence-dashboard", srcName: "Living Engine" },
      { val: "32+", en: "Sectoral Industry-GRI R&D Tracks", ko: "6대 분야 산학연·공공 공동 R&D 트랙", src: "./index.html#ecosystem", srcName: "Digital-Twin DB" },
      { val: "4 Councils", en: "Multi-Division Governance & Eval Panels", ko: "4대 연구본부·심의·투자 위원회 체계", src: "https://www.rand.org/topics/research-methods.html", srcName: "Governance Model" }
    ],
    en: {
      title: "15-Year Living Digital Twin & Institutional Governance",
      tagline: "Institutional Architecture. Continuous Longitudinal Evolution.",
      lead: "Unlike static corporate brochures, KISTS operates as a 15-year (2026–2040) living research platform uniting four governance councils, 32 collaborative R&D tracks, monthly automated global trend detection, and full audit logging.",
      scopes: [
        { code: "07-A", title: "4-Division Institutional Governance", desc: "Independent research fellows, national R&D evaluation panels, deep-tech valuation committees, and international foresight networks." },
        { code: "07-B", title: "32-Track Collaborative Digital Twin", desc: "Real-time visibility across 6 strategic sectors and 6 execution stages from initial scoping to commercialization and global scale." },
        { code: "07-C", title: "180-Month Automated Evidence Engine", desc: "Monthly automated ingestion of MSIT, IFR, McKinsey, OECD, and Fraunhofer ISI benchmarks with historical delta tracking." },
        { code: "07-D", title: "Zero-Stagnation Living Operations", desc: "Annual strategic concepts (2026–2040), seasonal editorial themes, and authenticated /admin governance with immutable audit logs." }
      ],
      steps: [
        { step: "STAGE 01", title: "Annual Concept Calibration", desc: "Aligning each year's flagship S&T theme across the 15-year longitudinal roadmap (2026–2040)." },
        { step: "STAGE 02", title: "Monthly Auto-Detection Sync", desc: "Automatically capturing global think-tank signals, R&D budget updates, and robotics/bio indices." },
        { step: "STAGE 03", title: "Partner Track Twin Updates", desc: "Updating anonymized/NDA-approved collaborative R&D stages across all 32 sectoral tracks." },
        { step: "STAGE 04", title: "Audit-Logged Governance", desc: "Recording every configuration, dataset, and security update with strict institutional separation." }
      ],
      deliverables: ["15-Year Longitudinal S&T Index", "Annual Flagship Foresight Compendium", "32-Track Sectoral Collaboration Snapshot", "Institutional Governance & Audit Charter"]
    },
    ko: {
      title: "15년 리빙 디지털 트윈 및 기관형 거버넌스 아키텍처",
      tagline: "기관형 거버넌스. 매년·매월 스스로 진화하는 연구 플랫폼.",
      lead: "과학기술전략연구원(KISTS)은 고정된 소개 사이트가 아닌, 4대 연구·심의·투자 위원회와 32개 산학연 협력 트랙, 15년(180개월) 월간 자동 통계·동향 감지 엔진이 통합된 살아있는 기관 플랫폼으로 운영됩니다.",
      scopes: [
        { code: "07-A", title: "4대 연구본부·심의 위원회 체계", desc: "분야별 연구위원, 국가 R&D 평가 심의위원회, 딥테크 가치평가·투자위원회, 글로벌 기술예측 네트워크로 구성됩니다." },
        { code: "07-B", title: "32개 협력 R&D 디지털 트윈", desc: "6대 전략 산업과 6단계 실행 파이프라인(발굴→기획→실증→평가→사업화→확산)을 실시간 매트릭스로 관리합니다." },
        { code: "07-C", title: "180개월 자동 실증 데이터 엔진", desc: "과기정통부·IFR·McKinsey·OECD·Fraunhofer ISI 등 글로벌 공식 지표를 매월 자동 감지·축적합니다." },
        { code: "07-D", title: "감사 로그 기반 리빙 거버넌스", desc: "2026~2040 연간 컨셉, 계절별 에디토리얼 톤, 보안 인증 및 변경 이력을 관리자 백엔드에서 투명하게 통제합니다." }
      ],
      steps: [
        { step: "STAGE 01", title: "연간 전략 컨셉 정합", desc: "2026~2040년 15개년 종단 로드맵에 따라 매해 핵심 과학기술 전략 주제를 갱신합니다." },
        { step: "STAGE 02", title: "월간 글로벌 지표 자동 감지", desc: "주요국 R&D 예산, 로봇 밀도, 바이오·AI 투자 지표를 매월 자동 수집·검증합니다." },
        { step: "STAGE 03", title: "32개 트랙 파이프라인 동기화", desc: "NDA 원칙에 따라 6대 분야 산학연·공공 공동 R&D 트랙의 진행 단계를 실시간 반영합니다." },
        { step: "STAGE 04", title: "감사 로그·보안 거버넌스", desc: "모든 데이터 갱신·알림·비밀번호 정책을 감사 로그와 함께 안전하게 기록·유지합니다." }
      ],
      deliverables: ["15년 종단 과학기술 전략 인덱스", "연간 플래그십 기술예측 백서", "32개 트랙 산학연 협력 현황 스냅샷", "기관 거버넌스 및 감사 헌장"]
    }
  }
];


const DOMAIN_HERO_I18N = {
  "physical-ai": {
    ja: { title: "フィジカルAI・産業用ロボティクスおよび自律モビリティ", tagline: "自律システム。現場実証と工学データで検証します。", lead: "KISTSはTRL/MRL実証検証、安全規格適合（ISO・KOLAS）、国家・企業R&Dロードマップ設計を通じて、研究室のロボティクス技術を産業現場へ実装します。" },
    zh: { title: "具身智能、工业机器人与自主出行", tagline: "自主系统，以工程实证与现场数据验证。", lead: "KISTS通过TRL/MRL现场验证、安全认证对齐（ISO/KOLAS）及国家研发路线图规划，推动机器人技术从实验室走向工业规模部署。" },
    es: { title: "IA Física, Robótica Industrial y Movilidad Autónoma", tagline: "Sistemas autónomos validados en entornos reales.", lead: "KISTS conecta los avances de laboratorio con el despliegue industrial mediante verificación TRL/MRL, alineación de seguridad y hojas de ruta nacionales de I+D." },
    fr: { title: "IA Physique, Robotique Industrielle & Mobilité Autonome", tagline: "Systèmes autonomes validés sur le terrain.", lead: "Le KISTS relie la recherche robotique au déploiement industriel via la validation TRL/MRL, la conformité sécurité et les feuilles de route R&D nationales." }
  },
  "ai-bio": {
    ja: { title: "AI × バイオ拠点および自律実験室(SDL)", tagline: "自律実験室(SDL)で創薬・生命科学研究を加速します。", lead: "バイオ基盤モデルデータ拠点、自動化湿式ラボ(SDL)、病院・研究機関の連携R&Dガバナンスを設計します。" },
    zh: { title: "AI × 生物枢纽与自主实验室(SDL)", tagline: "以闭环自动化实验加速新药与生命科学发现。", lead: "规划生物基础模型数据枢纽、自动化湿实验室(SDL)及医院-院所-药企协同研发治理体系。" },
    es: { title: "Hubs IA × Bio y Laboratorios Autónomos (SDL)", tagline: "Ciencia automatizada y descubrimiento acelerado.", lead: "Diseñamos nodos de datos bio-fundacionales, laboratorios autónomos (SDL) y gobernanza de I+D hospital-industria." },
    fr: { title: "Hubs IA × Bio & Laboratoires Autonomes (SDL)", tagline: "Science automatisée et découverte accélérée.", lead: "Conception de hubs de données bio, de laboratoires automatisés (SDL) et de gouvernance R&D hôpital-industrie." }
  },
  "smart-logistics": {
    ja: { title: "スマートロボティクス物流・フルフィルメントデジタルツイン", tagline: "処理量シミュレーションと産業ROIをデータで検証します。", lead: "AMR物流拠点の実証、ISO 3691-4安全基準整合、デジタルツインによるボトルネック解析と投資回収(Payback)モデルを構築します。" },
    zh: { title: "智慧机器人物流与履约数字孪生", tagline: "以吞吐量仿真与工业投资回报模型验证部署价值。", lead: "面向AMR履约中心试点、异构车队调度(FMS)、ISO 3691-4安全合规及CAPEX/OPEX回收期测算提供端到端工程验证。" },
    es: { title: "Logística Robótica Inteligente y Gemelo Digital", tagline: "Simulación de flujo operativo y ROI industrial verificado.", lead: "Validación integral para centros logísticos AMR, cumplimiento ISO 3691-4, simulación de cuellos de botella y modelado de payback." },
    fr: { title: "Logistique Robotisée & Jumeau Numérique d’Entrepôt", tagline: "Simulation de flux et ROI industriel vérifié.", lead: "Validation complète pour entrepôts AMR, conformité ISO 3691-4, simulation de goulots d’étranglement et modélisation du payback." }
  },
  "national-rd": {
    ja: { title: "国家R&D事業企画・政策研究および評価対応", tagline: "RFPアーキテクチャと客観的成果評価の標準を構築します。", lead: "韓国主要省庁(MSIT・MOTIE・MSS)向け大型R&D企画、ロジックモデルKPI設計、模擬審査および規制サンドボックスを支援します。" },
    zh: { title: "国家R&D项目策划、科技政策与评审答辩", tagline: "建立RFP架构设计与绩效评估答辩的标准体系。", lead: "覆盖韩国主要部委(MSIT/MOTIE/MSS)大型研发策划、逻辑模型KPI构建、模拟评审及监管沙盒政策设计。" },
    es: { title: "Política Nacional de I+D, Arquitectura RFP y Evaluación", tagline: "Arquitectura RFP y defensa basada en evidencia.", lead: "Planificación integral de programas ministeriales (MSIT, MOTIE, MSS), diseño de KPI en modelo lógico y paneles de evaluación simulada." },
    fr: { title: "Politique Nationale de R&D, Architecture RFP & Évaluation", tagline: "Architecture RFP et défense d’évaluations fondée sur les preuves.", lead: "Conception de programmes ministériels (MSIT, MOTIE, MSS), ingénierie de KPI logiques et jurys d’évaluation simulés." }
  },
  "valuation-ir": {
    ja: { title: "ディープテック技術価値評価・知財防御力・機関IR", tagline: "工学BOMデータから投資適格rNPVモデルまで。", lead: "特許防御力スコアリング、ユニットエコノミクス、政策金融(TIPS/TCB)対応および機関投資家向けIRデータルームを構築します。" },
    zh: { title: "深科技技术估值、知识产权壁垒与机构IR", tagline: "从工程BOM数据到机构投资级rNPV估值模型。", lead: "将深科技工程与专利资产转化为透明的IP壁垒评分、单位经济模型、政策金融(TIPS/TCB)与机构VC路演数据室。" },
    es: { title: "Valoración Deep-Tech, Defensibilidad PI e IR Institucional", tagline: "Del BOM de ingeniería al modelo rNPV de grado inversor.", lead: "Traducimos activos de ingeniería en puntajes de PI, economía unitaria, preparación TIPS/TCB y data rooms para capital institucional." },
    fr: { title: "Valorisation Deep-Tech, Défendabilité PI & IR Institutionnel", tagline: "Du BOM ingénierie à la valorisation rNPV institutionnelle.", lead: "Structuration de scores PI, économie unitaire, préparation TIPS/TCB et data rooms pour investisseurs institutionnels." }
  },
  "semicon-energy": {
    ja: { title: "半導体サプライチェーン・戦略部材および気候テック", tagline: "戦略部材の自立と次世代クリーン電力網への転換。", lead: "AI半導体・先端パッケージング・供給網安定化と、AI時代の電力網・脱炭素産業転換を10の専用R&Dトラックで統合研究します。" },
    zh: { title: "半导体供应链、关键材料与气候科技转型", tagline: "战略材料自主可控与清洁电网韧性升级。", lead: "围绕AI芯片、先进封装、关键材料供应链安全及脱碳电力网络，通过10条专项协同研发轨道开展中长期预测研究。" },
    es: { title: "Semiconductores, Cadena de Suministro y Climate Tech", tagline: "Soberanía en materiales estratégicos y redes limpias.", lead: "Integramos hojas de ruta de semiconductores de IA y empaquetado avanzado con descarbonización industrial en 10 líneas sectoriales." },
    fr: { title: "Semi-conducteurs, Chaînes Stratégiques & Climate Tech", tagline: "Souveraineté matériaux et résilience énergétique.", lead: "Feuilles de route semi-conducteurs IA et emballage avancé associées à la décarbonation industrielle sur 10 axes dédiés." }
  },
  "living-twin": {
    ja: { title: "15年リビングデジタルツインおよび機関型ガバナンス", tagline: "毎年・毎月自律的に進化する機関研究プラットフォーム。", lead: "4大研究・評価委員会、32の産学官連携トラック、180か月の月次自動統計検知エンジンを統合運用します。" },
    zh: { title: "15年活态数字孪生与机构治理架构", tagline: "按年按月持续演进的机构级研究平台。", lead: "统筹四大研究与评审委员会、32条产学研协同轨道与180个月自动统计监测引擎，确保持续演进与审计透明。" },
    es: { title: "Gemelo Digital Vivo a 15 Años y Gobernanza Institucional", tagline: "Arquitectura institucional en evolución longitudinal continua.", lead: "Cuatro consejos de gobernanza que coordinan 32 líneas colaborativas y un motor de evidencia automatizado de 180 meses (2026–2040)." },
    fr: { title: "Jumeau Numérique Vivant 15 Ans & Gouvernance Institutionnelle", tagline: "Une plateforme de recherche qui évolue sur 180 mois.", lead: "Quatre conseils coordonnant 32 axes de R&D collaborative et un moteur de veille statistique automatisée (2026–2040)." }
  }
};

const DOMAIN_SOURCE_CAPTIONS = {
  en: "Evidence & Attribution: Quantitative indicators above reference official public releases linked on each card (MSIT, IFR World Robotics, McKinsey, Fraunhofer ISI, RAND) and KISTS internal longitudinal datasets (2026–2040).",
  ko: "출처 및 근거 안내: 상단 정량 지표는 각 카드에 연결된 공식 발표 자료(MSIT·IFR World Robotics·McKinsey·Fraunhofer ISI·RAND) 및 KISTS 내부 종단 데이터베이스(2026–2040)를 근거로 표기했습니다.",
  ja: "出典・根拠注記：上記の定量指標は各カードにリンクされた公式発表（MSIT・IFR・McKinsey・Fraunhofer ISI・RAND）およびKISTS内部縦断DB（2026–2040）に基づいています。",
  zh: "来源与依据说明：以上量化指标均引自各卡片所链接的官方公开报告（MSIT、IFR、McKinsey、Fraunhofer ISI、RAND）及 KISTS 内部纵向数据库（2026–2040）。",
  es: "Nota de fuentes: Los indicadores cuantitativos citan publicaciones oficiales enlazadas en cada tarjeta (MSIT, IFR, McKinsey, Fraunhofer ISI, RAND) y bases longitudinales internas de KISTS (2026–2040).",
  fr: "Note sur les sources : Les indicateurs ci-dessus renvoient aux publications officielles liées sur chaque carte (MSIT, IFR, McKinsey, Fraunhofer ISI, RAND) et aux bases longitudinales du KISTS (2026–2040)."
};

const DOMAIN_ECO_CAPTION = {
  en: "Disclosure Note: Individual corporate and partner names remain anonymized under mutual NDA protocols until formal co-disclosure approval.",
  ko: "공개 기준 안내: 개별 참여 기업·기관 실명은 상호 비밀유지계약(NDA) 및 공식 공동 공개 승인 절차에 따라 익명 코드로 표시됩니다.",
  ja: "公開基準注記：個別パートナー企業名はNDAおよび相互合意に基づき匿名コードで表示しています。",
  zh: "披露说明：具体合作企业及机构名称遵循保密协议(NDA)及双方授权原则，现阶段以匿名代码展示。",
  es: "Nota de confidencialidad: Los nombres de socios corporativos se mantienen anonimizados bajo acuerdos NDA mutuos.",
  fr: "Note de confidentialité : Les noms des partenaires industriels restent anonymisés selon les accords NDA mutuels."
};

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function getLang() {
  if (window.kistsI18n && typeof window.kistsI18n.getLang === "function") {
    return window.kistsI18n.getLang();
  }
  return document.documentElement.lang || "en";
}

export async function initDomainPage() {
  const root = document.getElementById("domain-page-root");
  if (!root) return;
  const slug = document.body.dataset.domainSlug;
  const page = DOMAIN_PAGES.find((d) => d.slug === slug);
  if (!page) return;

  let eco = null;
  try {
    const res = await fetch("../assets/data/ecosystem.json", { cache: "no-store" });
    if (res.ok) eco = await res.json();
  } catch (_) {}

  const render = () => {
    const lang = getLang();
    const isKo = lang === "ko";
    const ui = UI_LABELS[lang] || UI_LABELS.en;
    const baseCopy = (isKo ? page.ko : page.en) || page.en;
    const heroOverride = DOMAIN_HERO_I18N[page.slug]?.[lang] || {};
    const copy = { ...baseCopy, ...heroOverride };
    const srcCaption = DOMAIN_SOURCE_CAPTIONS[lang] || DOMAIN_SOURCE_CAPTIONS.en;
    const ecoCaption = DOMAIN_ECO_CAPTION[lang] || DOMAIN_ECO_CAPTION.en;

    document.title = `${page.num} · ${copy.title} | KISTS`;

    const partners = eco?.partnerNetwork || [];
    const stages = eco?.processStages || [];
    const divisions = eco?.divisions || [];

    const matchedTracks = page.sectors.includes("all")
      ? partners.slice(0, 12)
      : partners.filter((p) => page.sectors.includes(p.sector));

    const inquiryHref = `./index.html?topic=${encodeURIComponent(page.topic)}#inquiry`;

    const divisionsHtml = page.showDivisions && divisions.length
      ? `
        <section class="section">
          <div class="container">
            <div class="section-eyebrow">GOVERNANCE ARCHITECTURE</div>
            <h2 class="section-title">${esc(ui.divHeading)}</h2>
            <div class="grid-4 eco-div-grid">
              ${divisions.map((d) => `
                <article class="card eco-div-card">
                  <span class="tag">${esc(d.code)}</span>
                  <h3>${esc(isKo ? d.nameKo : d.nameEn)}</h3>
                  <div class="eco-roles">${esc(isKo ? d.rolesKo : d.rolesEn)}</div>
                  <p>${esc(isKo ? d.focusKo : d.focusEn)}</p>
                </article>
              `).join("")}
            </div>
          </div>
        </section>
      `
      : "";

    root.innerHTML = `
      <section class="domain-hero">
        <img class="domain-hero-bg" src="${esc(page.image)}" alt="${esc(copy.title)}" decoding="async" />
        <div class="domain-hero-overlay" aria-hidden="true"></div>
        <div class="container domain-hero-inner">
          <a class="domain-back-link" href="./index.html">${esc(ui.backHome)}</a>
          <div class="hacc-eyebrow"><span class="pulse-dot" aria-hidden="true"></span>${esc(page.num)} / 07 · ${esc(page.strip)}</div>
          <h1 class="domain-hero-title">${esc(copy.title)}</h1>
          <p class="domain-hero-tagline">${esc(copy.tagline)}</p>
          <p class="domain-hero-lead">${esc(copy.lead)}</p>
          <div class="domain-kpi-grid">
            ${page.kpis.map((k) => {
              const isExternal = /^https?:\/\//.test(k.src);
              return `
                <a class="domain-kpi-card" href="${esc(k.src)}" ${isExternal ? 'target="_blank" rel="noopener"' : ""}>
                  <strong>${esc(k.val)}</strong>
                  <span>${esc(isKo ? k.ko : k.en)}</span>
                  <small>${esc(k.srcName)} ${isExternal ? "↗" : "→"}</small>
                </a>
              `;
            }).join("")}
          </div>
          <p class="source-caption-dark">${esc(srcCaption)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-eyebrow">${esc(ui.scopeEyebrow)}</div>
          <h2 class="section-title">${esc(ui.scopeTitle)}</h2>
          <div class="grid-2 domain-scope-grid">
            ${copy.scopes.map((s) => `
              <article class="card">
                <span class="tag">${esc(s.code)}</span>
                <h3>${esc(s.title)}</h3>
                <p>${esc(s.desc)}</p>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-eyebrow">${esc(ui.workflowEyebrow)}</div>
          <h2 class="section-title">${esc(ui.workflowTitle)}</h2>
          <div class="grid-4">
            ${copy.steps.map((st) => `
              <article class="card">
                <div class="step-num">${esc(st.step.replace("STAGE ", ""))}</div>
                <h3>${esc(st.title)}</h3>
                <p>${esc(st.desc)}</p>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      ${divisionsHtml}

      <section class="section ${page.showDivisions ? "section-alt" : ""}">
        <div class="container">
          <div class="eco-twin-shell">
            <div class="eco-twin-top">
              <div>
                <div class="ev-eyebrow">${esc(ui.ecoEyebrow)}</div>
                <h2 class="eco-twin-title">${esc(ui.ecoTitle)}</h2>
              </div>
              <span class="eco-count-pill">${matchedTracks.length} Tracks</span>
            </div>
            <div class="eco-partner-grid">
              ${matchedTracks.length
                ? matchedTracks.map((p) => {
                    const stageObj = stages.find((s) => s.id === p.stage);
                    const stageLbl = stageObj ? (isKo ? stageObj.labelKo : stageObj.labelEn) : p.stage;
                    return `
                      <article class="eco-partner-card">
                        <div class="eco-p-head">
                          <span class="eco-p-id">${esc(p.id)}</span>
                          <span class="eco-p-status">${esc(p.status)}</span>
                        </div>
                        <h4>${esc(isKo ? p.nameKo : p.nameEn)}</h4>
                        <p>${esc(isKo ? p.scopeKo : p.scopeEn)}</p>
                        <div class="eco-p-foot">
                          <span class="eco-p-stage">${esc(stageLbl)}</span>
                          <a href="${esc(inquiryHref)}" class="eco-p-link">${isKo ? "협력 문의 →" : "Inquire →"}</a>
                        </div>
                      </article>
                    `;
                  }).join("")
                : `<p style="color:#cbd5e1;font-size:0.9rem;">${esc(ui.ecoEmpty)}</p>`
              }
            </div>
            <p class="source-caption-dark">${esc(ecoCaption)}</p>
          </div>
        </div>
      </section>

      <section class="section ${page.showDivisions ? "" : "section-alt"}">
        <div class="container">
          <div class="domain-cta-box">
            <div>
              <div class="section-eyebrow" style="color:var(--ists-cyan);">${esc(ui.delivEyebrow)}</div>
              <h2 class="domain-cta-title">${esc(ui.delivTitle)}</h2>
              <div class="domain-deliv-list">
                ${copy.deliverables.map((d) => `<span class="domain-deliv-pill">${esc(d)}</span>`).join("")}
              </div>
            </div>
            <div class="domain-cta-actions">
              <a class="btn btn-primary" href="${esc(inquiryHref)}">${esc(ui.inquireBtn)}</a>
              <a class="btn btn-outline" href="../assets/docs/KISTS_Institute_Profile_2026_EN.pdf" target="_blank" rel="noopener">${esc(ui.brochureBtn)}</a>
            </div>
          </div>

          <div class="domain-switcher-wrap">
            <div class="domain-switcher-label">${esc(ui.allDomains)}</div>
            <nav class="domain-switcher" aria-label="All 7 Strategic Domains">
              ${DOMAIN_PAGES.map((d) => `
                <a class="domain-switch-pill ${d.slug === page.slug ? "active" : ""}" href="${esc(d.href)}">
                  <span>${esc(d.num)}</span> ${esc(d.strip)}
                </a>
              `).join("")}
            </nav>
          </div>
        </div>
      </section>
    `;
  };

  window.addEventListener("kists:langchange", render);
  render();
}
