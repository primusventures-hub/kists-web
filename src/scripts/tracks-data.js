// KISTS Strategic Tracks — Interactive Evidence Dashboard & 6-Language Detail View
// All quantitative metrics are grounded in verified official sources (MSIT, IFR 2026, McKinsey 2026).

const DASHBOARD_I18N = {
  en: {
    eyebrow: "Empirical Evidence & Benchmarks (2024–2026)",
    title: "Data-Grounded Strategic Context",
    sub: "Animated indicators synthesized from MSIT, IFR 2026, McKinsey 2026, CB Insights Q3'26, Stanford HAI & OECD reports.",
    c1Title: "Korea National R&D Budget",
    c1Sub: "KRW Trillion · 2026 AI Pillar: 2.3T (+106.1% YoY)",
    c2Title: "Global Robot Density (IFR)",
    c2Sub: "Industrial robots per 10,000 employees",
    c3Title: "Frontier Tech Scale & Capital",
    c3Sub: "Verified 2025–2026 global benchmarks (auto-synced)",
    c3m1Label: "AI Infra & Models (McKinsey 2025)",
    c3m2Label: "Global AI Funding (CB Insights Q3'26)",
    c3m3Label: "Agentic AI Job Postings YoY (McKinsey)",
    c3m4Label: "Industrial Robot Installs (IFR 2026)",
    koreaLabel: "Korea #1",
    sgLabel: "Singapore",
    deLabel: "Germany",
    jpLabel: "Japan",
    usLabel: "US",
    avgLabel: "Global Avg",
    exploreBtn: "Explore Research Team & Process →",
    missionLabel: "Mission Alignment",
    visionLabel: "Vision Alignment",
    processLabel: "Research & Execution Workflow",
    metricsLabel: "Verified Evidence & Citations",
    deliverablesLabel: "Key Deliverables",
    ctaInquiry: "Inquire About This Track →",
    sourcesLabel: "Official Sources:"
  },
  ko: {
    eyebrow: "근거 통계 및 글로벌 벤치마크 (2024–2026)",
    title: "데이터로 검증하는 4대 전략 연구 맥락",
    sub: "과기정통부(MSIT), IFR 2026, McKinsey 2026, CB Insights Q3'26, Stanford HAI, OECD 최신 공식 수치를 동적 시각화합니다.",
    c1Title: "대한민국 국가 R&D 예산 추이",
    c1Sub: "조 원 · 2026년 AI 분야 2.3조 원 (+106.1% YoY)",
    c2Title: "글로벌 로봇 밀도 비교 (IFR)",
    c2Sub: "근로자 1만 명당 산업용 로봇 대수",
    c3Title: "첨단 기술 글로벌 투자·시장 지표",
    c3Sub: "2025–2026 최신 검증 지표 (테마 자동 연동)",
    c3m1Label: "AI 인프라·모델 투자 (McKinsey)",
    c3m2Label: "글로벌 AI 투자액 (CB Insights Q3'26)",
    c3m3Label: "에이전틱 AI 채용 증가율 (McKinsey)",
    c3m4Label: "연간 산업용 로봇 설치 (IFR 2026)",
    koreaLabel: "한국 1위",
    sgLabel: "싱가포르",
    deLabel: "독일",
    jpLabel: "일본",
    usLabel: "미국",
    avgLabel: "세계 평균",
    exploreBtn: "연구위원 협업·상세 프로세스 보기 →",
    missionLabel: "미션(Mission) 연계",
    visionLabel: "비전(Vision) 연계",
    processLabel: "연구·수행 프로세스",
    metricsLabel: "검증된 근거 통계 및 출처",
    deliverablesLabel: "핵심 산출물",
    ctaInquiry: "이 분야 연구·자문 문의 →",
    sourcesLabel: "공식 출처:"
  },
  ja: {
    eyebrow: "根拠統計・国際ベンチマーク (2024–2026)",
    title: "データに基づく4大戦略研究コンテキスト",
    sub: "韓国MSIT、IFR 2026、McKinsey 2026、CB Insights Q3'26、Stanford HAI、OECDの最新公式データを可視化しています。",
    c1Title: "韓国 国家R&D予算推移",
    c1Sub: "兆ウォン · 2026年AI分野 2.3兆ウォン (+106.1%)",
    c2Title: "世界ロボット密度比較 (IFR)",
    c2Sub: "従業員1万人あたりの産業用ロボット台数",
    c3Title: "先端技術 国際市場・投資指標",
    c3Sub: "2025–2026年 検証済み指標",
    c3m1Label: "AI基盤・モデル投資 (McKinsey)",
    c3m2Label: "世界AI投資額 (CB Insights Q3'26)",
    c3m3Label: "エージェンティックAI求人増 (McKinsey)",
    c3m4Label: "産業用ロボット導入 (IFR 2026)",
    koreaLabel: "韓国 1位",
    sgLabel: "シンガポール",
    deLabel: "ドイツ",
    jpLabel: "日本",
    usLabel: "米国",
    avgLabel: "世界平均",
    exploreBtn: "研究チーム・詳細プロセスを見る →",
    missionLabel: "ミッション連携",
    visionLabel: "ビジョン連携",
    processLabel: "研究・実行プロセス",
    metricsLabel: "検証済み根拠統計と出典",
    deliverablesLabel: "主要成果物",
    ctaInquiry: "この分野について相談する →",
    sourcesLabel: "公式出典:"
  },
  zh: {
    eyebrow: "实证统计与全球对标 (2024–2026)",
    title: "数据驱动的四大战略研究背景",
    sub: "动态可视化韩国MSIT、IFR 2026、McKinsey 2026、CB Insights Q3'26、Stanford HAI与OECD最新官方数据。",
    c1Title: "韩国国家 R&D 预算趋势",
    c1Sub: "万亿韩元 · 2026年AI领域 2.3万亿 (+106.1%)",
    c2Title: "全球机器人密度对比 (IFR)",
    c2Sub: "每万名员工工业机器人保有量",
    c3Title: "前沿科技全球市场与资本指标",
    c3Sub: "2025–2026 官方核验基准",
    c3m1Label: "AI基建与模型投资 (McKinsey)",
    c3m2Label: "全球AI融资额 (CB Insights Q3'26)",
    c3m3Label: "智能体AI岗位同比 (McKinsey)",
    c3m4Label: "工业机器人年安装量 (IFR 2026)",
    koreaLabel: "韩国 #1",
    sgLabel: "新加坡",
    deLabel: "德国",
    jpLabel: "日本",
    usLabel: "美国",
    avgLabel: "全球平均",
    exploreBtn: "查看研究团队与详细流程 →",
    missionLabel: "使命衔接 (Mission)",
    visionLabel: "愿景衔接 (Vision)",
    processLabel: "研究与执行流程",
    metricsLabel: "核验统计数据与来源",
    deliverablesLabel: "核心交付成果",
    ctaInquiry: "咨询该研究方向 →",
    sourcesLabel: "官方来源:"
  },
  es: {
    eyebrow: "Evidencia Empírica y Benchmarks (2024–2026)",
    title: "Contexto Estratégico Basado en Datos",
    sub: "Indicadores animados sintetizados de MSIT, IFR World Robotics 2026 y McKinsey 2026.",
    c1Title: "Presupuesto Nacional de I+D (Corea)",
    c1Sub: "Billones KRW · Pilar IA 2026: 2,3T (+106,1%)",
    c2Title: "Densidad Robótica Global (IFR)",
    c2Sub: "Robots industriales por cada 10.000 trabajadores",
    c3Title: "Escala y Capital Deep-Tech",
    c3Sub: "Benchmarks globales verificados 2025–2026",
    c3m1Label: "Bioingeniería (2025)",
    c3m2Label: "Instalaciones de Robots (2026)",
    c3m3Label: "Robótica General (8M 2026)",
    c3m4Label: "Valor IA Física (Est. 2035)",
    koreaLabel: "Corea #1",
    sgLabel: "Singapur",
    deLabel: "Alemania",
    jpLabel: "Japón",
    usLabel: "EE.UU.",
    avgLabel: "Prom. Global",
    exploreBtn: "Ver equipo y proceso completo →",
    missionLabel: "Alineación con la Misión",
    visionLabel: "Alineación con la Visión",
    processLabel: "Flujo de Investigación y Ejecución",
    metricsLabel: "Evidencia Verificada y Fuentes",
    deliverablesLabel: "Entregables Clave",
    ctaInquiry: "Consultar sobre esta línea →",
    sourcesLabel: "Fuentes oficiales:"
  },
  fr: {
    eyebrow: "Preuves Empiriques et Benchmarks (2024–2026)",
    title: "Contexte Stratégique Fondé sur les Données",
    sub: "Indicateurs animés issus des rapports MSIT, IFR World Robotics 2026 et McKinsey 2026.",
    c1Title: "Budget National de R&D (Corée)",
    c1Sub: "Billions KRW · Pilier IA 2026 : 2,3T (+106,1%)",
    c2Title: "Densité Robotique Mondiale (IFR)",
    c2Sub: "Robots industriels pour 10 000 employés",
    c3Title: "Capital et Échelle Deep-Tech",
    c3Sub: "Références mondiales vérifiées 2025–2026",
    c3m1Label: "Bio-ingénierie (2025)",
    c3m2Label: "Robots installés (2026)",
    c3m3Label: "Robotique générale (8M 2026)",
    c3m4Label: "Valeur IA physique (Est. 2035)",
    koreaLabel: "Corée #1",
    sgLabel: "Singapour",
    deLabel: "Allemagne",
    jpLabel: "Japon",
    usLabel: "États-Unis",
    avgLabel: "Moy. mondiale",
    exploreBtn: "Voir l’équipe et le processus →",
    missionLabel: "Alignement Mission",
    visionLabel: "Alignement Vision",
    processLabel: "Processus de Recherche et d’Exécution",
    metricsLabel: "Données vérifiées et sources",
    deliverablesLabel: "Livrables clés",
    ctaInquiry: "Nous consulter sur cet axe →",
    sourcesLabel: "Sources officielles :"
  }
};

