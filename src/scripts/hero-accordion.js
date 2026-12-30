// KISTS Horizontal Expanding Accordion Hero (A.com kinetic architecture adapted for a global S&T strategy institute)
// Every panel 01–07 links to its own dedicated non-overlapping page, sector-filtered DB, and unique action.

const PANELS = [
  {
    id: "ai-robotics",
    num: "01",
    image: "../assets/media/track-ai-robotics.webp",
    ctaHref: "./domain-physical-ai.html",
    cta2Href: "#ecosystem",
    cta2Sector: "mobility",
    cta3Href: "#inquiry",
    cta3Topic: "Physical AI, Robotics & Autonomous Logistics",
    metric1Key: "robotDensity",
    metric2Val: "603K",
    srcUrl: "https://ifr.org/worldrobotics/report-2026",
    en: {
      strip: "PHYSICAL AI",
      title: "PHYSICAL AI & ROBOTICS",
      tagline: "Autonomous Systems. Verified in the Field.",
      desc: "Technology intelligence, safety certification alignment, and national R&D roadmaps for Physical AI, industrial robotics, and autonomous mobility ecosystems.",
      bullets: ["AMR & Cobot KPI Auditing", "Digital-Twin Testbed Validation", "National Robotics Roadmaps"],
      m1Label: "KR ROBOT DENSITY (#1)",
      m2Label: "GLOBAL INSTALLS (2026)",
      badge: "VERIFIED SIGNAL",
      cardTitle: "7.0× Global Robot Density",
      cardBody: "South Korea leads globally at 1,066 robots per 10,000 workers vs. 152 average (IFR).",
      cta1: "Physical AI Page →",
      cta2: "Mobility & Robot DB",
      cta3: "Robotics Advisory"
    },
    ko: {
      strip: "피지컬 AI",
      title: "PHYSICAL AI & ROBOTICS",
      tagline: "자율 시스템. 공학·현장 실증으로 검증합니다.",
      desc: "피지컬 AI·산업용 로보틱스·자율주행 분야의 기술 동향 분석, 안전·시험성적서 정합성 검증 및 국가·기업 R&D 로드맵을 설계합니다.",
      bullets: ["AMR·협동로봇 현장 KPI 검증", "디지털 트윈 테스트베드 실증", "국가 로보틱스 R&D 로드맵"],
      m1Label: "한국 로봇 밀도 (세계 1위)",
      m2Label: "글로벌 설치량 (2026)",
      badge: "실증 시그널",
      cardTitle: "글로벌 평균 7.0배 로봇 밀도",
      cardBody: "대한민국 제조업 로봇 밀도는 근로자 1만 명당 1,066대로 세계 1위입니다 (IFR 기준).",
      cta1: "피지컬 AI 상세 페이지 →",
      cta2: "모빌리티·로봇 DB",
      cta3: "로보틱스 자문 문의"
    },
    ja: {
      strip: "フィジカルAI",
      title: "PHYSICAL AI & ROBOTICS",
      tagline: "自律システム。現場実証と工学で検証。",
      desc: "フィジカルAI・産業用ロボット・自動運転の技術動向、安全認証整合性、国家R&Dロードマップを設計します。",
      bullets: ["AMR・協働ロボットKPI検証", "デジタルツイン実証試験", "国家ロボティクス戦略"],
      m1Label: "韓国ロボット密度 (世界1位)",
      m2Label: "世界導入台数 (2026)",
      badge: "実証シグナル",
      cardTitle: "世界平均の7.0倍のロボット密度",
      cardBody: "韓国の製造業ロボット密度は1万人あたり1,066台で世界首位 (IFR)。",
      cta1: "フィジカルAI専用ページ →",
      cta2: "モビリティDB",
      cta3: "ロボティクス相談"
    },
    zh: {
      strip: "具身智能",
      title: "PHYSICAL AI & ROBOTICS",
      tagline: "自主系统，以工程实证与现场数据验证。",
      desc: "面向具身智能、工业机器人与自动驾驶生态，提供技术情报、安全认证对齐及国家研发路线图规划。",
      bullets: ["AMR与协作机器人KPI核验", "数字孪生测试验证", "国家机器人研发路线图"],
      m1Label: "韩国机器人密度 (全球第1)",
      m2Label: "全球安装量 (2026)",
      badge: "实证信号",
      cardTitle: "全球均值7.0倍机器人密度",
      cardBody: "韩国制造业每万名工人拥有1,066台机器人，位居全球第一 (IFR)。",
      cta1: "具身智能专题页 →",
      cta2: "出行与机器人库",
      cta3: "机器人咨询"
    },
    es: {
      strip: "IA FÍSICA",
      title: "PHYSICAL AI & ROBOTICS",
      tagline: "Sistemas autónomos validados en campo.",
      desc: "Inteligencia tecnológica, validación de seguridad y hojas de ruta de I+D para IA física, robótica industrial y movilidad autónoma.",
      bullets: ["Auditoría KPI AMR y Cobots", "Validación Gemelo Digital", "Hojas de ruta nacionales"],
      m1Label: "DENSIDAD ROBÓTICA KR (#1)",
      m2Label: "INSTALACIONES GLOBALES",
      badge: "SEÑAL VERIFICADA",
      cardTitle: "7.0× Densidad Robótica Global",
      cardBody: "Corea lidera con 1,066 robots por cada 10,000 trabajadores frente a 152 (IFR).",
      cta1: "Página IA Física →",
      cta2: "DB Movilidad",
      cta3: "Asesoría Robótica"
    },
    fr: {
      strip: "IA PHYSIQUE",
      title: "PHYSICAL AI & ROBOTICS",
      tagline: "Systèmes autonomes validés sur le terrain.",
      desc: "Intelligence technologique, alignement des certifications de sécurité et feuilles de route R&D pour l’IA physique et la robotique.",
      bullets: ["Audit KPI AMR & Cobots", "Validation Jumeau Numérique", "Feuilles de route R&D"],
      m1Label: "DENSITÉ ROBOTIQUE KR (#1)",
      m2Label: "INSTALLATIONS MONDIALES",
      badge: "SIGNAL VÉRIFIÉ",
      cardTitle: "Densité robotique 7,0× moyenne",
      cardBody: "La Corée mène avec 1 066 robots pour 10 000 employés contre 152 (IFR).",
      cta1: "Page IA Physique →",
      cta2: "DB Mobilité",
      cta3: "Conseil Robotique"
    }
  },
  {
    id: "ai-bio",
    num: "02",
    image: "../assets/media/team-bio-sdl.webp",
    ctaHref: "./domain-ai-bio.html",
    cta2Href: "#ecosystem",
    cta2Sector: "bio",
    cta3Href: "#inquiry",
    cta3Topic: "AI x Bio, Self-Driving Labs & Healthcare",
    metric1Val: "$101B",
    metric2Val: "5 Tracks",
    srcUrl: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech",
    en: {
      strip: "AI × BIO & SDL",
      title: "AI × BIO & SELF-DRIVING LABS",
      tagline: "Automated Science. Accelerated Discovery.",
      desc: "Masterplans for bio-foundation model data hubs, automated wet-labs (SDL), and hospital-institute collaborative R&D governance.",
      bullets: ["Bio Data Hub Architecture", "Self-Driving Lab (SDL) Design", "Pre-Clinical Feasibility"],
      m1Label: "BIOENGINEERING CAPITAL",
      m2Label: "ACTIVE R&D TRACKS",
      badge: "GLOBAL TREND",
      cardTitle: "AI for Science Inflection",
      cardBody: "McKinsey tracks $101B in bioengineering investment momentum driving automated labs.",
      cta1: "AI × Bio & SDL Page →",
      cta2: "Bio & SDL Tracks",
      cta3: "Bio Hub Advisory"
    },
    ko: {
      strip: "AI×바이오·SDL",
      title: "AI × BIO & SELF-DRIVING LABS",
      tagline: "자율실험실(SDL). 신약·바이오 연구를 가속합니다.",
      desc: "AI 신약개발 생태계, 바이오 파운데이션 모델 데이터 거점, 병원·출연연 연계 자율실험실(SDL) 거버넌스를 기획합니다.",
      bullets: ["바이오 데이터 허브 아키텍처", "자율실험실(SDL) 인프라 기획", "전임상 기술·사업성 타당성"],
      m1Label: "바이오엔지니어링 투자",
      m2Label: "공동 R&D 트랙",
      badge: "글로벌 동향",
      cardTitle: "AI for Science 구조적 전환",
      cardBody: "McKinsey 기준 글로벌 바이오엔지니어링 투자 규모는 1,010억 달러에 달합니다.",
      cta1: "AI×바이오 상세 페이지 →",
      cta2: "바이오·SDL 트랙 DB",
      cta3: "바이오 자문 문의"
    },
    ja: {
      strip: "AI×バイオ",
      title: "AI × BIO & SELF-DRIVING LABS",
      tagline: "自律実験室(SDL)で創薬・バイオ研究を加速。",
      desc: "バイオ基盤モデルデータ拠点、自動化ラボ(SDL)、病院・研究機関の共同R&Dガバナンスを設計します。",
      bullets: ["バイオデータ拠点設計", "自律実験室(SDL)構想", "前臨床の妥当性評価"],
      m1Label: "バイオ工学投資規模",
      m2Label: "共同R&Dトラック",
      badge: "世界動向",
      cardTitle: "AI for Scienceの転換点",
      cardBody: "McKinsey報告ではバイオ工学投資は1,010億ドル規模に達しています。",
      cta1: "AI×バイオ専用ページ →",
      cta2: "バイオ・SDL DB",
      cta3: "バイオ相談"
    },
    zh: {
      strip: "AI×生物",
      title: "AI × BIO & SELF-DRIVING LABS",
      tagline: "自主实验室(SDL)加速生命科学发现。",
      desc: "规划生物基础模型数据枢纽、自动化湿实验室(SDL)及医院-院所协同研发治理体系。",
      bullets: ["生物数据枢纽架构", "自主实验室(SDL)设计", "临床前技术可行性评估"],
      m1Label: "生物工程投资规模",
      m2Label: "活跃研发轨道",
      badge: "全球趋势",
      cardTitle: "AI驱动科学拐点",
      cardBody: "麦肯锡数据显示生物工程投资动能达1,010亿美元。",
      cta1: "AI×生物专题页 →",
      cta2: "生物与SDL库",
      cta3: "生物领域咨询"
    },
    es: {
      strip: "IA × BIO",
      title: "AI × BIO & SELF-DRIVING LABS",
      tagline: "Ciencia automatizada. Descubrimiento acelerado.",
      desc: "Planes maestros para nodos de datos bio, laboratorios autónomos (SDL) y gobernanza de I+D clínica.",
      bullets: ["Arquitectura de Datos Bio", "Diseño de Laboratorios SDL", "Viabilidad Preclínica"],
      m1Label: "INVERSIÓN BIOINGENIERÍA",
      m2Label: "LÍNEAS ACTIVAS",
      badge: "TENDENCIA GLOBAL",
      cardTitle: "Inflexión en AI for Science",
      cardBody: "McKinsey registra $101B en capital de bioingeniería impulsando laboratorios autónomos.",
      cta1: "Página IA × Bio →",
      cta2: "DB Bio y SDL",
      cta3: "Asesoría Bio"
    },
    fr: {
      strip: "IA × BIO",
      title: "AI × BIO & SELF-DRIVING LABS",
      tagline: "Science automatisée. Découverte accélérée.",
      desc: "Schémas directeurs pour hubs de données bio, laboratoires autonomes (SDL) et gouvernance R&D.",
      bullets: ["Architecture Bio Data Hub", "Conception de labs SDL", "Faisabilité préclinique"],
      m1Label: "CAPITAL BIO-INGÉNIERIE",
      m2Label: "AXES R&D ACTIFS",
      badge: "TENDANCE MONDIALE",
      cardTitle: "Tournant AI for Science",
      cardBody: "McKinsey recense 101 Md$ d’investissements en bio-ingénierie.",
      cta1: "Page IA × Bio →",
      cta2: "DB Bio & SDL",
      cta3: "Conseil Bio"
    }
  },
  {
    id: "logistics-twin",
    num: "03",
    image: "../assets/media/track-logistics-twin.webp",
    ctaHref: "./domain-smart-logistics.html",
    cta2Href: "#ecosystem",
    cta2Sector: "logistics",
    cta3Href: "#advisory",
    metric1Val: "117.5K",
    metric2Val: "+21%",
    srcUrl: "https://ifr.org/worldrobotics/report-2026",
    en: {
      strip: "SMART LOGISTICS",
      title: "ROBOTICS LOGISTICS & TWIN",
      tagline: "Throughput Simulation. Industrial ROI.",
      desc: "AMR fulfillment center pilots, safety standards alignment, digital-twin bottleneck simulation, and payback modeling.",
      bullets: ["Fulfillment Throughput Modeling", "Safety & ISO Compliance", "Unit Economics & Payback"],
      m1Label: "LOGISTICS ROBOTS (2026)",
      m2Label: "YOY DEMAND GROWTH",
      badge: "SECTOR GROWTH",
      cardTitle: "Logistics Automation Surge",
      cardBody: "Professional logistics robotics reached 117.5K units globally, growing +21% YoY (IFR).",
      cta1: "Smart Logistics Page →",
      cta2: "Logistics Track DB",
      cta3: "4-Stage Validation"
    },
    ko: {
      strip: "스마트 물류",
      title: "ROBOTICS LOGISTICS & TWIN",
      tagline: "물동량 시뮬레이션과 산업 ROI를 검증합니다.",
      desc: "자율이동로봇(AMR) 물류센터 실증, 안전 표준 정합성 검토, 디지털 트윈 병목 시뮬레이션 및 투자 회수기간 분석을 수행합니다.",
      bullets: ["풀필먼트 처리량 시뮬레이션", "안전·ISO 표준 정합성", "유닛 이코노믹스·ROI 산출"],
      m1Label: "물류 로봇 설치 (2026)",
      m2Label: "전년 대비 성장률",
      badge: "성장 지표",
      cardTitle: "물류 자동화 로봇 급성장",
      cardBody: "IFR 기준 글로벌 전문 물류 로봇 설치량은 11.75만 대로 전년 대비 +21% 증가했습니다.",
      cta1: "스마트 물류 상세 페이지 →",
      cta2: "물류·AMR 트랙 DB",
      cta3: "4단계 실증 프로세스"
    },
    ja: {
      strip: "スマート物流",
      title: "ROBOTICS LOGISTICS & TWIN",
      tagline: "処理量シミュレーションと投資対効果検証。",
      desc: "AMR物流拠点の実証、安全基準適合、デジタルツインによるボトルネック解析を行います。",
      bullets: ["処理能力シミュレーション", "安全・ISO基準適合", "投資回収モデル設計"],
      m1Label: "物流ロボット導入 (2026)",
      m2Label: "前年比成長率",
      badge: "成長指標",
      cardTitle: "物流自動化需要の急拡大",
      cardBody: "専門物流ロボットは11.75万台に達し前年比+21%成長 (IFR)。",
      cta1: "スマート物流専用ページ →",
      cta2: "物流トラックDB",
      cta3: "4段階実証プロセス"
    },
    zh: {
      strip: "智慧物流",
      title: "ROBOTICS LOGISTICS & TWIN",
      tagline: "吞吐量仿真与工业投资回报验证。",
      desc: "开展AMR履约中心试点、安全标准对齐、数字孪生瓶颈仿真与投资回收期测算。",
      bullets: ["履约吞吐量建模", "安全与ISO标准合规", "单位经济与ROI测算"],
      m1Label: "物流机器人 (2026)",
      m2Label: "同比增长率",
      badge: "行业增长",
      cardTitle: "物流自动化高速增长",
      cardBody: "IFR报告显示专业物流机器人达11.75万台，同比增长21%。",
      cta1: "智慧物流专题页 →",
      cta2: "物流轨道库",
      cta3: "4阶段实证流程"
    },
    es: {
      strip: "LOGÍSTICA TWIN",
      title: "ROBOTICS LOGISTICS & TWIN",
      tagline: "Simulación operativa y retorno industrial.",
      desc: "Pilotos de centros AMR, normas de seguridad, simulación de cuellos de botella y modelado de payback.",
      bullets: ["Modelado de Rendimiento", "Cumplimiento ISO/Seguridad", "Retorno de Inversión"],
      m1Label: "ROBOTS LOGÍSTICOS",
      m2Label: "CRECIMIENTO ANUAL",
      badge: "CRECIMIENTO",
      cardTitle: "Auge de Logística Robótica",
      cardBody: "Los robots logísticos alcanzaron 117.5K unidades (+21% YoY, IFR).",
      cta1: "Página Logística →",
      cta2: "DB Logística",
      cta3: "Proceso 4 Etapas"
    },
    fr: {
      strip: "LOGISTIQUE TWIN",
      title: "ROBOTICS LOGISTICS & TWIN",
      tagline: "Simulation de flux et ROI industriel.",
      desc: "Pilotes d’entrepôts AMR, conformité sécurité, simulation par jumeau numérique et modélisation du payback.",
      bullets: ["Modélisation des flux", "Normes ISO & Sécurité", "Économie unitaire & ROI"],
      m1Label: "ROBOTS LOGISTIQUES",
      m2Label: "CROISSANCE ANNUELLE",
      badge: "CROISSANCE",
      cardTitle: "Essor de la logistique AMR",
      cardBody: "117,5K robots logistiques installés dans le monde (+21 % YoY, IFR).",
      cta1: "Page Logistique →",
      cta2: "DB Logistique",
      cta3: "Processus 4 Étapes"
    }
  },
  {
    id: "national-rd",
    num: "04",
    image: "../assets/media/team-policy-roundtable.webp",
    ctaHref: "./domain-national-rd.html",
    cta2Href: "#grants",
    cta3Href: "#methods",
    metric1Key: "rdBudget",
    metric2Val: "+19.3%",
    srcUrl: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1159",
    en: {
      strip: "NATIONAL R&D",
      title: "NATIONAL R&D POLICY & EVAL",
      tagline: "RFP Architecture. Evaluation Defense.",
      desc: "End-to-end planning, logic-model KPI architecture, and mid-term/final evaluation frameworks across Korean ministries.",
      bullets: ["MSIT / MOTIE / MSS Programs", "Mock Evaluation Panels", "Regulatory Sandbox Design"],
      m1Label: "2026 KOREA R&D BUDGET",
      m2Label: "YOY BUDGET EXPANSION",
      badge: "POLICY BENCHMARK",
      cardTitle: "Historic 2026 R&D Rebound",
      cardBody: "Korea's 2026 national R&D budget reaches 35.3T KRW (+19.3% YoY), led by AI (+106.1%).",
      cta1: "National R&D Page →",
      cta2: "Live Grant Feed",
      cta3: "6 Methodologies"
    },
    ko: {
      strip: "국가 R&D 정책",
      title: "NATIONAL R&D POLICY & EVAL",
      tagline: "RFP 아키텍처와 성과평가 대응의 표준을 세웁니다.",
      desc: "과기정통부·산업부·중기부 대형 R&D 기획, 논리모형 KPI 설계, 중간·최종 평가 모의심사 및 규제 샌드박스를 수행합니다.",
      bullets: ["과기정통부·산업부·중기부 기획", "모의심사 및 지표 정합성 검증", "규제 샌드박스 정책 설계"],
      m1Label: "2026 국가 R&D 예산",
      m2Label: "전년 대비 증감률",
      badge: "정책 벤치마크",
      cardTitle: "2026 국가 R&D 예산 반등",
      cardBody: "과기정통부 기준 2026년 국가 R&D 예산은 35.3조 원(+19.3%), AI 분야 +106.1% 확대.",
      cta1: "국가 R&D 상세 페이지 →",
      cta2: "과제 공고 피드",
      cta3: "6대 연구방법론"
    },
    ja: {
      strip: "国家R&D政策",
      title: "NATIONAL R&D POLICY & EVAL",
      tagline: "RFP設計と事業評価対応の標準フレーム。",
      desc: "省庁向け大型R&D企画、KPI設計、中間・事後評価支援および規制サンドボックスを構築します。",
      bullets: ["省庁別R&D企画・設計", "模擬審査・KPI検証", "規制サンドボックス設計"],
      m1Label: "2026 韓国R&D予算",
      m2Label: "前年比伸び率",
      badge: "政策基準",
      cardTitle: "2026年R&D予算の大幅拡大",
      cardBody: "韓国国家R&D予算は35.3兆ウォン(+19.3%)、AI分野は+106.1%。",
      cta1: "国家R&D専用ページ →",
      cta2: "公募フィード",
      cta3: "6大研究手法"
    },
    zh: {
      strip: "国家研发政策",
      title: "NATIONAL R&D POLICY & EVAL",
      tagline: "RFP架构设计与评审答辩标准体系。",
      desc: "覆盖韩国主要部委大型研发策划、逻辑模型KPI构建、中期/结题模拟评审及监管沙盒设计。",
      bullets: ["跨部委研发规划", "模拟评审与指标核验", "监管沙盒机制设计"],
      m1Label: "2026 韩国研发预算",
      m2Label: "同比增长率",
      badge: "政策基准",
      cardTitle: "2026国家研发预算扩张",
      cardBody: "韩国2026年国家R&D预算达35.3万亿韩元(+19.3%)，AI领域增长106.1%。",
      cta1: "国家R&D专题页 →",
      cta2: "课题公报动态",
      cta3: "6大研究方法论"
    },
    es: {
      strip: "POLÍTICA I+D",
      title: "NATIONAL R&D POLICY & EVAL",
      tagline: "Arquitectura RFP y defensa de evaluaciones.",
      desc: "Planificación de I+D nacional, KPI en modelo lógico y marcos de evaluación intermedia y final.",
      bullets: ["Programas Ministeriales", "Paneles de Evaluación Simulada", "Sandboxes Regulatorios"],
      m1Label: "PRESUPUESTO I+D 2026",
      m2Label: "EXPANSIÓN ANUAL",
      badge: "REFERENCIA POLÍTICA",
      cardTitle: "Expansión I+D Corea 2026",
      cardBody: "El presupuesto nacional alcanza 35.3T KRW (+19.3% YoY), liderado por IA (+106.1%).",
      cta1: "Página I+D Nacional →",
      cta2: "Convocatorias",
      cta3: "6 Metodologías"
    },
    fr: {
      strip: "POLITIQUE R&D",
      title: "NATIONAL R&D POLICY & EVAL",
      tagline: "Architecture RFP et défense d’évaluations.",
      desc: "Planification de programmes nationaux de R&D, KPI logiques et revues intermédiaires/finales.",
      bullets: ["Programmes ministériels", "Jurys d’évaluation simulés", "Bacs à sable réglementaires"],
      m1Label: "BUDGET R&D 2026",
      m2Label: "CROISSANCE ANNUELLE",
      badge: "REPÈRE POLITIQUE",
      cardTitle: "Rebond R&D Corée 2026",
      cardBody: "Le budget national atteint 35,3T KRW (+19,3 % YoY), porté par l’IA (+106,1 %).",
      cta1: "Page R&D Nationale →",
      cta2: "Appels à projets",
      cta3: "6 Méthodologies"
    }
  },
  {
    id: "valuation",
    num: "05",
    image: "../assets/media/team-valuation-advisory.webp",
    ctaHref: "./domain-valuation-ir.html",
    cta2Href: "#insights",
    cta3Href: "../assets/docs/KISTS_Institute_Profile_2026_EN.pdf",
    cta3External: true,
    metric1Val: "$21B",
    metric2Val: "$1T+",
    srcUrl: "https://www.marketscale.com/industries/industrial-iot/physical-ai-value-may-move-from-robot-hardware-to-deployment-mckinsey-finds",
    en: {
      strip: "VALUATION & IR",
      title: "DEEP-TECH VALUATION & IR",
      tagline: "Engineering BOM to Investment-Grade rNPV.",
      desc: "IP defensibility scoring, unit-economics modeling, policy finance readiness (TIPS/TCB), and institutional investor IR.",
      bullets: ["rNPV / DCF Modeling", "Patent Defensibility Scoring", "Institutional VC & TCB IR"],
      m1Label: "PHYSICAL AI (8M 2026)",
      m2Label: "2035 VALUE OUTLOOK",
      badge: "CAPITAL SIGNAL",
      cardTitle: "From Hardware to Deployment",
      cardBody: "McKinsey notes Physical AI value shifting toward real-world deployment ecosystems ($1T+ by 2035).",
      cta1: "Valuation & IR Page →",
      cta2: "Valuation Insights",
      cta3: "Institute Profile PDF"
    },
    ko: {
      strip: "가치평가·IR",
      title: "DEEP-TECH VALUATION & IR",
      tagline: "공학 BOM 데이터에서 투자급 기술가치평가까지.",
      desc: "특허 방어력 점수화, 유닛 이코노믹스, 정책금융(TIPS·TCB) 대응 및 기관투자자 IR 데이터룸을 구축합니다.",
      bullets: ["rNPV·DCF 가치평가 모델", "특허·IP 방어력 평가", "기관 VC·정책금융 IR"],
      m1Label: "피지컬 AI 투자 (8M 2026)",
      m2Label: "2035년 시장 전망",
      badge: "자본 시그널",
      cardTitle: "하드웨어에서 현장 배치 가치로",
      cardBody: "McKinsey는 피지컬 AI 가치가 2035년 1조 달러 이상 규모로 확대될 것으로 전망합니다.",
      cta1: "가치평가·IR 상세 페이지 →",
      cta2: "밸류에이션 인사이트",
      cta3: "기관소개서 PDF"
    },
    ja: {
      strip: "技術価値評価",
      title: "DEEP-TECH VALUATION & IR",
      tagline: "工学BOMから投資適格rNPVモデルへ。",
      desc: "知財防御力評価、採算性モデル、政策金融および機関投資家向けIR資料を整備します。",
      bullets: ["rNPV・DCF評価モデル", "特許・IP競争力分析", "VC・政策金融IR"],
      m1Label: "フィジカルAI (8M 2026)",
      m2Label: "2035年市場見通し",
      badge: "資本シグナル",
      cardTitle: "現場実装価値へのシフト",
      cardBody: "McKinsey予測でフィジカルAI市場は2035年に1兆ドル超規模へ。",
      cta1: "価値評価・IR専用ページ →",
      cta2: "評価インサイト",
      cta3: "機関紹介PDF"
    },
    zh: {
      strip: "技术估值",
      title: "DEEP-TECH VALUATION & IR",
      tagline: "从工程BOM数据到机构级rNPV估值。",
      desc: "构建专利壁垒评分、单位经济模型、政策金融(TIPS/TCB)与机构VC路演数据室。",
      bullets: ["rNPV/DCF估值模型", "专利壁垒量化评分", "机构VC与政策金融IR"],
      m1Label: "具身智能投资 (8M 2026)",
      m2Label: "2035市场展望",
      badge: "资本信号",
      cardTitle: "从硬件转向现场部署价值",
      cardBody: "麦肯锡预测2035年具身智能价值将突破1万亿美元。",
      cta1: "技术估值专题页 →",
      cta2: "估值洞察简报",
      cta3: "机构简介 PDF"
    },
    es: {
      strip: "VALORACIÓN IR",
      title: "DEEP-TECH VALUATION & IR",
      tagline: "De ingeniería BOM a valoración rNPV.",
      desc: "Evaluación de defensibilidad de PI, unit economics y preparación de data rooms para capital institucional.",
      bullets: ["Modelado rNPV / DCF", "Puntaje de Defensibilidad PI", "IR Institucional"],
      m1Label: "IA FÍSICA (8M 2026)",
      m2Label: "PROYECCIÓN 2035",
      badge: "SEÑAL DE CAPITAL",
      cardTitle: "Valor en Despliegue Real",
      cardBody: "McKinsey estima el valor de la IA física en más de $1T hacia 2035.",
      cta1: "Página Valoración →",
      cta2: "Notas de Valoración",
      cta3: "PDF Institucional"
    },
    fr: {
      strip: "VALORISATION",
      title: "DEEP-TECH VALUATION & IR",
      tagline: "Du BOM ingénierie à la valorisation rNPV.",
      desc: "Notation de défendabilité PI, économie unitaire et data rooms pour investisseurs institutionnels.",
      bullets: ["Modélisation rNPV / DCF", "Score de défendabilité PI", "IR Institutionnel"],
      m1Label: "IA PHYSIQUE (8M 2026)",
      m2Label: "PERSPECTIVE 2035",
      badge: "SIGNAL CAPITAL",
      cardTitle: "Vers la valeur de déploiement",
      cardBody: "McKinsey estime l’écosystème IA physique à plus de 1 000 Md$ d’ici 2035.",
      cta1: "Page Valorisation →",
      cta2: "Analyses IR",
      cta3: "PDF Institutionnel"
    }
  },
  {
    id: "semicon-energy",
    num: "06",
    image: "../assets/media/hero-atrium.webp",
    ctaHref: "./domain-semicon-energy.html",
    cta2Href: "#ecosystem",
    cta2Sector: "semicon",
    cta3Href: "#inquiry",
    cta3Topic: "S&T Policy, Foresight & Regulatory Research",
    metric1Val: "10 Tracks",
    metric2Val: "2026–2040",
    srcUrl: "https://www.isi.fraunhofer.de/en/competence-center/foresight.html",
    en: {
      strip: "SEMICON & ENERGY",
      title: "SEMICONDUCTOR & CLIMATE TECH",
      tagline: "Strategic Materials. Grid Resilience.",
      desc: "Dedicated advisory tracks spanning AI semiconductors, sovereign supply chains, clean energy grids, and industrial decarbonization.",
      bullets: ["Semiconductor Materials & Packaging", "Climate-Tech Policy Mix", "Long-Term Supply Chain Foresight"],
      m1Label: "SECTOR R&D TRACKS",
      m2Label: "FORESIGHT HORIZON",
      badge: "ECOSYSTEM MATRIX",
      cardTitle: "Dual Industrial Backbone",
      cardBody: "5 semiconductor & materials tracks + 5 energy & climate tracks inside KISTS Digital Twin.",
      cta1: "Semicon & Energy Page →",
      cta2: "Semicon & MPE DB",
      cta3: "Policy & Foresight Inquiry"
    },
    ko: {
      strip: "반도체·에너지",
      title: "SEMICONDUCTOR & CLIMATE TECH",
      tagline: "전략 소부장 공급망과 차세대 에너지 전환 전략.",
      desc: "AI 반도체·첨단 패키징·소부장 공급망 안정화와 청정에너지·기후테크 산업 전환을 위한 중장기 R&D 트랙을 운영합니다.",
      bullets: ["반도체·소부장·패키징 전략", "기후테크·에너지 정책 믹스", "중장기 공급망 기술예측"],
      m1Label: "전담 공동 R&D 트랙",
      m2Label: "호라이즌 예측 기간",
      badge: "디지털트윈 매트릭스",
      cardTitle: "양대 국가 전략 인프라",
      cardBody: "반도체·소부장 5개 트랙과 에너지·기후테크 5개 트랙이 상시 연동됩니다.",
      cta1: "반도체·에너지 상세 페이지 →",
      cta2: "반도체·소부장 DB",
      cta3: "정책·공급망 자문 문의"
    },
    ja: {
      strip: "半導体・環境",
      title: "SEMICONDUCTOR & CLIMATE TECH",
      tagline: "戦略部材供給網とクリーンエネルギー転換。",
      desc: "AI半導体・先端パッケージングと次世代エネルギー・脱炭素の共同R&Dトラックを運用しています。",
      bullets: ["半導体・部材戦略", "気候テック政策設計", "供給網フォーサイト"],
      m1Label: "共同R&Dトラック",
      m2Label: "予測ホライズン",
      badge: "エコシステム",
      cardTitle: "二大戦略インフラ",
      cardBody: "半導体5トラック・エネルギー5トラックを常時追跡。",
      cta1: "半導体・環境専用ページ →",
      cta2: "半導体・素材DB",
      cta3: "政策・供給網相談"
    },
    zh: {
      strip: "半导体·能源",
      title: "SEMICONDUCTOR & CLIMATE TECH",
      tagline: "战略材料供应链与清洁能源转型。",
      desc: "围绕AI芯片、先进封装、关键材料与脱碳能源网络开展中长期研发与政策研究。",
      bullets: ["半导体与材料战略", "气候科技政策组合", "长期供应链预见"],
      m1Label: "专项研发轨道",
      m2Label: "预测周期",
      badge: "生态矩阵",
      cardTitle: "两大战略产业底座",
      cardBody: "数字孪生矩阵内含5个半导体轨道与5个能源气候轨道。",
      cta1: "半导体与能源专题页 →",
      cta2: "半导体轨道库",
      cta3: "政策与供应链咨询"
    },
    es: {
      strip: "SEMICON / ENERGÍA",
      title: "SEMICONDUCTOR & CLIMATE TECH",
      tagline: "Materiales estratégicos y resiliencia energética.",
      desc: "Líneas dedicadas a semiconductores de IA, empaquetado avanzado y transición industrial descarbonizada.",
      bullets: ["Semiconductores y Materiales", "Política Climate-Tech", "Prospectiva de Suministro"],
      m1Label: "LÍNEAS SECTORIALES",
      m2Label: "HORIZONTE",
      badge: "MATRIZ ECOSISTEMA",
      cardTitle: "Doble Columna Industrial",
      cardBody: "5 líneas de semiconductores + 5 de energía y clima integradas en el gemelo digital.",
      cta1: "Página Semicon/Energía →",
      cta2: "DB Semiconductores",
      cta3: "Consulta Política"
    },
    fr: {
      strip: "SEMICON / ÉNERGIE",
      title: "SEMICONDUCTOR & CLIMATE TECH",
      tagline: "Matériaux stratégiques et résilience énergétique.",
      desc: "Axes dédiés aux semi-conducteurs IA, à l’emballage avancé et à la transition énergétique industrielle.",
      bullets: ["Semi-conducteurs & Matériaux", "Politiques Climate-Tech", "Prospective chaînes d’approv."],
      m1Label: "AXES SECTORIELS",
      m2Label: "HORIZON",
      badge: "MATRICE ÉCOSYSTÈME",
      cardTitle: "Double socle industriel",
      cardBody: "5 axes semi-conducteurs + 5 axes énergie/climat intégrés au jumeau numérique.",
      cta1: "Page Semicon/Énergie →",
      cta2: "DB Semi-conducteurs",
      cta3: "Conseil Politique"
    }
  },
  {
    id: "digital-twin",
    num: "07",
    image: "../assets/media/team-ai-robotics.webp",
    ctaHref: "./domain-living-twin.html",
    cta2Href: "#evidence-dashboard",
    cta3Href: "#ecosystem",
    cta3Sector: "all",
    metric1Key: "partners",
    metric2Val: "180 mo",
    srcUrl: "https://www.rand.org/topics/research-methods.html",
    en: {
      strip: "15-YR TWIN DB",
      title: "15-YEAR LIVING DIGITAL TWIN",
      tagline: "Institutional Governance. Zero Stagnation.",
      desc: "Four research & evaluation councils orchestrating 32+ enterprise/GRI tracks with monthly automated global trend & statistics tracking.",
      bullets: ["4 Divisions & Eval Councils", "Monthly Auto-Detection DB", "Full Audit Log Governance"],
      m1Label: "JOINT R&D TRACKS",
      m2Label: "TRACKING HORIZON",
      badge: "LIVING ENGINE",
      cardTitle: "180-Month Living Architecture",
      cardBody: "Annual concepts, seasonal moods, and longitudinal statistics updated via /admin.",
      cta1: "15-Yr Living Page →",
      cta2: "Empirical Stats DB",
      cta3: "Full 32-Track Matrix"
    },
    ko: {
      strip: "15년 디지털트윈",
      title: "15-YEAR LIVING DIGITAL TWIN",
      tagline: "기관형 거버넌스. 매년·매월 스스로 호흡하는 연구원.",
      desc: "4대 연구·심사·투자 위원회와 32개 공동 R&D 트랙, 15년(180개월) 종단 통계·글로벌 동향 자동 감지 엔진을 통합 운영합니다.",
      bullets: ["4대 연구·심사·투자 위원회", "월간 자동 통계 디텍션 DB", "이메일·UX 변경 감사 로그"],
      m1Label: "공동 R&D 트랙 (N)",
      m2Label: "종단 추적 기간",
      badge: "리빙 엔진",
      cardTitle: "180개월 살아있는 아키텍처",
      cardBody: "연간 컨셉·계절 톤·종단 통계를 관리자 백엔드(/admin)에서 상시 추적·업데이트합니다.",
      cta1: "15년 리빙 아키텍처 페이지 →",
      cta2: "실증 통계 DB",
      cta3: "32개 전체 매트릭스"
    },
    ja: {
      strip: "15年ツインDB",
      title: "15-YEAR LIVING DIGITAL TWIN",
      tagline: "毎年・毎月更新される生きた研究プラットフォーム。",
      desc: "4つの研究・評価委員会と32の共同R&Dトラック、15年縦断統計自動検知エンジンを統合運用します。",
      bullets: ["4研究・評価委員会", "月次統計自動検知DB", "監査ログ統合管理"],
      m1Label: "共同R&Dトラック",
      m2Label: "追跡期間",
      badge: "リビングエンジン",
      cardTitle: "180か月の縦断アーキテクチャ",
      cardBody: "年次テーマ・季節表現・統計を管理画面(/admin)から継続更新。",
      cta1: "15年リビング専用ページ →",
      cta2: "実証統計DB",
      cta3: "全32トラック"
    },
    zh: {
      strip: "15年数字孪生",
      title: "15-YEAR LIVING DIGITAL TWIN",
      tagline: "按年按月自动演进的机构级活态平台。",
      desc: "四大研究与评审委员会统筹32条联合研发轨道，并配备15年(180个月)纵向统计与全球趋势自动监测引擎。",
      bullets: ["4大研究与评审委员会", "月度自动统计监测库", "邮件与UX变更审计日志"],
      m1Label: "联合研发轨道",
      m2Label: "追踪周期",
      badge: "活态引擎",
      cardTitle: "180个月活态架构",
      cardBody: "年度主题、季节风格与纵向统计可通过管理后台(/admin)实时更新。",
      cta1: "15年活态架构页 →",
      cta2: "实证统计库",
      cta3: "全部32轨道矩阵"
    },
    es: {
      strip: "GEMELO 15 AÑOS",
      title: "15-YEAR LIVING DIGITAL TWIN",
      tagline: "Gobernanza institucional en evolución continua.",
      desc: "Cuatro comités que coordinan más de 32 líneas de I+D con seguimiento estadístico mensual durante 15 años.",
      bullets: ["4 Divisiones y Comités", "Auto-detección Mensual", "Registro de Auditoría"],
      m1Label: "LÍNEAS CONJUNTAS",
      m2Label: "HORIZONTE DE SEGUIMIENTO",
      badge: "MOTOR VIVO",
      cardTitle: "Arquitectura de 180 Meses",
      cardBody: "Conceptos anuales, estaciones y estadísticas gestionadas desde /admin.",
      cta1: "Página Gemelo 15 Años →",
      cta2: "Estadísticas Empíricas",
      cta3: "Matriz 32 Líneas"
    },
    fr: {
      strip: "JUMEAU 15 ANS",
      title: "15-YEAR LIVING DIGITAL TWIN",
      tagline: "Gouvernance institutionnelle en évolution continue.",
      desc: "Quatre conseils coordonnant 32+ axes de R&D avec veille statistique automatisée sur 15 ans (180 mois).",
      bullets: ["4 Divisions & Comités", "Détection mensuelle auto", "Journal d’audit complet"],
      m1Label: "AXES R&D CONJOINTS",
      m2Label: "HORIZON DE SUIVI",
      badge: "MOTEUR VIVANT",
      cardTitle: "Architecture sur 180 mois",
      cardBody: "Thèmes annuels, saisons et statistiques pilotés depuis /admin.",
      cta1: "Page Jumeau 15 Ans →",
      cta2: "Statistiques Empiriques",
      cta3: "Matrice 32 Axes"
    }
  }
];

