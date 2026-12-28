export type Lang = "en" | "fa";
export type Application = "facade" | "interior" | "flooring" | "outdoor";
export type ColorFamily = "ivory" | "grey" | "sand" | "white" | "green" | "copper" | "black" | "rose";
export type Finish = "honed" | "polished" | "flamed" | "sandblasted" | "leathered" | "natural";
export type Localized = Record<Lang, string>;
const L = (en: string, fa: string): Localized => ({ en, fa });

export interface Product {
  id: string; slug: string; name: Localized; stone: Localized; color: ColorFamily; finish: Finish;
  tone: Localized; description: Localized; longDescription: Localized; applications: Application[];
  palette: [string, string, string]; variant: number; featured?: boolean;
  origin: Localized; formats: Localized; thickness: Localized; absorption: string; slip: Localized; maintenance: Localized;
}
export interface Project {
  slug: string; title: Localized; location: Localized; sector: Localized; year: string; stoneSlugs: string[];
  summary: Localized; challenge: Localized; solution: Localized; outcome: Localized;
  metrics: { value: string; label: Localized }[]; palette: [string, string, string]; variant: number;
}
export interface Article {
  slug: string; category: Localized; title: Localized; excerpt: Localized; body: Localized[]; minutes: number; date: Localized;
  palette: [string, string, string]; variant: number;
}

export const labels = {
  applications: {
    facade: L("Facade", "نما"), interior: L("Interior", "فضای داخلی"),
    flooring: L("Flooring", "کف‌سازی"), outdoor: L("Outdoor", "محوطه"),
  } satisfies Record<Application, Localized>,
  colors: {
    ivory: L("Ivory", "عاجی"), grey: L("Grey", "خاکستری"), sand: L("Sand", "شنی"), white: L("White", "سفید"),
    green: L("Green", "سبز"), copper: L("Copper", "مسی"), black: L("Black", "مشکی"), rose: L("Rose", "رز"),
  } satisfies Record<ColorFamily, Localized>,
  finishes: {
    honed: L("Honed", "مات صیقلی"), polished: L("Polished", "صیقلی"), flamed: L("Flamed", "فلیم‌شده"),
    sandblasted: L("Sandblasted", "سندبلاست"), leathered: L("Leathered", "چرمی"), natural: L("Natural cleft", "شکاف طبیعی"),
  } satisfies Record<Finish, Localized>,
};