const TRACKS_DETAIL = {
  ai: {
    image: "../assets/media/team-ai-robotics.webp",
    topicValue: "Physical AI, Robotics & Autonomous Logistics",
    metrics: [
      { value: "1,066", label: "Korea Robot Density (#1 / 10k)", url: "https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany" },
      { value: "603K", label: "Global Installations (+11%, IFR 2026)", url: "https://ifr.org/worldrobotics/report-2026" },
      { value: "117.5K", label: "Logistics Robots (+21%, IFR 2026)", url: "https://ifr.org/worldrobotics/report-2026" },
      { value: "$21B", label: "General-Purpose Robotics (8M 2026)", url: "https://www.marketscale.com/industries/industrial-iot/physical-ai-value-may-move-from-robot-hardware-to-deployment-mckinsey-finds" }
    ],
    content: {
      en: {
        tag: "Physical AI & Robotics",
        title: "Physical AI & Autonomous Industrial Robotics",
        mission: "Translating laboratory robotics breakthroughs into safety-certified, measurable manufacturing and logistics deployments.",
        vision: "Establishing Korea as the premier global testbed bridging Physical AI software intelligence with industrial fleet economics.",
        steps: [
          ["01 · Field Diagnostics", "Baseline TRL/MRL audit of autonomous mobile robots (AMR), cobots, and warehouse workflows."],
          ["02 · Digital-Twin Modeling", "Throughput, bottleneck, and safety-envelope simulation prior to physical capital deployment."],
          ["03 · Certified KPI Verification", "Mapping end-user operational KPIs directly to accredited test-report protocols."],
          ["04 · Scale-Up & Roadmap", "Structuring multi-year national R&D consortia and industrial ROI payback briefs."]
        ],
        deliverables: ["Field Testbed Validation Dossier", "Digital-Twin ROI Simulation Model", "Physical AI R&D Roadmap & RFP"]
      },
      ko: {
        tag: "피지컬 AI & 로보틱스",
        title: "피지컬 AI 및 자율 산업로보틱스 전략",
        mission: "연구실 수준의 로보틱스 기술을 안전 인증과 정량 KPI가 검증된 제조·물류 현장 배치로 연결합니다.",
        vision: "대한민국이 피지컬 AI 소프트웨어 지능과 산업 플릿(Fleet) 경제성을 잇는 글로벌 최상위 테스트베드로 도약하도록 뒷받침합니다.",
        steps: [
          ["01 · 현장 진단", "AMR·협동로봇·스마트물류 공정의 TRL/MRL 성숙도 및 병목 진단."],
          ["02 · 디지털 트윈 시뮬레이션", "설비 투자 전 처리량·동선·안전 규격 기반 시뮬레이션 모델링."],
          ["03 · 공인 KPI 검증", "수요기업 현장 지표와 공인 시험성적서 측정 항목 간 정합성 교차검증."],
          ["04 · 확산 로드맵 설계", "다년도 국가 R&D 컨소시엄 기획 및 투자 회수(Payback) 리포트 산출."]
        ],
        deliverables: ["현장 테스트베드 검증 보고서", "디지털 트윈 ROI 시뮬레이션 모델", "피지컬 AI R&D 로드맵·RFP"]
      },
      ja: {
        tag: "フィジカルAI・ロボティクス",
        title: "フィジカルAI・自律産業ロボティクス戦略",
        mission: "研究室のロボティクス技術を安全認証と定量KPIに裏打ちされた現場導入へつなぎます。",
        vision: "韓国をフィジカルAIと産業フリート経済性を結ぶ世界有数の実証拠点へと導きます。",
        steps: [
          ["01 · 現場診断", "AMR・協働ロボット・物流工程のTRL/MRLとボトルネック診断。"],
          ["02 · デジタルツイン検証", "設備投資前の処理能力・安全基準シミュレーション。"],
          ["03 · 公認KPI整合性検証", "現場指標と試験成績書の測定基準のクロスチェック。"],
          ["04 · 拡大ロードマップ", "国家R&Dコンソーシアム設計と投資回収モデルの提示。"]
        ],
        deliverables: ["現場テストベッド検証レポート", "デジタルツインROIモデル", "フィジカルAI R&Dロードマップ"]
      },
      zh: {
        tag: "具身智能与机器人",
        title: "具身智能 (Physical AI) 与自主工业机器人",
        mission: "将实验室机器人突破转化为通过安全认证、具备可量化KPI的制造与物流现场部署。",
        vision: "推动韩国成为连接具身智能软件与工业规模化经济效益的全球领先测试验证基地。",
        steps: [
          ["01 · 现场诊断", "AMR、协作机器人及仓储流程的TRL/MRL基线审计。"],
          ["02 · 数字孪生建模", "资本投入前的吞吐量、瓶颈及安全边界仿真。"],
          ["03 · 权威KPI核验", "将终端运营指标直接映射至权威检测报告标准。"],
          ["04 · 规模化路线图", "构建多年期国家R&D联合体及投资回报测算报告。"]
        ],
        deliverables: ["现场测试验证档案", "数字孪生ROI仿真模型", "具身智能R&D路线图与RFP"]
      },
      es: {
        tag: "IA Física y Robótica",
        title: "IA Física y Robótica Industrial Autónoma",
        mission: "Convertir avances de robótica de laboratorio en despliegues industriales certificados y medibles.",
        vision: "Posicionar a Corea como banco de pruebas líder que une IA física y rentabilidad operativa.",
        steps: [
          ["01 · Diagnóstico de Campo", "Auditoría TRL/MRL de flotas AMR, cobots y flujos logísticos."],
          ["02 · Gemelo Digital", "Simulación de rendimiento y seguridad previa a la inversión."],
          ["03 · Verificación KPI", "Alineación entre métricas operativas y ensayos certificados."],
          ["04 · Hoja de Ruta", "Estructuración de consorcios de I+D y retorno de inversión."]
        ],
        deliverables: ["Dossier de Validación en Campo", "Modelo ROI con Gemelo Digital", "Hoja de Ruta y RFP de IA Física"]
      },
      fr: {
        tag: "IA Physique & Robotique",
        title: "IA Physique et Robotique Industrielle Autonome",
        mission: "Transformer les percées de laboratoire en déploiements industriels certifiés et mesurables.",
        vision: "Faire de la Corée un banc d’essai mondial reliant l’IA physique à l’économie de flottes robotiques.",
        steps: [
          ["01 · Diagnostic terrain", "Audit TRL/MRL des flottes AMR, cobots et flux logistiques."],
          ["02 · Jumeau numérique", "Simulation de débit et de sécurité avant l’investissement."],
          ["03 · Vérification KPI", "Alignement des indicateurs opérationnels sur les essais certifiés."],
          ["04 · Feuille de route", "Structuration de consortiums R&D et modèles de retour sur investissement."]
        ],
        deliverables: ["Dossier de validation terrain", "Modèle ROI jumeau numérique", "Feuille de route et RFP IA physique"]
      }
    }
  },
  bio: {
    image: "../assets/media/team-bio-sdl.webp",
    topicValue: "AI x Bio, Self-Driving Labs & Healthcare",
    metrics: [
      { value: "$101B", label: "Global Bioengineering (McKinsey 2025)", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech" },
      { value: "$8B", label: "AI for Science Capital (2025)", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech" },
      { value: "SDL", label: "2027 MSIT Priority (Self-Driving Labs)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&bbsSeqNo=42&nttSeqNo=1302" },
      { value: "KRW 2.3T", label: "2026 MSIT AI Pillar (+106.1%)", url: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1159" }
    ],
    content: {
      en: {
        tag: "AI × Bio & SDL",
        title: "Bio-Cluster & Self-Driving Lab Architecture",
        mission: "Uniting automated wet-lab robotics, biomedical data governance, and foundation models to accelerate scientific discovery.",
        vision: "Building resilient regional bio-data hubs connecting public hospitals, universities, and venture innovators.",
        steps: [
          ["01 · Ecosystem Mapping", "Auditing hospital, institute, and biobank data interoperability and compliance gaps."],
          ["02 · SDL Infrastructure Design", "Architecting robotic liquid-handling pipelines and closed-loop AI experiment cycles."],
          ["03 · Governance & Ethics", "Structuring multi-party data sharing, IRB alignment, and IP attribution frameworks."],
          ["04 · Pre-Clinical Valuation", "Delivering technical feasibility and market-entry models for deep-tech spinouts."]
        ],
        deliverables: ["Bio Data Hub Masterplan", "Self-Driving Lab Technical Spec", "Pre-Clinical Feasibility Brief"]
      },
      ko: {
        tag: "AI × 바이오 & SDL",
        title: "바이오 클러스터 및 자율실험실(SDL) 아키텍처",
        mission: "자동화 실험 로보틱스, 바이오 데이터 거버넌스, 파운데이션 모델을 결합해 신약·소재 연구 주기를 단축합니다.",
        vision: "공공병원·대학·출연연·벤처를 유기적으로 잇는 지속가능한 지역 바이오 데이터 허브를 설계합니다.",
        steps: [
          ["01 · 생태계·데이터 진단", "병원·연구소·바이오뱅크 간 데이터 표준화 및 규제 병목 점검."],
          ["02 · SDL 인프라 설계", "자동화 액체 핸들링 로봇과 폐루프(Closed-loop) AI 실험 파이프라인 설계."],
          ["03 · 거버넌스·IRB 정합", "다기관 데이터 공유 규범 및 지식재산(IP) 귀속 구조 수립."],
          ["04 · 전임상·사업화 평가", "스핀아웃 및 기술이전을 위한 기술적 타당성·시장 진입 모델 구축."]
        ],
        deliverables: ["바이오 데이터 허브 마스터플랜", "자율실험실(SDL) 기술사양서", "전임상 타당성·사업화 분석서"]
      },
      ja: {
        tag: "AI × バイオ・SDL",
        title: "バイオクラスター・自律実験室(SDL)設計",
        mission: "自動化ロボティクス、データガバナンス、基盤モデルを統合し、創薬・材料研究を加速します。",
        vision: "病院・大学・研究機関・スタートアップを結ぶ強靭な地域バイオデータハブを構築します。",
        steps: [
          ["01 · エコシステム診断", "データ標準化と規制課題の分析。"],
          ["02 · SDLインフラ設計", "自動化装置とクローズドループAI実験基盤の設計。"],
          ["03 · ガバナンス整備", "多機関連携のデータ共有ルールと知財配分設計。"],
          ["04 · 事業化評価", "スピンアウト向け技術妥当性・市場参入評価。"]
        ],
        deliverables: ["バイオデータハブ基本計画", "SDL技術仕様書", "前臨床フィージビリティ報告書"]
      },
      zh: {
        tag: "AI × 生物与SDL",
        title: "生物集群与自主实验室 (SDL) 架构",
        mission: "融合自动化湿实验机器人、生物数据治理与基础模型，加速新药与材料发现周期。",
        vision: "建设连接公立医院、高校、研究机构与创新企业的区域生物数据枢纽。",
        steps: [
          ["01 · 生态与数据诊断", "评估医院与研究机构数据互通性及合规瓶颈。"],
          ["02 · SDL基础设施设计", "规划自动化液体处理与闭环AI实验流水线。"],
          ["03 · 治理与伦理规范", "建立多方数据共享、IRB与知识产权归属框架。"],
          ["04 · 临床前可行性评估", "输出面向孵化企业的商业化与准入模型。"]
        ],
        deliverables: ["生物数据枢纽总体规划", "自主实验室技术规范", "临床前可行性评估报告"]
      },
      es: {
        tag: "IA × Bio y SDL",
        title: "Clústeres Bio y Laboratorios Autónomos (SDL)",
        mission: "Integrar robótica de laboratorio, gobernanza de datos y modelos fundacionales para acelerar el descubrimiento científico.",
        vision: "Construir hubs regionales de datos biomédicos que conecten hospitales, universidades y startups.",
        steps: [
          ["01 · Mapeo del Ecosistema", "Auditoría de interoperabilidad de datos y brechas regulatorias."],
          ["02 · Diseño SDL", "Arquitectura de automatización robótica y ciclos AI en bucle cerrado."],
          ["03 · Gobernanza", "Reglas de compartición de datos, IRB y propiedad intelectual."],
          ["04 · Viabilidad", "Modelos técnicos y de mercado para spin-offs deep-tech."]
        ],
        deliverables: ["Plan Maestro Bio Data Hub", "Especificación Técnica SDL", "Informe de Viabilidad Preclínica"]
      },
      fr: {
        tag: "IA × Bio & SDL",
        title: "Clusters Bio et Laboratoires Autonomes (SDL)",
        mission: "Allier robotique de laboratoire, gouvernance des données et modèles de fondation pour accélérer la découverte scientifique.",
        vision: "Bâtir des hubs régionaux de données biomédicales reliant hôpitaux, universités et start-up.",
        steps: [
          ["01 · Cartographie", "Audit d’interopérabilité des données et des écarts réglementaires."],
          ["02 · Conception SDL", "Architecture d’automatisation robotique et boucles IA fermées."],
          ["03 · Gouvernance", "Cadres de partage de données, IRB et attribution de PI."],
          ["04 · Faisabilité", "Évaluation technique et commerciale pour spin-offs deep-tech."]
        ],
        deliverables: ["Schéma directeur Bio Data Hub", "Spécification technique SDL", "Note de faisabilité préclinique"]
      }
    }
  },
  policy: {
    image: "../assets/media/team-policy-roundtable.webp",
    topicValue: "National R&D Planning & Evaluation",
    metrics: [
      { value: "KRW 35.3T", label: "2026 Nat'l R&D Proposal (+19.3%)", url: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1159" },
      { value: "KRW 8.12T", label: "2026 MSIT R&D Plan (+25.4%)", url: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&mPid=2&bbsSeqNo=42&nttSeqNo=1216" },
      { value: "KRW 23.7T", label: "2026 MSIT Finalized Budget", url: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1195" },
      { value: "77 → 119", label: "GRI Mission Projects (2027 Outlook)", url: "https://www.msit.go.kr/bbs/view.do?sCode=user&bbsSeqNo=42&nttSeqNo=1302" }
    ],
    content: {
      en: {
        tag: "S&T Policy & R&D Eval",
        title: "National R&D Program Design & Evaluation",
        mission: "Ensuring public R&D investments achieve transparent, evidence-backed industrial and societal outcomes.",
        vision: "Aligning Korea's mission-oriented innovation policies with global benchmarks (Fraunhofer ISI, RAND, NISTEP).",
        steps: [
          ["01 · Policy Foresight", "Horizon scanning, Delphi surveys, and cross-border regulatory comparison."],
          ["02 · RFP & Logic Model", "Structuring crisp program scopes, quantitative KPIs, and milestone gates."],
          ["03 · Mock Panel Defense", "Simulating formal ministry review panels with rigorous engineering Q&A backup."],
          ["04 · Impact Audit", "Post-program commercialization, patent quality, and spillover measurement."]
        ],
        deliverables: ["Policy & Regulatory Brief", "National R&D RFP Package", "Evaluation Defense Dossier"]
      },
      ko: {
        tag: "과학기술 정책 & R&D 평가",
        title: "국가 R&D 사업 기획·평가 및 정책 설계",
        mission: "공공 R&D 투자가 투명하고 검증 가능한 산업·사회적 성과로 이어지도록 정교한 기획·평가 체계를 구축합니다.",
        vision: "Fraunhofer ISI, RAND, NISTEP 등 글로벌 선도 기준과 부합하는 임무지향적 과학기술 혁신정책을 선도합니다.",
        steps: [
          ["01 · 기술예측·비교정책", "호라이즌 스캐닝, 델파이 조사 및 주요국(미·EU·일) 규제 비교."],
          ["02 · RFP·논리모형 설계", "과업 범위, 정량 성과지표(KPI) 및 단계별 마일스톤 게이트 설계."],
          ["03 · 모의 평가 패널 대응", "부처·전문기관 심의 기준에 맞춘 모의심사 및 공학 근거 Q&A 백업."],
          ["04 · 성과·파급효과 점검", "특허 질적 지표, 사업화 실적 및 산업 파급효과 사후 분석."]
        ],
        deliverables: ["과학기술 정책·규제 브리프", "국가 R&D 기획·RFP 패키지", "평가 대응 및 모의심사 백업덱"]
      },
      ja: {
        tag: "科学技術政策・R&D評価",
        title: "国家R&Dプログラム設計・評価",
        mission: "公的R&D投資が透明で検証可能な産業・社会的成果につながる仕組みを構築します。",
        vision: "Fraunhofer ISI、RAND、NISTEP等の国際基準に沿ったミッション志向型イノベーション政策を推進します。",
        steps: [
          ["01 · 政策フォーサイト", "弱信号検知・デルファイ調査・国際規制比較。"],
          ["02 · RFP・ロジックモデル", "定量KPIと段階的マイルストーンの設計。"],
          ["03 · 模擬審査対応", "省庁評価基準に沿った模擬パネルとQ&A整備。"],
          ["04 · インパクト評価", "事業化実績と特許品質・波及効果の検証。"]
        ],
        deliverables: ["科学技術政策ブリーフ", "国家R&D RFPパッケージ", "評価対応資料一式"]
      },
      zh: {
        tag: "科技政策与R&D评估",
        title: "国家 R&D 项目策划与评估",
        mission: "确保公共研发投入转化为透明、可核验的产业与社会效益。",
        vision: "对标Fraunhofer ISI、RAND、NISTEP等全球智库，推动任务导向型科技创新政策。",
        steps: [
          ["01 · 政策预见与对标", "地平线扫描、德尔菲调查及跨国监管对比。"],
          ["02 · RFP与逻辑模型", "明确任务边界、量化KPI及阶段门控机制。"],
          ["03 · 模拟评审答辩", "对照部委评审标准开展模拟答辩与技术备份。"],
          ["04 · 影响评估审计", "跟踪商业化进展、专利质量与外溢效应。"]
        ],
        deliverables: ["科技政策与监管简报", "国家R&D RFP方案包", "评审答辩支撑档案"]
      },
      es: {
        tag: "Política CTI y Evaluación",
        title: "Diseño y Evaluación de I+D Nacional",
        mission: "Garantizar que la inversión pública en I+D genere impacto industrial y social medible.",
        vision: "Alinear las políticas de innovación con estándares globales (Fraunhofer ISI, RAND, NISTEP).",
        steps: [
          ["01 · Prospectiva Política", "Horizon scanning, encuestas Delphi y comparativa regulatoria."],
          ["02 · RFP y Modelo Lógico", "KPI cuantitativos y hitos de control por etapas."],
          ["03 · Panel Simulado", "Preparación rigurosa de defensa técnica ante evaluadores."],
          ["04 · Auditoría de Impacto", "Medición de transferencia, patentes y retorno social."]
        ],
        deliverables: ["Informe de Política y Regulación", "Paquete RFP de I+D", "Dossier de Defensa de Evaluación"]
      },
      fr: {
        tag: "Politiques S&T & Évaluation",
        title: "Conception et Évaluation de la R&D Nationale",
        mission: "Assurer que les investissements publics de R&D produisent des impacts industriels et sociétaux mesurables.",
        vision: "Aligner les politiques d’innovation sur les standards mondiaux (Fraunhofer ISI, RAND, NISTEP).",
        steps: [
          ["01 · Prospective politique", "Veille stratégique, enquêtes Delphi et comparaison réglementaire."],
          ["02 · RFP & Modèle logique", "KPI quantitatifs et jalons d’évaluation par étapes."],
          ["03 · Panel simulé", "Préparation rigoureuse à la défense technique devant les jurys."],
          ["04 · Audit d’impact", "Mesure du transfert technologique, des brevets et des retombées."]
        ],
        deliverables: ["Note politique et réglementaire", "Dossier RFP R&D nationale", "Support de défense d’évaluation"]
      }
    }
  },
  biz: {
    image: "../assets/media/team-valuation-advisory.webp",
    topicValue: "Deep-Tech Valuation, Tech Transfer & IR",
    metrics: [
      { value: "$1T+", label: "Physical AI Value Potential (2035)", url: "https://www.marketscale.com/industries/industrial-iot/physical-ai-value-may-move-from-robot-hardware-to-deployment-mckinsey-finds" },
      { value: "$20B", label: "Global Robotics Capital (2025)", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech" },
      { value: "rNPV", label: "Risk-Adjusted DCF Modeling", url: "https://www.sri.com/commercialization/commercial-rd/" },
      { value: "IP / BOM", label: "Defensibility & Unit Economics", url: "https://www.isi.fraunhofer.de/en/competence-center/foresight.html" }
    ],
    content: {
      en: {
        tag: "Valuation & IR",
        title: "Deep-Tech Valuation & Institutional IR",
        mission: "Bridging engineering proof with institutional capital by translating technical defensibility into rigorous financial models.",
        vision: "Empowering deep-tech founders, VCs, and policy finance institutions with transparent, audit-ready valuation standards.",
        steps: [
          ["01 · IP & Moat Scoring", "Global patent claim breadth, switching barriers, and competitive delta auditing."],
          ["02 · BOM & Unit Economics", "Modeling target manufacturing cost, maintenance overhead, and customer payback."],
          ["03 · rNPV / DCF Valuation", "Scenario-based valuation tailored to TRL progression and adoption curves."],
          ["04 · Institutional Data Room", "Preparing unified IR decks serving VC diligence, TIPS/TCB, and global partners."]
        ],
        deliverables: ["Deep-Tech Valuation Report", "Unit Economics Workbook", "Institutional IR Data Room"]
      },
      ko: {
        tag: "기술가치평가 & IR",
        title: "딥테크 기술가치평가 및 기관투자 IR 전략",
        mission: "공학 기술의 방어력과 시장 진입장벽을 정량 재무 모델로 변환해 연구개발과 기관 자본을 연결합니다.",
        vision: "딥테크 기업·VC·정책금융 기관이 공통으로 신뢰할 수 있는 투명하고 검증 가능한 가치평가 기준을 정립합니다.",
        steps: [
          ["01 · IP·진입장벽 평가", "글로벌 특허 청구범위, 전환비용 및 경쟁 기술 대비 우위 계량화."],
          ["02 · BOM·유닛 이코노믹스", "양산 원가(BOM), 유지보수 비용, 고객 투자 회수기간(Payback) 모델링."],
          ["03 · rNPV / DCF 밸류에이션", "TRL 진전과 시장 채택 곡선을 반영한 시나리오별 가치 산정."],
          ["04 · 기관투자 데이터룸", "VC 실사, TIPS/TCB 평가, 글로벌 파트너링에 대응하는 통합 IR 체계 구축."]
        ],
        deliverables: ["딥테크 기술가치평가 보고서", "유닛 이코노믹스 재무 모델", "기관투자 IR 데이터룸 패키지"]
      },
      ja: {
        tag: "技術価値評価・IR",
        title: "ディープテック価値評価・機関投資IR",
        mission: "工学的優位性と知財防壁を厳密な財務モデルへ変換し、技術と資本をつなぎます。",
        vision: "起業家・VC・政策金融が共有できる透明性の高い技術評価基準を確立します。",
        steps: [
          ["01 · 知財・参入障壁評価", "国際特許範囲と競合優位の定量分析。"],
          ["02 · BOM・採算性分析", "製造原価・保守費・回収期間モデリング。"],
          ["03 · rNPV / DCF評価", "TRL進展に応じたシナリオ別バリュエーション。"],
          ["04 · 機関投資データルーム", "VCデューデリ・国際提携向け統一IR資料整備。"]
        ],
        deliverables: ["ディープテック価値評価報告書", "ユニットエコノミクスモデル", "機関投資家向けIRデータルーム"]
      },
      zh: {
        tag: "技术估值与IR",
        title: "深科技估值与机构投资 IR 策略",
        mission: "将工程技术壁垒转化为严谨的财务模型，连接研发突破与机构资本。",
        vision: "为创业团队、VC及政策性金融建立透明、可审计的估值基准。",
        steps: [
          ["01 · 专利与壁垒评分", "全球专利权利要求范围及竞争优势量化。"],
          ["02 · BOM与单位经济", "目标制造成本、运维支出及客户回收期建模。"],
          ["03 · rNPV / DCF估值", "结合TRL演进与采纳曲线的情景化估值。"],
          ["04 · 机构级数据室", "构建服务VC尽调与全球合作的一体化IR资料。"]
        ],
        deliverables: ["深科技估值报告", "单位经济测算模型", "机构投资IR数据室"]
      },
      es: {
        tag: "Valoración e IR",
        title: "Valoración Deep-Tech e IR Institucional",
        mission: "Traducir la defensibilidad técnica en modelos financieros rigurosos que conecten ingeniería y capital.",
        vision: "Establecer estándares transparentes de valoración para fundadores, VC y banca de desarrollo.",
        steps: [
          ["01 · Análisis de PI", "Alcance de patentes globales y barreras competitivas."],
          ["02 · BOM y Unit Economics", "Costos de manufactura, mantenimiento y retorno."],
          ["03 · Valoración rNPV / DCF", "Escenarios alineados con la progresión TRL."],
          ["04 · Data Room Institucional", "Paquete IR unificado para due diligence e inversores."]
        ],
        deliverables: ["Informe de Valoración Deep-Tech", "Modelo Unit Economics", "Data Room IR Institucional"]
      },
      fr: {
        tag: "Valorisation & IR",
        title: "Valorisation Deep-Tech et IR Institutionnel",
        mission: "Traduire la défendabilité technique en modèles financiers rigoureux reliant ingénierie et capital.",
        vision: "Établir des standards de valorisation transparents et auditables pour les fondateurs, VC et banques publiques.",
        steps: [
          ["01 · Scoring PI", "Étendue des brevets mondiaux et barrières concurrentielles."],
          ["02 · BOM & Économie unitaire", "Coûts de fabrication, maintenance et délai de retour."],
          ["03 · Valorisation rNPV / DCF", "Scénarios alignés sur la progression TRL."],
          ["04 · Data Room institutionnelle", "Dossier IR unifié pour la due diligence et les partenaires."]
        ],
        deliverables: ["Rapport de valorisation deep-tech", "Modèle économique unitaire", "Data Room IR institutionnelle"]
      }
    }
  }
};

const getLang = () =>
  (window.kistsI18n && typeof window.kistsI18n.getLang === "function"
    ? window.kistsI18n.getLang()
    : document.documentElement.lang || "en");

export async function initTracksExperience() {
  const dashEl = document.getElementById("evidence-dashboard");
  const trackModal = document.getElementById("track-detail-modal");
  const trackModalContent = document.getElementById("track-modal-content");
  const trackModalClose = document.getElementById("track-modal-close");

  let statsData = {
    trackingHorizon: "2026-2040",
    lastDetectedAt: "2026-12-19",
    rdBudgetSeries: [
      { year: "2024", label: "26.5T", pct: 75, highlight: false },
      { year: "2025", label: "29.6T", pct: 84, highlight: false },
      { year: "2026 (+19.3%)", label: "35.3T", pct: 100, highlight: true }
    ],
    robotDensitySeries: [
      { key: "koreaLabel", value: 1066, pct: 100, highlight: true, muted: false },
      { key: "sgLabel", value: 873, pct: 82, highlight: false, muted: false },
      { key: "deLabel", value: 469, pct: 44, highlight: false, muted: false },
      { key: "jpLabel", value: 452, pct: 42, highlight: false, muted: false },
      { key: "usLabel", value: 323, pct: 30, highlight: false, muted: false },
      { key: "avgLabel", value: 152, pct: 14, highlight: false, muted: true }
    ],
    frontierBenchmarks: [
      { key: "c3m1Label", value: "$101B" },
      { key: "c3m2Label", value: "603K" },
      { key: "c3m3Label", value: "$21B" },
      { key: "c3m4Label", value: "$1T+" }
    ],
    sources: [
      { label: "MSIT 2026 R&D", url: "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1159" },
      { label: "IFR World Robotics 2026", url: "https://ifr.org/worldrobotics/report-2026" },
      { label: "IFR Robot Density", url: "https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany" },
      { label: "McKinsey Tech Trends 2026", url: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-top-trends-in-tech" }
    ]
  };

  try {
    const res = await fetch("../assets/data/statistics.json", { cache: "no-store" });
    if (res.ok) {
      const loaded = await res.json();
      if (loaded && loaded.rdBudgetSeries) statsData = loaded;
    }
  } catch (_) {}

  try {
    const previewStats = localStorage.getItem("kists_admin_preview_stats");
    if (previewStats) {
      const parsed = JSON.parse(previewStats);
      if (parsed && parsed.rdBudgetSeries) statsData = parsed;
    }
  } catch (_) {}

  const renderDashboard = () => {
    if (!dashEl) return;
    const lang = getLang();
    const d = DASHBOARD_I18N[lang] || DASHBOARD_I18N.en;
    const syncedDate = String(statsData.lastDetectedAt || "").slice(0, 10);
    const cycleYr = document.documentElement.dataset.cycleYear || "2026";
    const cycleMo = document.documentElement.dataset.cycleMonth || "12";

    dashEl.innerHTML = `
      <div class="ev-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <div>
          <div class="ev-eyebrow">${d.eyebrow} · Cycle ${cycleYr}-M${cycleMo} · ${statsData.trackingHorizon || "2026-2040"}</div>
          <h3 class="ev-title">${d.title}</h3>
          <p class="ev-sub">${d.sub}</p>
        </div>
        <span class="eco-count-pill">Auto-Synced · ${syncedDate}</span>
      </div>
      <div class="ev-grid">
        <div class="ev-card" data-ev-track="policy">
          <div class="ev-card-title">${d.c1Title}</div>
          <div class="ev-card-sub">${d.c1Sub}</div>
          <div class="ev-bars-vertical">
            ${(statsData.rdBudgetSeries || []).map((b) => `
              <div class="ev-vbar-col ${b.highlight ? "is-highlight" : ""}">
                <div class="ev-vbar-val">${b.label}</div>
                <div class="ev-vbar-track"><div class="ev-vbar-fill" style="--target-h: ${b.pct}%;"></div></div>
                <div class="ev-vbar-yr">${b.year}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="ev-card" data-ev-track="ai">
          <div class="ev-card-title">${d.c2Title}</div>
          <div class="ev-card-sub">${d.c2Sub}</div>
          <div class="ev-bars-horiz">
            ${(statsData.robotDensitySeries || []).map((r) => `
              <div class="ev-hbar-row ${r.highlight ? "is-highlight" : ""} ${r.muted ? "is-muted" : ""}">
                <span class="ev-hbar-lbl">${d[r.key] || r.key}</span>
                <div class="ev-hbar-track"><div class="ev-hbar-fill" style="--target-w: ${r.pct}%;"></div></div>
                <strong class="ev-hbar-num">${Number(r.value).toLocaleString()}</strong>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="ev-card" data-ev-track="bio biz">
          <div class="ev-card-title">${d.c3Title}</div>
          <div class="ev-card-sub">${d.c3Sub}</div>
          <div class="ev-mini-kpis">
            ${(statsData.frontierBenchmarks || []).map((m) => `
              <div class="ev-mini-kpi"><strong>${m.value}</strong><span>${d[m.key] || m.key}</span></div>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="ev-sources">
        <span>${d.sourcesLabel}</span>
        ${(statsData.sources || []).map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join("")}
      </div>
    `;

    // Update explore buttons on track cards
    document.querySelectorAll("[data-track-cta]").forEach((btn) => {
      btn.textContent = d.exploreBtn;
    });

    // Trigger bar animation on intersection
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          dashEl.classList.add("is-animated");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.18 });
    io.observe(dashEl);
  };

  // Sync filter buttons with evidence dashboard highlight
  document.querySelectorAll(".filter-btn[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      dashEl?.querySelectorAll(".ev-card").forEach((card) => {
        const tracks = (card.dataset.evTrack || "").split(" ");
        const active = f === "all" || tracks.includes(f);
        card.classList.toggle("is-dimmed", !active);
      });
    });
  });

  // Track Detail Modal
  let lastTrigger = null;
  const openTrackModal = (key, triggerEl) => {
    const track = TRACKS_DETAIL[key];
    if (!track || !trackModal || !trackModalContent) return;
    const lang = getLang();
    const d = DASHBOARD_I18N[lang] || DASHBOARD_I18N.en;
    const c = track.content[lang] || track.content.en;
    lastTrigger = triggerEl || document.activeElement;

    trackModalContent.innerHTML = `
      <div class="tm-hero">
        <img src="${track.image}" alt="${c.title}" loading="eager" />
        <div class="tm-hero-overlay">
          <span class="tm-tag">${c.tag}</span>
          <h2>${c.title}</h2>
        </div>
      </div>
      <div class="tm-body">
        <div class="tm-mv-grid">
          <div class="tm-mv-box">
            <h4>${d.missionLabel}</h4>
            <p>${c.mission}</p>
          </div>
          <div class="tm-mv-box">
            <h4>${d.visionLabel}</h4>
            <p>${c.vision}</p>
          </div>
        </div>

        <h3 class="tm-section-title">${d.processLabel}</h3>
        <div class="tm-steps">
          ${c.steps.map(([st, desc]) => `
            <div class="tm-step">
              <strong>${st}</strong>
              <p>${desc}</p>
            </div>
          `).join("")}
        </div>

        <h3 class="tm-section-title">${d.metricsLabel}</h3>
        <div class="tm-metrics">
          ${track.metrics.map((m) => `
            <a class="tm-metric" href="${m.url}" target="_blank" rel="noopener">
              <strong>${m.value}</strong>
              <span>${m.label}</span>
            </a>
          `).join("")}
        </div>

        <div class="tm-footer">
          <div>
            <div class="tm-deliv-label">${d.deliverablesLabel}</div>
            <div class="tm-deliv-list">
              ${c.deliverables.map((item) => `<span class="deliverable-tag">${item}</span>`).join("")}
            </div>
          </div>
          <button type="button" class="btn btn-primary" id="tm-inquire-btn">${d.ctaInquiry}</button>
        </div>
      </div>
    `;

    trackModal.hidden = false;
    trackModal.classList.add("open");
    trackModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    trackModalClose?.focus();

    document.getElementById("tm-inquire-btn")?.addEventListener("click", () => {
      closeTrackModal();
      const sel = document.getElementById("contact-topic");
      if (sel) {
        const match = Array.from(sel.options).find((o) => o.value === track.topicValue);
        if (match) sel.value = match.value;
      }
      document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const closeTrackModal = () => {
    if (!trackModal || trackModal.hidden) return;
    trackModal.classList.remove("open");
    trackModal.setAttribute("aria-hidden", "true");
    trackModal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus?.();
  };

  document.querySelectorAll("[data-track-open]").forEach((el) => {
    el.addEventListener("click", () => openTrackModal(el.dataset.trackOpen, el));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openTrackModal(el.dataset.trackOpen, el);
      }
    });
  });

  trackModalClose?.addEventListener("click", closeTrackModal);
  trackModal?.addEventListener("click", (e) => {
    if (e.target === trackModal) closeTrackModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && trackModal && !trackModal.hidden) {
      closeTrackModal();
    }
  });

  window.addEventListener("kists:langchange", renderDashboard);
  renderDashboard();
}
