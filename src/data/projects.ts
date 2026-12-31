export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  title_ar: string;
  overview: string;
  overview_ar: string;
  heroImg: string;
  gallery: string[];
  /** When set, the detail page shows these videos, auto-playing, above the image gallery. */
  videos?: string[];
  /** Wording of the profile page, where it differs from the list title. */
  profile?: { title: string; title_ar: string; edition: string; edition_ar: string };
}

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: "01",
    slug: "iec-360",
    profile: { title: "IEC Tujjar", title_ar: "معرض تجّار الدولي", edition: "3rd Edition – 2026", edition_ar: "النسخة الثالثة - 2026" },
    title: "IEC Tujjar Expo 2026",
    title_ar: "معرض تجّار الدولي 2026",
    overview:
      "Business Umbrella Company managed the organization and execution of the Traders International Exhibition, including booth design, stage setup, event management, operational services, and technical production.",
    overview_ar:
      "تولّت شركة مظلة الأعمال تنظيم وتنفيذ معرض تُجّار الدولي بما يشمل تصميم الأجنحة، وتجهيز المسارح، وإدارة الفعاليات والخدمات التشغيلية والإنتاج الفني",
    heroImg: "/images/projects/iec-360.jpg",
    gallery: ["/images/projects/iec-360-1.jpg", "/images/projects/iec-360-2.jpg", "/images/projects/iec-360-3.jpg"],
    videos: ["/videos/B-web.mp4", "/videos/BU-2-web.mp4"],
  },
  {
    id: "02",
    slug: "riyadh-season-sponsors-ceremony",
    title: "Riyadh Season Sponsors Ceremony – VIA Riyadh",
    title_ar: "حفل رعاة موسم الرياض – فيا الرياض",
    overview:
      "Business Umbrella managed the full organization and execution of the fifth and sixth editions of the Riyadh Season Sponsors Ceremony in 2024 and 2025, attended by royal dignitaries and public and private sector leaders.",
    overview_ar:
      "تولّت مظلة الأعمال التنظيم والتنفيذ المتكامل لحفل رعاة موسم الرياض في نسختيه الخامسة والسادسة لعامي 2024 و2025، بحضور أصحاب السمو والمعالي وقيادات القطاعين الحكومي والخاص",
    heroImg: "/images/projects/riyadh-season-sponsors-ceremony-1.jpg",
    gallery: ["/images/projects/riyadh-season-sponsors-ceremony.jpg", "/images/projects/riyadh-season-sponsors-ceremony-2.jpg"],
  },
  {
    id: "03",
    slug: "princess-nourah-graduates-forum",
    title: "Princess Nourah University Graduates Forum 2025",
    title_ar: "ملتقى الخريجات بجامعة الأميرة نورة 2025",
    overview:
      "Business Umbrella participated in Princess Nourah University’s Graduates Forum, showcasing its services and offering employment and training opportunities for graduates.",
    overview_ar:
      "شاركت مظلة الأعمال في ملتقى الخريجات بجامعة الأميرة نورة، حيث استعرضت خدماتها وقدّمت مجموعة من الفرص الوظيفية والتدريبية المخصصة للخريجات",
    heroImg: "/images/projects/princess-nourah-graduates-forum.jpg",
    gallery: ["/images/projects/princess-nourah-graduates-forum-1.jpg"],
  },
  {
    id: "04",
    slug: "chess-championship",
    title: "King Salman World Chess Championships",
    title_ar: "بطولة كأس الملك سلمان للشطرنج",
    overview:
      "Our team managed the venue setup and event operations, providing gifts, awards, printed materials, lighting, sound systems, and experienced event organizers to ensure a successful tournament.",
    overview_ar:
      "تولّى فريقنا تجهيز الموقع وإدارته مع توفير الهدايا والجوائز والمطبوعات، إلى جانب أنظمة الإضاءة والصوت ومنظمين محترفين لضمان نجاح البطولة",
    heroImg: "/images/projects/chess-championship.jpg",
    gallery: ["/images/projects/chess-championship-1.jpg", "/images/projects/chess-championship-2.jpg"],
  },
  {
    id: "05",
    slug: "ksu-dentistry-ceremony",
    title: "King Saud University College of Dentistry Ceremony & Research Exhibition",
    title_ar: "حفل كلية طب الأسنان بجامعة الملك سعود والمعرض البحثي المصاحب",
    overview:
      "Business Umbrella managed the full organization and execution of the ceremony and accompanying scientific research exhibition, attended by university leaders, researchers, and students.",
    overview_ar:
      "تولّت مظلة الأعمال التنظيم والتنفيذ المتكامل للحفل وتجهيز المعرض المصاحب لعرض الأبحاث العلمية، بحضور قيادات الجامعة والباحثين والطلبة",
    heroImg: "/images/projects/ksu-dentistry-ceremony.jpg",
    gallery: ["/images/projects/ksu-dentistry-ceremony-1.jpg", "/images/projects/ksu-dentistry-ceremony-2.jpg"],
  },
  {
    id: "06",
    slug: "hajj-hackathon",
    title: "Hajj Hackathon",
    title_ar: "هاكاثون الحج",
    overview:
      "Over nine days, our team of 850 organizers managed participant reception, accommodation, hotel and venue coordination, 24-hour transportation, and Umrah arrangements.",
    overview_ar:
      "على مدار تسعة أيام، تولّى فريقنا المكوّن من 850 منظمًا استقبال المشاركين وإدارة الإقامة والفندق والقاعة، مع توفير المواصلات على مدار الساعة وتنظيم رحلات العمرة",
    heroImg: "/images/projects/hajj-hackathon.jpg",
    gallery: ["/images/projects/hajj-hackathon-1.jpg", "/images/projects/hajj-hackathon-2.jpg"],
  },
  {
    id: "07",
    slug: "sap",
    title: "SAP",
    title_ar: "SAP",
    overview:
      "The seminar was organized and managed across multiple cities, with our services covering venue arrangements, permits, promotional designs and printing, registration, guest reception, promotional gifts, and post-event reporting.",
    overview_ar:
      "تم تنظيم وإدارة الندوة في عدة مدن بشكل متكامل، وشملت خدماتنا تأمين المواقع والتراخيص، وتجهيز التصاميم الدعائية والمطبوعات، وإدارة التسجيل والاستقبال، وتوفير الهدايا الدعائية، وإعداد تقارير ما بعد الندوة",
    heroImg: "/images/projects/sap.jpg",
    gallery: ["/images/projects/sap-1.jpg"],
  },
  {
    id: "08",
    slug: "iec-expo-2024",
    profile: { title: "International E-Commerce Expo", title_ar: "المعرض الدولي للتجارة", edition: "2nd Edition – 2024", edition_ar: "النسخة الثانية - 2024" },
    title: "International E-Commerce Expo 2024",
    title_ar: "المعرض الدولي للتجارة 2024",
    overview:
      "The exhibition brought together government entities and leading e-commerce companies, providing an ideal platform to showcase services and expand business networks.",
    overview_ar:
      "شهد المعرض مشاركة فعالة من الجهات الحكومية والشركات الكبرى في قطاع التجارة الإلكترونية، وكان فرصة مثالية للعديد من الجهات لعرض خدماتها وتوسيع شبكاتها التجارية",
    heroImg: "/images/projects/iec-expo-2024.jpg",
    gallery: ["/images/projects/iec-expo-2024-1.jpg", "/images/projects/iec-expo-2024-2.jpg"],
  },
  {
    id: "09",
    slug: "suse-experts-days",
    title: "SUSE Expert Days",
    title_ar: "أيام الخبراء",
    overview:
      "We managed the conference from start to finish, including venue arrangements, design, permits, registration, guest reception, promotional gifts, and post-event reports.",
    overview_ar:
      "تولّينا تجهيز وإدارة المؤتمر بالكامل، بدءًا من تأمين الموقع والتصاميم والتراخيص، وصولاً إلى التسجيل والترحيب والهدايا الدعائية وتقارير ما بعد المؤتمر",
    heroImg: "/images/projects/suse-experts-days.jpg",
    gallery: ["/images/projects/suse-experts-days-1.jpg"],
  },
  {
    id: "10",
    slug: "anime-key",
    title: "AnimeKey Expo",
    title_ar: "أنمي كي إكسبو",
    overview:
      "We have executed and operated the AnimeKey Expo, developing detailed plans and timelines to ensure the successful execution and operation of this distinguished event.",
    overview_ar:
      "عمل فريقنا بجدية مع فريق أنمي كي منذ البداية للوصول إلى نجاح هذه الفعالية المميزة، ووضعنا خططًا دقيقة وجداول زمنية محكمة لكل مرحلة من مراحل المشروع، من التصميم والتنفيذ حتى تنظيم الفعالية وتشغيلها بنجاح",
    heroImg: "/images/projects/anime-key.jpg",
    gallery: ["/images/projects/anime-key-1.jpg", "/images/projects/anime-key-2.jpg"],
  },
  {
    id: "11",
    slug: "mada",
    title: "Mada",
    title_ar: "مدى",
    overview:
      "We delivered multiple pavilions across Riyadh Season, bringing our clients’ visions and goals to life. We handled their manufacturing and setup, including staffing, promotional gifts, and interactive games.",
    overview_ar:
      "نفّذنا أجنحة متعددة خلال موسم الرياض بما يحقق رؤية عملائنا وأهدافهم وتولّينا تصنيعها وتجهيزها، وتوفير الموظفين والهدايا الترويجية والألعاب التفاعلية",
    heroImg: "/images/projects/mada.jpg",
    gallery: ["/images/projects/mada-1.jpg"],
  },
  {
    id: "12",
    slug: "otr-elkalam",
    title: "Otr Elkalam Competition",
    title_ar: "مسابقة عطر الكلام",
    overview:
      "Business Umbrella contributed to organizing the international Quran recitation and call-to-prayer competition, providing integrated operational and logistical solutions.",
    overview_ar:
      "ساهمت مظلة الأعمال في تنظيم مسابقة عطر الكلام العالمية لتلاوة القرآن الكريم ورفع الأذان، من خلال تقديم الحلول التشغيلية واللوجستية المتكاملة للفعالية",
    heroImg: "/images/projects/otr-elkalam.jpg",
    gallery: ["/images/projects/otr-elkalam-1.jpg", "/images/projects/otr-elkalam-2.jpg"],
  },
  {
    id: "13",
    slug: "world-nomad-games",
    title: "World Nomad Games",
    title_ar: "ألعاب وورلد نوماد",
    overview:
      "It is one of the world’s largest events, bringing together participants from 75 countries to compete in traditional and folkloric sports. Our services included airport reception, transportation, hotel management, and logistical coordination.",
    overview_ar:
      "يُعد من أكبر الأحداث العالمية، بمشاركة متنافسين من 75 دولة للتنافس في الرياضات التراثية والفلكلورية، وشملت خدماتنا استقبال المشاركين في المطار، وتوفير النقل وإدارة الفندق، والتنسيق اللوجستي",
    heroImg: "/images/projects/world-nomad-games.jpg",
    gallery: ["/images/projects/world-nomad-games-1.jpg"],
  },
  {
    id: "14",
    slug: "thiqah",
    title: "THIQAH Company Event",
    title_ar: "حفل شركة ثقة",
    overview:
      "Business Umbrella organized the agreement signing ceremony for Trust Business Development Company, coordinating event details, welcoming partners and participating representatives, and delivering a seamless and well-organized event experience.",
    overview_ar:
      "نظّمت شركة مظلة الأعمال حفل توقيع اتفاقيات شركة ثقة لتطوير الأعمال، مع تنسيق تفاصيل الحفل واستقبال الشركاء وممثلي الجهات المشاركة، وتوفير تجربة تنظيمية متكاملة تليق بالمناسبة",
    heroImg: "/images/projects/thiqah.jpg",
    gallery: ["/images/projects/thiqah-1.jpg", "/images/projects/thiqah-2.jpg"],
  },
  {
    id: "15",
    slug: "iec-expo-2022",
    profile: { title: "International E-Commerce Expo", title_ar: "المعرض الدولي للتجارة", edition: "1st Edition – 2022", edition_ar: "النسخة الأولى - 2022" },
    title: "International E-Commerce Expo 2022",
    title_ar: "المعرض الدولي للتجارة 2022",
    overview:
      "A platform that brings together companies and entrepreneurs from diverse sectors that support e-commerce, offering opportunities for training and business networking.",
    overview_ar:
      "منصة تجمع الشركات ورواد الأعمال، بمشاركة قطاعات متنوعة داعمة للتجارة الإلكترونية، وتوفر فرصًا للتدريب وبناء العلاقات التجارية",
    heroImg: "/images/projects/iec-expo-2022.jpg",
    gallery: ["/images/projects/iec-expo-2022-1.jpg", "/images/projects/iec-expo-2022-2.jpg"],
  },
  {
    id: "16",
    slug: "dental-society-kafd",
    title: "Dental Society Ceremony – KAFD",
    title_ar: "حفل جمعية طب الأسنان – كافد",
    overview:
      "Business Umbrella contributed to delivering the Dental Society ceremony at KAFD, bringing together dental professionals for a dinner accompanied by live oud music overlooking KAFD’s towers.",
    overview_ar:
      "شاركت مظلة الأعمال في تنفيذ حفل جمعية طب الأسنان بمركز الملك عبدالله المالي، الذي جمع متخصصي القطاع وتضمّن مأدبة عشاء على أنغام العود وسط إطلالة على أبراج كافد",
    heroImg: "/images/projects/dental-society-kafd.jpg",
    gallery: ["/images/projects/dental-society-kafd-1.jpg", "/images/projects/dental-society-kafd-2.jpg"],
  },
  {
    id: "17",
    slug: "rice-bull-riding-co",
    title: "Professional Bull Riders",
    title_ar: "محترفو ركوب الثيران",
    overview:
      "As part of the King Abdulaziz Camel Festival, we welcomed competitors participating in the Rice Bull Riding Co horse and bull riding event, deploying a skilled Saudi team at arrival halls to ensure a smooth and enjoyable experience.",
    overview_ar:
      "كجزء من مهرجان الملك عبدالعزيز للإبل شهدنا في حدث ركوب الخيل والثيران «رايس بول» الترحيب بالمتنافسين عند وصولهم، من خلال وضع فريق من الشباب السعوديين المتمكنين في صالات الوصول لضمان تجربة سلسة وممتعة",
    heroImg: "/images/projects/rice-bull-riding-co.jpg",
    gallery: ["/images/projects/rice-bull-riding-co-1.jpg", "/images/projects/rice-bull-riding-co-2.jpg"],
  },
  {
    id: "18",
    slug: "founding-day-brooke-house",
    title: "Founding Day Celebration – Brooke House College Riyadh",
    title_ar: "حفل يوم التأسيس – مدرسة بروك هاوس العالمية",
    overview:
      "Business Umbrella contributed to delivering the Founding Day Celebration at Brooke House College Riyadh, showcasing Saudi history and cultural heritage within a multicultural school environment.",
    overview_ar:
      "شاركت مظلة الأعمال في تنفيذ احتفال يوم التأسيس بمدرسة بروك هاوس العالمية بالرياض للتعريف بتاريخ المملكة وتراثها ضمن بيئة مدرسية متعددة الثقافات",
    heroImg: "/images/projects/founding-day-brooke-house.jpg",
    gallery: ["/images/projects/founding-day-brooke-house-1.jpg", "/images/projects/founding-day-brooke-house-2.jpg"],
  },
  {
    id: "19",
    slug: "italian-super-cup",
    title: "Supercoppa Italiana",
    title_ar: "كأس السوبر الإيطالي",
    overview:
      "We provided airport reception, transportation, accommodation, and welcoming services for international fans attending the Italian Super Cup final between AC Milan and Juventus.",
    overview_ar:
      "أُقيمت مباراة كأس السوبر الإيطالي بين ميلان ويوفنتوس بالتعاون مع الاتحاد الإيطالي لكرة القدم، حيث قدمنا خدمات استقبال وترحيب بالمطار والنقل والمواصلات، والسكن، واستقبال المشجعين الدوليين لحضور المباراة النهائية",
    heroImg: "/images/projects/italian-super-cup.jpg",
    gallery: ["/images/projects/italian-super-cup-1.jpg", "/images/projects/italian-super-cup-2.jpg"],
  },
  {
    id: "20",
    slug: "camel-club",
    title: "Camel Club",
    title_ar: "نادي الإبل",
    overview:
      "It was one of the events held under the King Abdulaziz Camel Festival, where our team welcomed guests at the airport, assisted them upon arrival, and arranged their transportation to their respective destinations.",
    overview_ar:
      "يُعد من الفعاليات التي أقيمت تحت مظلة مهرجان الملك عبدالعزيز للإبل، حيث قام فريقنا بالترحيب بالضيوف ومساعدتهم في المطار، بالإضافة إلى ترتيب تنقلاتهم إلى وجهاتهم الخاصة",
    heroImg: "/images/projects/camel-club-2.jpg",
    gallery: ["/images/projects/camel-club.jpg", "/images/projects/camel-club-1.jpg"],
  },
  {
    id: "21",
    slug: "sata-liwan",
    title: "Liwan of Translation Ceremony",
    title_ar: "حفل جمعية ليوان الترجمة",
    overview:
      "We organized the “Liwan Translation” event for the Translation Association, providing guest reception and transportation, stage setup, lighting, sound systems, hospitality, dinner with live oud music, and guest gifts.",
    overview_ar:
      "تم تنظيم فعالية «ليوان الترجمة» لجمعية الترجمة، شملت استقبال الضيوف ونقلهم، وتجهيز المسرح والأنظمة الصوتية والإضاءة وتوفير الضيافة والعشاء مع العزف الحي، واختُتمت بتوزيع الهدايا على الحضور",
    heroImg: "/images/projects/sata-liwan.jpg",
    gallery: ["/images/projects/sata-liwan-1.jpg", "/images/projects/sata-liwan-2.jpg"],
  },
  {
    id: "22",
    slug: "riyadh-season",
    title: "Riyadh Season",
    title_ar: "موسم الرياض",
    overview:
      "We provided commercial and logistical support to over 4,000 Riyadh Season guests from around the world, ensuring seamless and unforgettable experiences in Saudi Arabia.",
    overview_ar:
      "قدمت شركتنا الدعم التجاري واللوجستي لجميع ضيوف موسم الرياض، الذين بلغ عددهم أكثر من 4,000 مشارك من جميع أنحاء العالم، لتحقيق تجارب سلسة لا تُنسى لضيوف المملكة.",
    heroImg: "/images/projects/riyadh-season.jpg",
    gallery: ["/images/projects/riyadh-season-1.jpg", "/images/projects/riyadh-season-2.jpg"],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS_DATA.find((p) => p.slug === slug);
}