export const copy = {
  en: {
    brand: "ARMAN STONE", brandSub: "Architectural surfaces", sample: "Portfolio sample · Fictional brand",
    nav: { home: "Home", collections: "Collections", applications: "Applications", projects: "Projects", journal: "Journal", about: "About", contact: "Contact" },
    basket: "Sample basket", basketEmpty: "Your sample basket is empty.", basketHint: "Add stones while browsing and request physical samples in one enquiry.",
    addSample: "Add sample", added: "Added", remove: "Remove", requestSamples: "Request samples", close: "Close",
    heroEyebrow: "Natural stone, composed with restraint", heroTitle: "Surfaces that give architecture its quiet gravity.",
    heroText: "Arman Stone is a fictional architectural stone brand created for this portfolio sample. Explore a substantial bilingual catalogue for facades, interiors, floors, and outdoor spaces.",
    explore: "Explore collections", consult: "Request a quote", featured: "Featured stones", featuredText: "A shortlist of expressive surfaces for contemporary architecture.",
    viewAll: "View all collections", storyEyebrow: "The brand story", storyTitle: "From quarry geometry to architectural rhythm.",
    storyText: "The concept pairs the permanence of natural stone with a precise digital catalogue: application-led discovery, comparable specifications, project stories, and a sample-request workflow for architects and builders.",
    principles: [["Material honesty", "Veining, texture, and tonal variation are character—not defects."], ["Measured detail", "Finish, format, absorption, and maintenance are visible before enquiry."], ["Bilingual by design", "Every view mirrors between English LTR and Persian RTL."]],
    applicationsTitle: "Start with the surface you are designing.", applicationsText: "Browse by architectural application, then refine by colour, finish, and specification.",
    projectsTitle: "Stone in architectural context.", projectsText: "Concept case studies showing material choices, constraints, and outcomes.",
    journalTitle: "Notes for architects and builders.", readMore: "Read article", minRead: "min read",
    ctaTitle: "Planning a facade, interior, or landscape?", ctaText: "Build a sample basket or send a structured quote request with project type, area, and timeline.",
    collectionsTitle: "Collections", collectionsText: "Search and filter twelve fictional stones by application, colour family, and finish.",
    search: "Search stones, types, or tones…", allApplications: "All applications", allColors: "All colours", allFinishes: "All finishes",
    sort: "Sort", sortFeatured: "Featured", sortName: "Name A–Z", sortStone: "Stone type", results: "stones", clearFilters: "Clear filters",
    emptyTitle: "No stones match those filters.", emptyText: "Try a broader application, colour, or finish—or clear the search.",
    loading: "Loading collections…", viewDetails: "View details", specifications: "Specifications", related: "Related stones",
    applicationsLabel: "Applications", colour: "Colour family", finish: "Finish", stoneType: "Stone type", origin: "Concept origin",
    formats: "Formats", thickness: "Thickness", absorption: "Water absorption", slip: "Slip character", maintenance: "Maintenance",
    backCollections: "Back to collections", backProjects: "Back to projects", backJournal: "Back to journal",
    challenge: "Challenge", solution: "Material solution", outcome: "Outcome", materials: "Materials used", caseStudy: "Concept case study",
    aboutTitle: "A material library for considered architecture.", aboutText: "Arman Stone is fictional, but the website system is real sample work: content modelling, bilingual UX, catalogue discovery, sample requests, editorial publishing, and lead capture in one Next.js application.",
    processTitle: "From selection to specification", process: [["Discover", "Filter by application, colour, finish, and technical character."], ["Compare", "Open detailed specifications and related stones."], ["Sample", "Collect candidates in a sample basket."], ["Specify", "Send a structured quote request with area and timeline."]],
    timelineTitle: "Concept milestones", timeline: [["2016", "Material library concept founded for the sample narrative."], ["2019", "Application-led catalogue and specification model introduced."], ["2023", "Bilingual digital showroom and sample workflow designed."], ["2026", "Portfolio website rebuilt with Next.js and TypeScript."]],
    contactTitle: "Request a quote or samples.", contactText: "This demonstration validates your enquiry and shows a confirmation. It does not send or store personal data.",
    fields: { name: "Full name", email: "Work email", company: "Company / studio", type: "Project type", location: "Project location", area: "Approximate area (m²)", timeline: "Timeline", message: "Project details", consent: "I understand this is a portfolio demonstration and no data will be sent.", submit: "Send enquiry", types: ["Select a project type", "Facade", "Interior", "Flooring", "Outdoor / landscape", "Mixed-use development", "Other"], timelines: ["Select a timeline", "Immediate", "1–3 months", "3–6 months", "6+ months"] },
    errors: { name: "Please enter your name.", email: "Please enter a valid email address.", type: "Please select a project type.", area: "Enter a positive area.", timeline: "Please select a timeline.", message: "Please add at least 20 characters.", consent: "Please confirm the demonstration notice." },
    successTitle: "Enquiry validated", successText: "In production, this structured lead and sample basket would be sent to the sales team.", reference: "Demo reference", sendAnother: "Send another enquiry",
    newsletterTitle: "Material notes, monthly.", newsletterText: "New collections, specification guides, and project stories.", newsletterPlaceholder: "Work email", subscribe: "Subscribe", newsletterSuccess: "Subscribed in this demo.", newsletterError: "Enter a valid email address.",
    footer: "Arman Stone is fictional. This website is a portfolio sample by Alireza Torabi; brand, products, projects, and articles are illustrative.",
    selectedSamples: "Selected samples", noSamples: "No samples selected yet. You can still send a general quote request.",
  },
  fa: {
    brand: "سنگ آرمان", brandSub: "سطوح معماری", sample: "نمونه‌کار · برند ساختگی",
    nav: { home: "خانه", collections: "کالکشن‌ها", applications: "کاربردها", projects: "پروژه‌ها", journal: "مجله", about: "درباره ما", contact: "تماس" },
    basket: "سبد نمونه", basketEmpty: "سبد نمونه شما خالی است.", basketHint: "هنگام مرور سنگ‌ها را اضافه کنید و نمونه فیزیکی را در یک درخواست بخواهید.",
    addSample: "افزودن نمونه", added: "اضافه شد", remove: "حذف", requestSamples: "درخواست نمونه‌ها", close: "بستن",
    heroEyebrow: "سنگ طبیعی، با ترکیبی مینیمال و سنجیده", heroTitle: "سطح‌هایی که به معماری، وقار و ماندگاری می‌دهند.",
    heroText: "«سنگ آرمان» برندی ساختگی برای این نمونه‌کار است. کاتالوگی کامل و دوزبانه برای نما، فضای داخلی، کف و محوطه را ببینید.",
    explore: "مشاهده کالکشن‌ها", consult: "درخواست استعلام", featured: "سنگ‌های منتخب", featuredText: "گزیده‌ای از سطح‌های شاخص برای معماری معاصر.",
    viewAll: "مشاهده همه کالکشن‌ها", storyEyebrow: "داستان برند", storyTitle: "از هندسه معدن تا ریتم معماری.",
    storyText: "این کانسپت ماندگاری سنگ طبیعی را با کاتالوگی دقیق همراه می‌کند: جست‌وجو بر اساس کاربرد، مشخصات قابل مقایسه، داستان پروژه‌ها و گردش‌کار درخواست نمونه برای معماران و سازندگان.",
    principles: [["صداقت متریال", "رگه، بافت و تغییر تن رنگ، شخصیت سنگ‌اند؛ نه نقص آن."], ["جزئیات سنجیده", "پرداخت، ابعاد، جذب آب و نگهداری پیش از درخواست دیده می‌شود."], ["دوزبانه از پایه", "همه نماها میان انگلیسی چپ‌چین و فارسی راست‌چین جابه‌جا می‌شوند."]],
    applicationsTitle: "از سطحی که طراحی می‌کنید شروع کنید.", applicationsText: "بر اساس کاربرد معماری مرور کنید و سپس رنگ، پرداخت و مشخصات را دقیق‌تر کنید.",
    projectsTitle: "سنگ در بستر معماری.", projectsText: "مطالعات موردی کانسپتی درباره انتخاب متریال، محدودیت‌ها و نتیجه.",
    journalTitle: "یادداشت‌هایی برای معماران و سازندگان.", readMore: "خواندن مقاله", minRead: "دقیقه مطالعه",
    ctaTitle: "برای نما، فضای داخلی یا محوطه برنامه‌ریزی می‌کنید؟", ctaText: "سبد نمونه بسازید یا درخواست استعلام ساخت‌یافته با نوع پروژه، متراژ و زمان‌بندی ارسال کنید.",
    collectionsTitle: "کالکشن‌ها", collectionsText: "دوازده سنگ ساختگی را بر اساس کاربرد، خانواده رنگ و پرداخت جست‌وجو و فیلتر کنید.",
    search: "جست‌وجوی سنگ، نوع یا تن رنگ…", allApplications: "همه کاربردها", allColors: "همه رنگ‌ها", allFinishes: "همه پرداخت‌ها",
    sort: "مرتب‌سازی", sortFeatured: "منتخب", sortName: "نام الفبا", sortStone: "نوع سنگ", results: "سنگ", clearFilters: "حذف فیلترها",
    emptyTitle: "سنگی با این فیلترها پیدا نشد.", emptyText: "کاربرد، رنگ یا پرداخت گسترده‌تری انتخاب کنید یا جست‌وجو را پاک کنید.",
    loading: "در حال بارگذاری کالکشن‌ها…", viewDetails: "مشاهده جزئیات", specifications: "مشخصات فنی", related: "سنگ‌های مرتبط",
    applicationsLabel: "کاربردها", colour: "خانواده رنگ", finish: "پرداخت", stoneType: "نوع سنگ", origin: "خاستگاه کانسپت",
    formats: "ابعاد و قالب‌ها", thickness: "ضخامت", absorption: "جذب آب", slip: "رفتار لغزشی", maintenance: "نگهداری",
    backCollections: "بازگشت به کالکشن‌ها", backProjects: "بازگشت به پروژه‌ها", backJournal: "بازگشت به مجله",
    challenge: "چالش", solution: "راه‌حل متریال", outcome: "نتیجه", materials: "متریال‌های استفاده‌شده", caseStudy: "مطالعه موردی کانسپتی",
    aboutTitle: "کتابخانه متریال برای معماری سنجیده.", aboutText: "برند سنگ آرمان ساختگی است، اما سیستم وب‌سایت نمونه‌کاری واقعی است: مدل‌سازی محتوا، تجربه کاربری دوزبانه، کشف کاتالوگ، درخواست نمونه، انتشار مقاله و جذب سرنخ در یک اپلیکیشن Next.js.",
    processTitle: "از انتخاب تا مشخصات فنی", process: [["کشف", "بر اساس کاربرد، رنگ، پرداخت و ویژگی فنی فیلتر کنید."], ["مقایسه", "مشخصات کامل و سنگ‌های مرتبط را ببینید."], ["نمونه", "گزینه‌ها را در سبد نمونه جمع کنید."], ["مشخصات", "درخواست استعلام با متراژ و زمان‌بندی ارسال کنید."]],
    timelineTitle: "نقاط عطف کانسپت", timeline: [["۲۰۱۶", "شکل‌گیری ایده کتابخانه متریال در روایت نمونه."], ["۲۰۱۹", "معرفی کاتالوگ کاربردمحور و مدل مشخصات فنی."], ["۲۰۲۳", "طراحی نمایشگاه دیجیتال دوزبانه و گردش‌کار نمونه."], ["۲۰۲۶", "بازسازی وب‌سایت نمونه‌کار با Next.js و TypeScript."]],
    contactTitle: "درخواست استعلام یا نمونه.", contactText: "این نسخه نمایشی درخواست را اعتبارسنجی و تأیید را نمایش می‌دهد و داده‌ای ارسال یا ذخیره نمی‌کند.",
    fields: { name: "نام و نام خانوادگی", email: "ایمیل کاری", company: "شرکت / استودیو", type: "نوع پروژه", location: "موقعیت پروژه", area: "متراژ تقریبی (مترمربع)", timeline: "زمان‌بندی", message: "جزئیات پروژه", consent: "می‌دانم این نسخه نمایشی نمونه‌کار است و داده‌ای ارسال نمی‌شود.", submit: "ارسال درخواست", types: ["نوع پروژه را انتخاب کنید", "نما", "فضای داخلی", "کف‌سازی", "محوطه و فضای باز", "توسعه چندمنظوره", "سایر"], timelines: ["زمان‌بندی را انتخاب کنید", "فوری", "۱ تا ۳ ماه", "۳ تا ۶ ماه", "بیش از ۶ ماه"] },
    errors: { name: "نام خود را وارد کنید.", email: "ایمیل معتبر وارد کنید.", type: "نوع پروژه را انتخاب کنید.", area: "متراژ مثبت وارد کنید.", timeline: "زمان‌بندی را انتخاب کنید.", message: "دست‌کم ۲۰ نویسه بنویسید.", consent: "اطلاعیه نسخه نمایشی را تأیید کنید." },
    successTitle: "درخواست اعتبارسنجی شد", successText: "در نسخه واقعی، این سرنخ ساخت‌یافته و سبد نمونه برای تیم فروش ارسال می‌شد.", reference: "کد نمایشی", sendAnother: "ارسال درخواست دیگر",
    newsletterTitle: "یادداشت متریال، ماهانه.", newsletterText: "کالکشن‌های جدید، راهنمای مشخصات و داستان پروژه‌ها.", newsletterPlaceholder: "ایمیل کاری", subscribe: "عضویت", newsletterSuccess: "عضویت در این نسخه نمایشی ثبت شد.", newsletterError: "ایمیل معتبر وارد کنید.",
    footer: "برند «سنگ آرمان» ساختگی است. این وب‌سایت نمونه‌کار علیرضا ترابی است و برند، محصولات، پروژه‌ها و مقاله‌ها جنبه نمایشی دارند.",
    selectedSamples: "نمونه‌های انتخاب‌شده", noSamples: "هنوز نمونه‌ای انتخاب نشده است. همچنان می‌توانید درخواست استعلام عمومی ارسال کنید.",
  },
} as const;

