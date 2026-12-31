export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  title_ar: string;
  overview: string;
  overview_ar: string;
  features: string[];
  features_ar: string[];
  images: string[]; // same order as features
}

export const SERVICES_DATA: ServiceData[] = [
  {
    id: "01",
    slug: "event-management",
    title: "Event Management",
    title_ar: "إدارة الفعاليات",
    overview:
      "From planning to delivery, we manage exhibitions, conferences and seminars, and coordinate programs, exhibitors and speakers.",
    overview_ar:
      "من التخطيط حتى التنفيذ، ندير المعارض والمؤتمرات والندوات، وننسق البرامج والعارضين والمتحدثين.",
    features: [
      "Program, Exhibitor & Speaker Coordination",
      "Exhibitions, Conferences & Seminars",
      "Event Planning & Management",
    ],
    features_ar: [
      "تنسيق البرامج والعارضين والمتحدثين",
      "تنظيم المعارض والمؤتمرات والندوات",
      "تخطيط وإدارة الفعاليات",
    ],
    images: [
      "/images/services/event-management-1.jpg",
      "/images/services/event-management-2.jpg",
      "/images/services/event-management-3.jpg",
    ],
  },
  {
    id: "02",
    slug: "promotion-corporate-events",
    title: "Promotion & Corporate Events",
    title_ar: "الترويج وفعاليات الشركات",
    overview:
      "Corporate events, meetings and awards, backed by partnership management and promotional campaigns.",
    overview_ar:
      "فعاليات الشركات واللقاءات والتكريم، مدعومة بإدارة الشراكات والحملات الترويجية.",
    features: [
      "Corporate Events, Meetings & Awards",
      "Partnerships & Sponsorships (Management)",
      "Marketing & Promotional Campaigns",
    ],
    features_ar: [
      "فعاليات الشركات واللقاءات والتكريم",
      "إدارة الشراكات والرعايات",
      "التسويق والحملات الترويجية",
    ],
    images: [
      "/images/services/promotion-corporate-events-1.jpg",
      "/images/services/promotion-corporate-events-2.jpg",
      "/images/services/promotion-corporate-events-3.jpg",
    ],
  },
  {
    id: "03",
    slug: "experiences-occasions",
    title: "Experiences & Occasions",
    title_ar: "التجارب والمناسبات",
    overview:
      "Private events, entertainment, and cultural and seasonal celebrations.",
    overview_ar:
      "المناسبات الخاصة والعروض الترفيهية والفعاليات الثقافية والموسمية.",
    features: [
      "Weddings & Private Events",
      "Entertainment & Performances",
      "Cultural, Heritage & Seasonal Events",
    ],
    features_ar: [
      "حفلات الزفاف والمناسبات الخاصة",
      "الترفيه والعروض الفنية",
      "الفعاليات الثقافية والتراثية والموسمية",
    ],
    images: [
      "/images/services/experiences-occasions-1.jpg",
      "/images/services/experiences-occasions-2.jpg",
      "/images/services/experiences-occasions-3.jpg",
    ],
  },
  {
    id: "04",
    slug: "experience-identity-design",
    title: "Experience & Identity Design",
    title_ar: "تصميم التجارب والهوية",
    overview:
      "We design visitor experiences, creative concepts, visual identities and team-building activities.",
    overview_ar:
      "نصمم تجربة الزائر والأفكار الإبداعية والهويات البصرية وأنشطة بناء فرق العمل.",
    features: [
      "Visitor Experience Design",
      "Creative Concepts & Visual Identities",
      "Team-Building Activities",
    ],
    features_ar: [
      "تصميم تجربة الزائر",
      "الأفكار الإبداعية والهويات البصرية",
      "أنشطة بناء فرق العمل",
    ],
    images: [
      "/images/services/experience-identity-design-1.jpg",
      "/images/services/experience-identity-design-2.jpg",
      "/images/services/experience-identity-design-3.jpg",
    ],
  },
  {
    id: "05",
    slug: "design-booth-fabrication",
    title: "Design & Booth Fabrication",
    title_ar: "التصميم وتصنيع الأجنحة",
    overview:
      "2D and 3D design, print and signage, and exhibition booths built and installed.",
    overview_ar:
      "تصميم ثنائي وثلاثي الأبعاد، ومطبوعات ولوحات، وأجنحة معارض نصنعها ونركبها.",
    features: [
      "Exhibition Stand & Booth Fabrication and Installation",
      "Print, Invitation & Signage Design",
      "2D & 3D Design",
    ],
    features_ar: [
      "تصنيع وتركيب الأجنحة والمساحات",
      "تصميم المطبوعات والدعوات واللوحات",
      "التصميم ثنائي وثلاثي الأبعاد",
    ],
    images: [
      "/images/services/design-booth-fabrication-1.jpg",
      "/images/services/design-booth-fabrication-2.jpg",
      "/images/services/design-booth-fabrication-3.jpg",
    ],
  },
  {
    id: "06",
    slug: "fabrication-execution",
    title: "Fabrication & Execution",
    title_ar: "التصنيع والتنفيذ",
    overview:
      "Stages, gates, temporary structures, and technical production with sound, lighting and screens.",
    overview_ar:
      "مسارح وبوابات وهياكل مؤقتة، وإنتاج تقني بالصوت والإضاءة والشاشات.",
    features: [
      "Technical Production & AV Solutions",
      "Entrance Gates & Temporary Structures",
      "Stages, Platforms, & decorations designing & Fabrication",
    ],
    features_ar: [
      "الإنتاج التقني والصوت والإضاءة والشاشات",
      "تنفيذ البوابات والهياكل المؤقتة",
      "تصنيع المسارح والمنصات والديكور",
    ],
    images: [
      "/images/services/fabrication-execution-1.jpg",
      "/images/services/fabrication-execution-2.jpg",
      "/images/services/fabrication-execution-3.jpg",
    ],
  },
  {
    id: "07",
    slug: "setup-onsite-operations",
    title: "Setup & On-Site Operations",
    title_ar: "التجهيز والتشغيل الميداني",
    overview:
      "Logistics, staffing, registration, hospitality and crowd safety on the ground.",
    overview_ar:
      "الخدمات اللوجستية وفرق العمل والتسجيل والضيافة وسلامة الحشود في الموقع.",
    features: [
      "Registration, Hospitality, Crowd Management & Safety",
      "Staffing and Operations Management",
      "Logistics & Venue setup services",
    ],
    features_ar: [
      "التسجيل والضيافة وإدارة الحشود والسلامة",
      "إدارة فرق العمل والتشغيل",
      "الخدمات اللوجستية وتجهيز المواقع",
    ],
    images: [
      "/images/services/setup-onsite-operations-1.jpg",
      "/images/services/setup-onsite-operations-2.jpg",
      "/images/services/setup-onsite-operations-3.jpg",
    ],
  },
  {
    id: "08",
    slug: "documentation-reporting",
    title: "Documentation & Reporting",
    title_ar: "التوثيق والتقارير",
    overview:
      "Photography, video production and reports that measure performance and impact.",
    overview_ar:
      "تصوير فوتوغرافي وإنتاج مرئي وتقارير تقيس الأداء والأثر.",
    features: [
      "Performance Reports & Impact Measurement",
      "Video Production",
      "Photography",
    ],
    features_ar: [
      "تقارير الأداء وقياس الأثر",
      "تصوير وإنتاج الفيديو",
      "التصوير الفوتوغرافي",
    ],
    images: [
      "/images/services/documentation-reporting-1.jpg",
      "/images/services/documentation-reporting-2.jpg",
      "/images/services/documentation-reporting-3.jpg",
    ],
  },
  {
    id: "09",
    slug: "promotional-gifts",
    title: "Promotional Gifts",
    title_ar: "الهدايا الدعائية",
    overview:
      "Corporate, exhibition and VIP gifts with branded packaging.",
    overview_ar:
      "هدايا الشركات والمعارض وكبار الشخصيات مع تغليف يحمل علامتكم.",
    features: [
      "Branded Gifts & Packaging",
      "Participant Kits & VIP Gifts",
      "Corporate & Exhibition Gifts",
    ],
    features_ar: [
      "تخصيص الهدايا والتغليف",
      "حقائب المشاركين وهدايا كبار الضيوف",
      "هدايا الشركات والمعارض",
    ],
    images: [
      "/images/services/promotional-gifts-1.jpg",
      "/images/services/promotional-gifts-2.jpg",
      "/images/services/promotional-gifts-3.jpg",
    ],
  },
  {
    id: "10",
    slug: "weddings",
    title: "Weddings",
    title_ar: "حفلات الزفاف",
    overview:
      "We plan, design and deliver weddings that reflect each couple’s style and suit the venue and guest count.",
    overview_ar:
      "نخطّط لحفلات الزفاف ونصمّمها وننفّذها بما يعكس ذوق العروسين، ويراعي طبيعة المكان وعدد الضيوف.",
    features: [
      "Planning & Vendor Management",
      "Design of Visual Identity & Decorations",
      "Photography & On-Site Coordination",
    ],
    features_ar: [
      "التخطيط وإدارة الموردين",
      "تصميم الهوية والديكور",
      "التصوير والإشراف يوم الحفل",
    ],
    images: [
      "/images/weddings/stage.jpg",
      "/images/weddings/3.jpg",
    ],
  },
];