function getLang() {
  if (window.kistsI18n && typeof window.kistsI18n.getLang === "function") {
    return window.kistsI18n.getLang();
  }
  return document.documentElement.lang || "en";
}

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function initHeroAccordion() {
  const root = document.getElementById("hero-accordion");
  if (!root) return;

  let stats = null;
  let eco = null;
  try {
    const [stRes, ecRes] = await Promise.all([
      fetch("../assets/data/statistics.json", { cache: "no-store" }),
      fetch("../assets/data/ecosystem.json", { cache: "no-store" })
    ]);
    if (stRes.ok) stats = await stRes.json();
    if (ecRes.ok) eco = await ecRes.json();
  } catch (_) {}

  let activeIndex = 0;

  const getMetric1 = (panel, lang) => {
    if (panel.metric1Key === "robotDensity") {
      const val = stats?.robotDensitySeries?.find((r) => r.key === "koreaLabel")?.value || 1066;
      return lang === "ko" ? `${Number(val).toLocaleString()}대` : Number(val).toLocaleString();
    }
    if (panel.metric1Key === "rdBudget") {
      const arr = stats?.rdBudgetSeries || [];
      const latest = arr[arr.length - 1]?.value || 35.3;
      return lang === "ko" ? `${Number(latest).toFixed(1)}조` : `${Number(latest).toFixed(1)}T`;
    }
    if (panel.metric1Key === "partners") {
      const n = eco?.partnerNetwork?.length || 32;
      return `${n}+`;
    }
    return panel.metric1Val || "";
  };

  const render = () => {
    const lang = getLang();
    const activePanel = PANELS[activeIndex];
    const activeCopy = activePanel[lang] || activePanel.en;

    const mobileTabs = PANELS.map((p, idx) => {
      const c = p[lang] || p.en;
      return `<button type="button" class="hacc-mtab${idx === activeIndex ? " active" : ""}" data-hacc-idx="${idx}">${esc(p.num)} · ${esc(c.strip)}</button>`;
    }).join("");

    const slidesHtml = PANELS.map((p, idx) => {
      const c = p[lang] || p.en;
      const isActive = idx === activeIndex;
      const m1 = getMetric1(p, lang);
      const cta2Attr = p.cta2Sector ? ` data-eco-jump="${esc(p.cta2Sector)}"` : "";
      const cta3Attr = p.cta3Topic
        ? ` data-inquiry-topic="${esc(p.cta3Topic)}"`
        : p.cta3Sector
          ? ` data-eco-jump="${esc(p.cta3Sector)}"`
          : p.cta3External
            ? ' target="_blank" rel="noopener"'
            : "";

      return `
        <article class="hacc-panel${isActive ? " is-active" : ""}" data-hacc-idx="${idx}" role="tab" aria-selected="${isActive}" tabindex="${isActive ? "0" : "-1"}">
          <img class="hacc-bg" src="${esc(p.image)}" alt="${esc(c.title)}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async" />
          <div class="hacc-overlay" aria-hidden="true"></div>
          <div class="hacc-strip-label" aria-hidden="true">
            <span class="hacc-strip-num">${esc(p.num)}</span>
            <span class="hacc-strip-text">${esc(p.en.strip)}</span>
          </div>
          <div class="hacc-content">
            <div class="hacc-eyebrow"><span class="pulse-dot" aria-hidden="true"></span>${esc(p.num)} / 07 · ${esc(c.strip)}</div>
            <h2 class="hacc-title">${esc(c.title)}</h2>
            <p class="hacc-tagline">${esc(c.tagline)}</p>
            <p class="hacc-desc">${esc(c.desc)}</p>
            <div class="hacc-data-grid">
              <div class="hacc-col">
                <div class="hacc-col-head">CORE TRACKS</div>
                <ul class="hacc-bullets">
                  ${c.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
                </ul>
              </div>
              <div class="hacc-col">
                <div class="hacc-metric">
                  <div class="hacc-m-label">${esc(c.m1Label)}</div>
                  <div class="hacc-m-val">${esc(m1)}</div>
                </div>
                <div class="hacc-metric">
                  <div class="hacc-m-label">${esc(c.m2Label)}</div>
                  <div class="hacc-m-val">${esc(p.metric2Val)}</div>
                </div>
              </div>
              <a class="hacc-signal-card" href="${esc(p.srcUrl)}" target="_blank" rel="noopener">
                <div class="hacc-signal-top">
                  <span class="hacc-signal-badge">${esc(c.badge)}</span>
                  <span class="hacc-signal-arrow">↗</span>
                </div>
                <strong>${esc(c.cardTitle)}</strong>
                <p>${esc(c.cardBody)}</p>
              </a>
            </div>
            <div class="hacc-actions">
              <a class="hacc-btn hacc-btn-light" href="${esc(p.ctaHref)}">${esc(c.cta1)}</a>
              <a class="hacc-btn hacc-btn-ghost" href="${esc(p.cta2Href)}"${cta2Attr}>${esc(c.cta2)}</a>
              <a class="hacc-btn hacc-btn-outline" href="${esc(p.cta3Href)}"${cta3Attr}>${esc(c.cta3)}</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    root.innerHTML = `
      <div class="hacc-mobile-tabs" role="tablist" aria-label="Strategic Domains">${mobileTabs}</div>
      <div class="hacc-stage" role="tablist" aria-label="KISTS Strategic Showcase">
        ${slidesHtml}
        <div class="hacc-counter">${esc(activePanel.num)} / 07 · ${esc(activeCopy.strip)}</div>
      </div>
    `;

    let hoverTimer = null;
    let scrollSyncTimer = null;
    const isMobileView = () => Boolean(window.matchMedia && window.matchMedia("(max-width: 960px)").matches);
    const canHover = !window.matchMedia || !window.matchMedia("(hover: none)").matches;
    const stage = root.querySelector(".hacc-stage");
    const panels = Array.from(root.querySelectorAll(".hacc-panel"));
    const mtabs = Array.from(root.querySelectorAll(".hacc-mtab"));

    const setActive = (nextIdx, opts = {}) => {
      const { scrollStage = true } = opts;
      if (Number.isNaN(nextIdx) || nextIdx < 0 || nextIdx >= PANELS.length) return;
      const changed = nextIdx !== activeIndex;
      activeIndex = nextIdx;
      const np = PANELS[activeIndex];
      const nc = np[lang] || np.en;
      panels.forEach((panel) => {
        const isOn = Number(panel.dataset.haccIdx) === activeIndex;
        panel.classList.toggle("is-active", isOn);
        panel.setAttribute("aria-selected", String(isOn));
        panel.setAttribute("tabindex", isOn ? "0" : "-1");
      });
      mtabs.forEach((tab) => {
        const isOn = Number(tab.dataset.haccIdx) === activeIndex;
        tab.classList.toggle("active", isOn);
        tab.setAttribute("aria-selected", String(isOn));
        if (isOn && tab.parentElement && typeof tab.parentElement.scrollTo === "function") {
          const left = tab.offsetLeft - (tab.parentElement.clientWidth - tab.offsetWidth) / 2;
          tab.parentElement.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
        }
      });
      if (scrollStage && isMobileView() && stage && typeof stage.scrollTo === "function") {
        const targetPanel = panels[activeIndex];
        if (targetPanel) {
          const targetLeft = targetPanel.offsetLeft - (stage.clientWidth - targetPanel.offsetWidth) / 2;
          stage.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        }
      }
      if (changed) {
        const counter = root.querySelector(".hacc-counter");
        if (counter) counter.textContent = `${np.num} / 07 · ${nc.strip}`;
      }
    };

    root.querySelectorAll("[data-hacc-idx]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        setActive(Number(el.dataset.haccIdx), { scrollStage: true });
      });
      if (canHover && el.classList.contains("hacc-panel")) {
        const triggerHover = (e) => {
          if (isMobileView() || (e.pointerType && e.pointerType === "touch")) return;
          const idx = Number(el.dataset.haccIdx);
          if (idx === activeIndex) return;
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => setActive(idx, { scrollStage: false }), 35);
        };
        el.addEventListener("pointerenter", triggerHover);
        el.addEventListener("mouseenter", triggerHover);
        el.addEventListener("pointerleave", () => clearTimeout(hoverTimer));
      }
    });

    if (stage) {
      stage.addEventListener("scroll", () => {
        if (!isMobileView()) return;
        clearTimeout(scrollSyncTimer);
        scrollSyncTimer = setTimeout(() => {
          const center = stage.scrollLeft + stage.clientWidth / 2;
          let bestIdx = activeIndex;
          let bestDist = Infinity;
          panels.forEach((panel, idx) => {
            const pCenter = panel.offsetLeft + panel.offsetWidth / 2;
            const d = Math.abs(pCenter - center);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = idx;
            }
          });
          if (bestIdx !== activeIndex) {
            setActive(bestIdx, { scrollStage: false });
          }
        }, 60);
      }, { passive: true });
    }

    root.querySelectorAll("[data-eco-jump]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (typeof window.kistsFocusEcosystem === "function") {
          e.preventDefault();
          window.kistsFocusEcosystem(link.dataset.ecoJump || "all");
        }
      });
    });

    root.querySelectorAll("[data-inquiry-topic]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (typeof window.kistsSelectInquiryTopic === "function") {
          e.preventDefault();
          window.kistsSelectInquiryTopic(link.dataset.inquiryTopic, true);
        }
      });
    });

    root.querySelectorAll(".hacc-panel").forEach((panel) => {
      panel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setActive((activeIndex + 1) % PANELS.length);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setActive((activeIndex - 1 + PANELS.length) % PANELS.length);
        }
      });
    });
  };

  window.addEventListener("kists:langchange", render);
  render();
}