type ProductSeed = [string, string, string, string, string, ColorFamily, Finish, string, string, Application[], [string, string, string], boolean?];
const productSeeds: ProductSeed[] = [
  ["ivory-vein", "Ivory Vein", "رگه عاجی", "Travertine", "تراورتن", "ivory", "honed", "Warm ivory", "عاجی گرم", ["facade", "interior"], ["#e8dcc8", "#c9b18c", "#f7f0e3"], true],
  ["graphite-line", "Graphite Line", "خط گرافیتی", "Granite", "گرانیت", "grey", "flamed", "Charcoal grey", "خاکستری ذغالی", ["flooring", "outdoor"], ["#3d4148", "#171a1f", "#767d88"], true],
  ["desert-arch", "Desert Arch", "طاق بیابانی", "Limestone", "سنگ آهکی", "sand", "sandblasted", "Sand beige", "بژ شنی", ["facade", "outdoor"], ["#d9bd93", "#a98255", "#f0dfc2"], true],
  ["pearl-mist", "Pearl Mist", "مه مرواریدی", "Marble", "مرمر", "white", "polished", "Pearl white", "سفید مرواریدی", ["interior", "flooring"], ["#f2eee7", "#cfc8bb", "#ffffff"], true],
  ["olive-strata", "Olive Strata", "لایه زیتونی", "Slate", "اسلیت", "green", "natural", "Olive grey", "خاکستری زیتونی", ["outdoor", "interior"], ["#68705f", "#343b31", "#a8ad9b"]],
  ["copper-ridge", "Copper Ridge", "خط‌الرأس مسی", "Quartzite", "کوارتزیت", "copper", "leathered", "Copper brown", "قهوه‌ای مسی", ["flooring", "interior"], ["#9a6547", "#5d3826", "#d2a37e"]],
  ["basalt-grid", "Basalt Grid", "شبکه بازالتی", "Basalt", "بازالت", "black", "flamed", "Deep black", "مشکی عمیق", ["facade", "flooring", "outdoor"], ["#2c2f33", "#101214", "#5c6268"]],
  ["rose-dune", "Rose Dune", "تپه رز", "Sandstone", "ماسه‌سنگ", "rose", "sandblasted", "Dusty rose", "رز خاکی", ["facade", "outdoor"], ["#d8b49f", "#a97861", "#f2ddcf"]],
  ["silver-cloud", "Silver Cloud", "ابر نقره‌ای", "Marble", "مرمر", "grey", "honed", "Silver grey", "خاکستری نقره‌ای", ["interior", "flooring"], ["#cfd2d1", "#8f9797", "#f4f5f3"]],
  ["amber-travertine", "Amber Court", "حیاط کهربایی", "Travertine", "تراورتن", "sand", "leathered", "Amber beige", "بژ کهربایی", ["flooring", "outdoor", "interior"], ["#d3aa72", "#966f3e", "#efd7ae"]],
  ["jade-vein", "Jade Vein", "رگه یشمی", "Quartzite", "کوارتزیت", "green", "polished", "Deep jade", "یشمی عمیق", ["interior"], ["#42665a", "#1d352d", "#8fb0a2"]],
  ["bone-limestone", "Bone Pavilion", "پاویون استخوانی", "Limestone", "سنگ آهکی", "ivory", "honed", "Bone white", "سفید استخوانی", ["facade", "interior", "flooring"], ["#e7dfcf", "#bcae94", "#faf6ec"]],
];

export const products: Product[] = productSeeds.map((seed, index) => {
  const [slug, enName, faName, enStone, faStone, color, finish, enTone, faTone, applications, palette, featured] = seed;
  return {
    id: slug, slug, name: L(enName, faName), stone: L(enStone, faStone), color, finish,
    tone: L(enTone, faTone), applications, palette, variant: index, featured: Boolean(featured),
    description: L(
      `${enTone} ${enStone.toLowerCase()} with a ${labels.finishes[finish].en.toLowerCase()} finish for ${applications.map((a) => labels.applications[a].en.toLowerCase()).join(", ")} applications.`,
      `${faStone} ${faTone} با پرداخت ${labels.finishes[finish].fa} برای کاربردهای ${applications.map((a) => labels.applications[a].fa).join("، ")}.`,
    ),
    longDescription: L(
      `${enName} is part of the fictional Arman Stone library. Its surface character, format options, and specification profile are designed to demonstrate how architects could compare natural stone without losing the tactile quality of the material.`,
      `«${faName}» بخشی از کتابخانه ساختگی سنگ آرمان است. شخصیت سطح، قالب‌ها و مشخصات آن نشان می‌دهد معماران چگونه می‌توانند سنگ طبیعی را با حفظ کیفیت لمس‌پذیر متریال مقایسه کنند.`,
    ),
    origin: L("Fictional quarry region", "منطقه معدنی ساختگی"),
    formats: L("Slabs · tiles · cut-to-size", "اسلب · تایل · برش سفارشی"),
    thickness: L(index % 2 ? "20–50 mm" : "18–40 mm", index % 2 ? "۲۰ تا ۵۰ میلی‌متر" : "۱۸ تا ۴۰ میلی‌متر"),
    absorption: `${(0.2 + (index % 6) * 0.35).toFixed(2)}%`,
    slip: L(finish === "polished" ? "Smooth; specify carefully" : "Textured; project testing advised", finish === "polished" ? "صاف؛ با دقت مشخص شود" : "بافت‌دار؛ آزمون پروژه توصیه می‌شود"),
    maintenance: L("Seal where specified; clean with pH-neutral products.", "در صورت نیاز سیلر بزنید؛ با شوینده خنثی تمیز کنید."),
  };
});

const projectSeed = (
  slug: string, enTitle: string, faTitle: string, enLoc: string, faLoc: string, enSector: string, faSector: string,
  year: string, stoneSlugs: string[], palette: [string, string, string], variant: number,
): Project => ({
  slug, title: L(enTitle, faTitle), location: L(enLoc, faLoc), sector: L(enSector, faSector), year, stoneSlugs, palette, variant,
  summary: L(`A ${enSector.toLowerCase()} concept exploring ${stoneSlugs.length} coordinated stone surfaces.`, `کانسپتی در حوزه ${faSector} با ${stoneSlugs.length} سطح سنگی هماهنگ.`),
  challenge: L("The concept needed visual calm, durable high-contact surfaces, and a material palette that could move from exterior to interior without repetition.", "کانسپت به آرامش بصری، سطح‌های بادوام در نقاط پرتماس و پالتی نیاز داشت که از بیرون به داخل بدون تکرار حرکت کند."),
  solution: L("Large-format stone planes, restrained joints, and contrasting finishes created hierarchy while keeping maintenance and slip character visible in the specification.", "صفحه‌های بزرگ سنگی، درزهای سنجیده و پرداخت‌های متضاد سلسله‌مراتب ساختند و نگهداری و رفتار لغزشی در مشخصات روشن ماند."),
  outcome: L("A coherent concept narrative for client presentation, sample selection, and detailed specification.", "روایتی یکپارچه برای ارائه به کارفرما، انتخاب نمونه و تدوین مشخصات دقیق شکل گرفت."),
  metrics: [{ value: "1,850 m²", label: L("Concept stone area", "متراژ کانسپت سنگ") }, { value: "04", label: L("Finishes coordinated", "پرداخت هماهنگ") }, { value: "02", label: L("Languages presented", "زبان ارائه") }],
});

export const projects: Project[] = [
  projectSeed("courtyard-house", "Courtyard House", "خانه حیاط‌دار", "Isfahan concept", "کانسپت اصفهان", "Residential", "مسکونی", "2026", ["ivory-vein", "amber-travertine"], ["#e6d7bd", "#b99b6d", "#f8f1e4"], 2),
  projectSeed("gallery-of-light", "Gallery of Light", "گالری نور", "Tehran concept", "کانسپت تهران", "Cultural", "فرهنگی", "2025", ["pearl-mist", "silver-cloud"], ["#eee9df", "#b8ad9c", "#ffffff"], 3),
  projectSeed("desert-retreat", "Desert Retreat", "اقامتگاه بیابانی", "Yazd concept", "کانسپت یزد", "Hospitality", "اقامتی", "2025", ["desert-arch", "rose-dune"], ["#d7b98d", "#947047", "#f1e2c8"], 5),
  projectSeed("basalt-workplace", "Basalt Workplace", "محیط کار بازالتی", "Karaj concept", "کانسپت کرج", "Workplace", "اداری", "2024", ["basalt-grid", "graphite-line"], ["#34383d", "#14171a", "#6d747c"], 1),
  projectSeed("jade-hotel-lobby", "Jade Hotel Lobby", "لابی هتل یشمی", "Shiraz concept", "کانسپت شیراز", "Hospitality", "اقامتی", "2024", ["jade-vein", "pearl-mist"], ["#496d60", "#203a32", "#9db8ab"], 4),
  projectSeed("olive-garden-pavilion", "Olive Garden Pavilion", "پاویون باغ زیتونی", "Kashan concept", "کانسپت کاشان", "Landscape", "منظر", "2023", ["olive-strata", "bone-limestone"], ["#77806d", "#3d4638", "#c2c6b4"], 0),
];

const articleSeed = (
  slug: string, enCat: string, faCat: string, enTitle: string, faTitle: string, enExcerpt: string, faExcerpt: string,
  minutes: number, palette: [string, string, string], variant: number,
): Article => ({
  slug, category: L(enCat, faCat), title: L(enTitle, faTitle), excerpt: L(enExcerpt, faExcerpt), minutes,
  date: L("December 2026", "آذر ۱۴۰۵"), palette, variant,
  body: [
    L(enExcerpt, faExcerpt),
    L("A useful specification begins with the architectural surface: exposure, contact, cleaning, movement, and the visual role of the stone. Only then should colour and veining lead the conversation.", "مشخصات مفید از سطح معماری آغاز می‌شود: مواجهه، تماس، نظافت، حرکت و نقش بصری سنگ. پس از آن رنگ و رگه باید گفت‌وگو را هدایت کنند."),
    L("For bilingual catalogues, the same discipline applies to language. Labels, filters, technical terms, and calls to action need parallel structure so Persian RTL and English LTR feel like one product—not a translation layer.", "در کاتالوگ دوزبانه همین نظم برای زبان هم لازم است. برچسب‌ها، فیلترها، اصطلاحات فنی و دعوت به اقدام باید ساختار موازی داشته باشند تا فارسی راست‌چین و انگلیسی چپ‌چین یک محصول واحد حس شوند."),
    L("This article is illustrative portfolio content for a fictional brand. Real projects should always confirm current test data, availability, and installation guidance with the supplier.", "این مقاله محتوای نمایشی نمونه‌کار برای برندی ساختگی است. در پروژه واقعی همیشه داده آزمون، موجودی و راهنمای نصب را با تأمین‌کننده تأیید کنید."),
  ],
});

export const articles: Article[] = [
  articleSeed("choose-stone-by-application", "Specification", "مشخصات فنی", "How to choose stone by application", "چگونه سنگ را بر اساس کاربرد انتخاب کنیم؟", "A practical framework for matching density, finish, slip resistance, and maintenance to each surface.", "چارچوبی عملی برای هماهنگ‌کردن تراکم، پرداخت، مقاومت لغزشی و نگهداری با هر سطح.", 6, ["#e8dcc8", "#c9b18c", "#f7f0e3"], 0),
  articleSeed("bilingual-catalogues", "Digital design", "طراحی دیجیتال", "Designing bilingual product catalogues", "طراحی کاتالوگ محصول دوزبانه", "Why RTL/LTR mirroring, typography, and hierarchy should be planned together.", "چرا جابه‌جایی راست‌چین و چپ‌چین، تایپوگرافی و سلسله‌مراتب باید با هم طراحی شوند.", 5, ["#cfd2d1", "#8f9797", "#f4f5f3"], 3),
  articleSeed("finishes-age-gracefully", "Care", "نگهداری", "Finishes that age gracefully", "پرداخت‌هایی که زیبا پیر می‌شوند", "Honed, flamed, leathered, or polished? A guide to patina and long-term appearance.", "مات، فلیم، چرمی یا صیقلی؟ راهنمای پتینه و ظاهر بلندمدت.", 4, ["#d3aa72", "#966f3e", "#efd7ae"], 5),
  articleSeed("facade-joints-movement", "Facade", "نما", "Facade joints, movement, and visual rhythm", "درزهای نما، حرکت و ریتم بصری", "How panel size and joint logic shape both performance and elevation design.", "چگونه ابعاد پنل و منطق درز، عملکرد و طراحی نما را شکل می‌دهند.", 7, ["#d9bd93", "#a98255", "#f0dfc2"], 2),
  articleSeed("sample-approval-workflow", "Process", "فرایند", "A calmer sample-approval workflow", "گردش‌کار آرام‌تر تأیید نمونه", "Shortlist, compare, document, and approve stone samples without losing design intent.", "نمونه‌ها را کوتاه، مقایسه، مستند و تأیید کنید بدون اینکه قصد طراحی گم شود.", 5, ["#68705f", "#343b31", "#a8ad9b"], 4),
  articleSeed("stone-colour-light", "Design", "طراحی", "Stone colour under changing light", "رنگ سنگ زیر نور متغیر", "Why samples should be reviewed in daylight, warm interior light, and shadow.", "چرا نمونه باید در نور روز، نور گرم داخلی و سایه بررسی شود.", 4, ["#d8b49f", "#a97861", "#f2ddcf"], 1),
];

export const applicationGuides: Record<Application, { title: Localized; text: Localized; palette: [string, string, string]; variant: number }> = {
  facade: { title: L("Facades", "نماها"), text: L("Large planes, weather-aware finishes, and joint rhythm for elevations.", "صفحه‌های بزرگ، پرداخت آگاه به اقلیم و ریتم درز برای نما."), palette: ["#e8dcc8", "#c9b18c", "#f7f0e3"], variant: 0 },
  interior: { title: L("Interiors", "فضاهای داخلی"), text: L("Walls, reception surfaces, bathrooms, and sculptural focal points.", "دیوارها، سطح پذیرش، سرویس‌ها و نقاط کانونی مجسمه‌وار."), palette: ["#f2eee7", "#cfc8bb", "#ffffff"], variant: 3 },
  flooring: { title: L("Flooring", "کف‌سازی"), text: L("Durable formats with slip, maintenance, and tonal variation considered.", "قالب‌های بادوام با توجه به لغزش، نگهداری و تغییر تن رنگ."), palette: ["#9a6547", "#5d3826", "#d2a37e"], variant: 5 },
  outdoor: { title: L("Outdoor", "محوطه"), text: L("Paving, courtyards, garden walls, and water-adjacent surfaces.", "سنگ‌فرش، حیاط، دیوار باغ و سطح‌های کنار آب."), palette: ["#68705f", "#343b31", "#a8ad9b"], variant: 4 },
};
