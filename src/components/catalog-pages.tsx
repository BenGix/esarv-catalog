"use client";

import { useMemo, useState } from "react";
import {
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  Download,
  FileCheck2,
  Globe,
  Leaf,
  Mail,
  MapPin,
  Network,
  Phone,
  Printer,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import {
  BrandLockup,
  NetworkGlobeGraphic,
  SarvLogoMark,
  StylizedPrinterIllustration,
} from "@/components/brand-mark";
import { CLIENT_GROUPS, COMPANY_INFO } from "@/data/catalog";
import { cn } from "@/lib/utils";

type PageRenderProps = {
  pageNumber: number;
  onGoToPage: (page: number) => void;
  onOpenInquiry: (topic?: string) => void;
};

function InteriorPageFrame({
  internalPageLabel,
  children,
}: {
  internalPageLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-[#050508] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(166,220,118,0.12),transparent_42%)]" />

      <div className="relative flex items-start justify-between border-b border-white/10 px-5 pb-2 pt-3 sm:px-6">
        <div className="pointer-events-none absolute left-0 top-0 h-14 w-1 bg-leaf" />
        <div className="pointer-events-none absolute right-20 top-0 flex gap-2 opacity-80">
          <span className="h-2 w-10 -skew-x-[35deg] bg-leaf/80" />
          <span className="h-2 w-7 -skew-x-[35deg] bg-leaf/50" />
        </div>

        <div className="z-10 flex items-center gap-2">
          <span className="glass rounded-md px-2 py-0.5 text-[11px] font-semibold text-leaf">
            {internalPageLabel}
          </span>
        </div>

        <div className="z-10 text-left" dir="ltr">
          <p className="text-base font-black tracking-tight text-leaf sm:text-lg">
            ESARV<span className="text-xs font-bold text-white/70">.COM</span>
          </p>
          <p className="text-[9px] font-medium text-slate-400">
            Repairs, Sales, and Support For Printers &amp; Networks
          </p>
        </div>
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto px-5 py-3 sm:px-6 sm:py-3.5">
        {children}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 glass-soft px-5 py-2 sm:px-6">
        <div className="flex items-center gap-2">
          <SarvLogoMark className="h-6" />
          <span className="text-[11px] font-bold text-slate-200">
            {COMPANY_INFO.name}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-2.5 w-10 -skew-x-[35deg] bg-leaf" />
            <span className="h-2.5 w-8 -skew-x-[35deg] bg-leaf/60" />
          </div>
          <a
            href={`https://${COMPANY_INFO.domain}`}
            target="_blank"
            rel="noreferrer"
            dir="ltr"
            className="rounded-full bg-leaf px-3 py-0.5 text-[11px] font-bold text-navy-950 transition hover:bg-leaf-dim"
          >
            {COMPANY_INFO.domain}
          </a>
        </div>
      </div>
    </div>
  );
}

function CoverPage({ onGoToPage }: { onGoToPage: (p: number) => void }) {
  return (
    <div className="hero-bg relative flex h-full w-full flex-col justify-between overflow-hidden p-6 text-white sm:p-8">
      <div className="pointer-events-none absolute right-0 top-0 h-52 w-1 bg-leaf" />
      <NetworkGlobeGraphic className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 opacity-70" />

      <div className="relative z-10 flex items-start justify-between">
        <BrandLockup variant="white" />
        <span className="glass rounded-full px-3 py-1 text-[11px] font-medium text-leaf">
          کاتالوگ دیجیتال ۱۴۰۴
        </span>
      </div>

      <div className="relative z-10 my-auto space-y-5 text-center" dir="ltr">
        <div className="glass-strong inline-block rounded-2xl px-6 py-5 shadow-glass">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            ESARV<span className="text-xl font-bold text-leaf">.COM</span>
          </h1>
          <p className="mt-2 text-xs font-extrabold tracking-widest text-leaf sm:text-sm">
            QUALITY IS NOT AN ACT
            <br />
            IT IS A HABIT
          </p>
        </div>

        <p className="mx-auto max-w-sm text-xs leading-relaxed text-slate-200 sm:text-sm">
          Repairs, Sales, and Support For All Types of Printers, Computers, and
          Networks
          <span className="mt-1 block text-[11px] font-semibold tracking-[0.2em] text-leaf">
            INFORMATION TECHNOLOGY
          </span>
        </p>

        <div className="pt-2" dir="rtl">
          <button
            type="button"
            onClick={() => onGoToPage(2)}
            className="service-card-glass glass inline-flex items-center gap-2 rounded-xl bg-leaf/90 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-leaf"
          >
            <span>شروع ورق‌زدن کاتالوگ</span>
            <span aria-hidden="true">←</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3 text-xs text-slate-300">
        <span>تأسیس ۱۳۸۴ — تهران</span>
        <span dir="ltr" className="font-semibold tracking-wide text-leaf">
          {COMPANY_INFO.domain}
        </span>
      </div>
    </div>
  );
}

function BrandQuotePage({ onGoToPage }: { onGoToPage: (p: number) => void }) {
  return (
    <div className="hero-bg relative flex h-full w-full flex-col items-center justify-between overflow-hidden p-6 text-center text-white sm:p-8">
      <div className="mt-4 space-y-1" dir="ltr">
        <p className="text-lg font-extrabold tracking-wide text-slate-100 sm:text-2xl">
          DONT LET YOUR PRINTER KNOW
        </p>
        <p className="text-lg font-extrabold tracking-wide text-slate-100 sm:text-2xl">
          YOU ARE IN A HURRY
        </p>
      </div>

      <div className="my-2 flex flex-col items-center gap-4">
        <StylizedPrinterIllustration className="w-48 sm:w-56" />
        <p
          dir="ltr"
          className="text-2xl font-black tracking-wider text-leaf drop-shadow sm:text-3xl"
        >
          THEY SMELL FEAR
        </p>
        <button
          type="button"
          onClick={() => onGoToPage(6)}
          className="service-card-glass glass rounded-full px-4 py-1.5 text-xs font-medium text-leaf transition hover:border-leaf/50"
        >
          نگهداری پیشگیرانه یعنی خیال آسوده در لحظه حساس ←
        </button>
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <SarvLogoMark variant="white" className="h-9" />
        <p className="text-xs font-bold">{COMPANY_INFO.name}</p>
        <p dir="ltr" className="text-[11px] text-leaf/80">
          {COMPANY_INFO.domain}
        </p>
      </div>
    </div>
  );
}

function AboutPage() {
  const [expanded, setExpanded] = useState(false);
  const facts = [
    { label: "نام شرکت", value: "سرو سبز چاپگر" },
    { label: "نوع شرکت", value: "مسئولیت محدود" },
    { label: "سال تأسیس", value: "۱۳۸۴" },
    { label: "شماره ثبت", value: "۲۵۰۱۶۱" },
    { label: "شناسه ملی", value: "۱۰۱۰۲۹۰۶۵۱۰" },
    { label: "مدیرعامل", value: "شهاب مصلائی" },
  ];

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۱ | درباره شرکت">
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2">
            <h2 className="text-lg font-black text-leaf">درباره شرکت</h2>
            <div className="glass divide-y divide-white/10 rounded-xl px-3 py-1 text-xs">
              {facts.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-1.5"
                >
                  <span className="text-slate-400">{item.label}:</span>
                  <span className="font-bold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="service-card-glass glass relative flex flex-col justify-between overflow-hidden rounded-2xl p-3.5 text-right text-white"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-leaf/15 px-2 py-0.5 text-[10px] font-semibold text-leaf">
                مرکز تخصصی ماشین‌های اداری
              </span>
              <Printer className="h-4 w-4 text-leaf" />
            </div>
            <div className="my-2 space-y-0.5">
              <p className="text-2xl font-black text-leaf">+۲۰ سال</p>
              <p className="text-[11px] leading-5 text-slate-200">
                تجربه تخصصی در تعمیر، فروش و پشتیبانی چاپگرهای سازمانی در سراسر
                ایران
              </p>
            </div>
            <div className="flex flex-wrap gap-1 text-[10px]">
              <span className="rounded-md bg-white/10 px-2 py-0.5">
                سازمان‌های دولتی
              </span>
              <span className="rounded-md bg-white/10 px-2 py-0.5">
                شرکت‌های خصوصی
              </span>
              <span className="rounded-md bg-white/10 px-2 py-0.5">
                مراکز آموزشی
              </span>
            </div>
            <span className="mt-2 text-[10px] text-leaf">
              {expanded ? "بستن جزئیات ▲" : "مشاهده جزئیات بیشتر ▼"}
            </span>
          </button>
        </div>

        {expanded && (
          <div className="glass space-y-1.5 rounded-xl p-3 text-[11px] leading-[1.7] text-slate-200 sm:text-xs sm:leading-6">
            <p>
              شرکت <strong className="text-leaf">سرو سبز چاپگر</strong> از سال{" "}
              <strong>۱۳۸۴</strong> فعالیت خود را در حوزهٔ ماشین‌های اداری، انواع
              چاپگرها و فناوری‌های مرتبط آغاز کرده است. با بیش از دو دهه سابقهٔ
              تخصصی در زمینه تعمیر، فروش و نگهداری چاپگرها و تجهیزات مرتبط، این
              شرکت توانسته است جایگاه خود را به عنوان یکی از مراکز معتبر خدمات
              ماشین‌های اداری و چاپ در ایران تثبیت کند.
            </p>
            <p>
              ما با تکیه بر تخصص فنی، نیروی انسانی کارآمد و مشتری‌مداری،
              توانسته‌ایم طیف وسیعی از سازمان‌های دولتی، خصوصی و آموزشی را تحت
              پوشش خدمات خود قرار دهیم.
            </p>
          </div>
        )}
      </div>
    </InteriorPageFrame>
  );
}

function MissionVisionPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const missions = [
    {
      title: "خدمات سریع و تخصصی",
      text: "ارائهٔ خدمات سریع، تخصصی و مقرون‌به‌صرفه در حوزهٔ ماشین‌های اداری و شبکه",
    },
    {
      title: "تجهیزات اورجینال",
      text: "تأمین تجهیزات اورجینال و استاندارد از برندهای معتبر جهانی",
    },
    {
      title: "نگهداری پیشگیرانه",
      text: "افزایش بهره‌وری سازمان‌ها از طریق نگهداری پیشگیرانه و کاهش هزینه‌ها",
    },
    {
      title: "اتوماسیون اداری",
      text: "ارائه راهکارهای جامع در مدیریت چاپ و اتوماسیون اداری",
    },
  ];

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۲ | مأموریت و چشم‌انداز">
      <div className="space-y-3">
        <div className="glass flex items-center justify-between gap-3 rounded-2xl p-3">
          <div className="space-y-0.5">
            <p className="text-[10px] font-semibold tracking-wider text-leaf">
              VISION &amp; MISSION
            </p>
            <h2 className="text-base font-black sm:text-lg">
              قطب‌نمای کیفیت و توسعه تا ۱۴۰۸
            </h2>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-leaf/30 bg-leaf/15">
            <Compass className="h-6 w-6 text-leaf" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-leaf">
            <span className="h-2 w-2 rounded-full bg-leaf" />
            مأموریت ما
          </h3>
          <div className="space-y-1.5">
            {missions.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className={cn(
                    "service-card-glass glass w-full rounded-xl p-2.5 text-right transition",
                    open && "border-leaf/50 bg-leaf/10"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs font-bold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-leaf" />
                      {item.title}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-slate-400 transition",
                        open && "rotate-180 text-leaf"
                      )}
                    />
                  </div>
                  {open && (
                    <p className="mt-2 text-[11px] leading-5 text-slate-300 sm:text-xs">
                      {item.text}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-strong rounded-2xl border-leaf/30 p-3">
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-leaf" />
            <h3 className="text-sm font-extrabold text-leaf">
              چشم‌انداز تا سال ۱۴۰۸
            </h3>
          </div>
          <p className="text-[11px] leading-6 text-slate-200 sm:text-xs">
            تبدیل‌شدن به مرجع تخصصی تعمیر و فروش چاپگر در ایران و حضور فعال در
            بازار منطقه‌ای تا سال <strong className="text-leaf">۱۴۰۸</strong> از
            طریق توسعهٔ خدمات پس از فروش و آموزش نیروهای متخصص.
          </p>
        </div>
      </div>
    </InteriorPageFrame>
  );
}

const BRAND_BLURBS: Record<string, string> = {
  HP: "چاپگرهای لیزری و جوهرافشان سازمانی با پشتیبانی کامل قطعات",
  Canon: "راهکارهای کپی و چاپ حرفه‌ای برای دفاتر و مراکز آموزشی",
  Lexmark: "چاپ سازمانی با تمرکز بر امنیت و مدیریت هزینه",
  Sharp: "دستگاه‌های چندکاره و کپی با خدمات پس از فروش رسمی",
  Toshiba: "ماشین‌های اداری سنگین‌کار برای تیراژ بالا",
};

function ResourcesPage() {
  const [activeBrand, setActiveBrand] = useState<string | null>("HP");
  const equipment = [
    {
      icon: Wrench,
      title: "کارگاه تخصصی تعمیر چاپگر",
      desc: "مجهز به ابزارهای پیشرفته سرویس و کالیبراسیون",
    },
    {
      icon: Cpu,
      title: "تجهیزات تست و عیب‌یابی الکترونیکی",
      desc: "بررسی دقیق بردها، فیوزینگ و سنسورها پیش از تحویل",
    },
    {
      icon: Truck,
      title: "ناوگان پشتیبانی در محل",
      desc: "اعزام سریع کارشناس جهت ارائه خدمات بدون جابه‌جایی دستگاه",
    },
  ];
  const brands = Object.keys(BRAND_BLURBS);

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۳ | تجهیزات و منابع انسانی">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-leaf">
              تجهیزات و منابع انسانی
            </h2>
            <p className="text-xs text-slate-400">
              زیرساخت کارگاهی و سرمایه انسانی متخصص
            </p>
          </div>
          <Users className="h-7 w-7 text-leaf" />
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-200">برندهای تحت پوشش</h3>
          <div className="flex flex-wrap gap-1.5" dir="ltr">
            {brands.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setActiveBrand(activeBrand === b ? null : b)}
                className={cn(
                  "brand-chip-glass glass rounded-md px-2.5 py-1 text-[10px] font-bold text-white",
                  activeBrand === b && "is-active"
                )}
              >
                {b}
              </button>
            ))}
          </div>
          {activeBrand && (
            <p className="glass rounded-lg px-3 py-2 text-[11px] leading-5 text-slate-200">
              <span className="font-bold text-leaf">{activeBrand}: </span>
              {BRAND_BLURBS[activeBrand]}
            </p>
          )}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          {equipment.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="service-card-glass glass rounded-xl p-3"
              >
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-leaf/15 text-leaf">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="text-xs font-bold text-white">{item.title}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-300">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="glass space-y-2 rounded-2xl p-3">
          <h3 className="text-sm font-extrabold text-leaf">منابع انسانی</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-xs leading-6 text-slate-200">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-leaf" />
              <span>
                تیم متخصص شامل کارشناسان فنی، مهندسان شبکه و کارشناسان پشتیبانی
                آموزش‌دیده در زمینه برندهای معتبر جهانی
              </span>
            </li>
            <li className="flex items-start gap-2 text-xs leading-6 text-slate-200">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-leaf" />
              <span>تیم پشتیبانی مشتریان فعال در تهران و سایر استان‌ها</span>
            </li>
          </ul>
        </div>
      </div>
    </InteriorPageFrame>
  );
}

function ServicesCorePage({
  onOpenInquiry,
}: {
  onOpenInquiry: (topic?: string) => void;
}) {
  const [tab, setTab] = useState<"sales" | "repair">("sales");

  const salesItems = [
    "فروش انواع چاپگر، اسکنر و پلاتر (لیزری، حرارتی و سوزنی)",
    "فروش دستگاه‌های کپی و ارائه خدمات پس از فروش Sharp و Toshiba",
    "تأمین مواد مصرفی کارتریج، تونر و قطعات یدکی اصلی برندهای HP، Canon، Lexmark، Sharp، Toshiba",
  ];
  const repairItems = [
    "تعمیر تخصصی چاپگرهای لیزری، سوزنی و حرارتی",
    "عیب‌یابی نرم‌افزاری و سخت‌افزاری",
    "ارائه خدمات در محل و بازدید دوره‌ای منظم بدون نیاز به قرارداد جداگانه",
    "عقد قراردادهای نگهداری و پشتیبانی سالیانه",
  ];

  const items = tab === "sales" ? salesItems : repairItems;

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۴ | خدمات و توانمندی‌ها">
      <div className="space-y-3">
        <h2 className="text-lg font-black text-leaf">
          خدمات و توانمندی‌های شرکت
        </h2>

        <div className="glass flex rounded-xl p-1">
          <button
            type="button"
            onClick={() => setTab("sales")}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition",
              tab === "sales"
                ? "bg-leaf text-navy-950 shadow-leaf"
                : "text-slate-300 hover:text-white"
            )}
          >
            <Printer className="h-3.5 w-3.5" />
            فروش و تأمین
          </button>
          <button
            type="button"
            onClick={() => setTab("repair")}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition",
              tab === "repair"
                ? "bg-leaf text-navy-950 shadow-leaf"
                : "text-slate-300 hover:text-white"
            )}
          >
            <Wrench className="h-3.5 w-3.5" />
            تعمیر و نگهداری
          </button>
        </div>

        <div className="glass service-card-glass rounded-2xl p-3">
          <ul className="space-y-2 text-[11px] leading-5 text-slate-200">
            {items.map((text) => (
              <li key={text} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                {text}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() =>
              onOpenInquiry(
                tab === "sales"
                  ? "فروش تجهیزات و قرارداد نگهداری"
                  : "قرارداد نگهداری و سرویس سالیانه"
              )
            }
            className="mt-3 w-full rounded-lg bg-leaf py-2 text-[11px] font-bold text-navy-950 transition hover:bg-leaf-dim"
          >
            استعلام این خدمت
          </button>
        </div>

        <div className="glass flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5">
          <p className="text-[11px] font-medium text-slate-200 sm:text-xs">
            نیاز به تأمین تجهیزات یا قرارداد نگهداری سازمانی دارید؟
          </p>
          <button
            type="button"
            onClick={() => onOpenInquiry("فروش تجهیزات و قرارداد نگهداری")}
            className="rounded-lg bg-leaf px-3 py-1 text-[11px] font-bold text-navy-950 transition hover:bg-leaf-dim"
          >
            استعلام و مشاوره
          </button>
        </div>
      </div>
    </InteriorPageFrame>
  );
}

function ServicesItCppPage({
  onOpenInquiry,
}: {
  onOpenInquiry: (topic?: string) => void;
}) {
  const [activeCard, setActiveCard] = useState<"net" | "eco" | "cpp">("cpp");

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۵ | شبکه، محیط‌زیست و Cost Per Page">
      <div className="space-y-3">
        <h2 className="text-lg font-black text-leaf">
          خدمات شبکه، زیست‌محیطی و قراردادهای خاص
        </h2>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveCard("net")}
            className={cn(
              "service-card-glass glass rounded-xl p-3 text-right",
              activeCard === "net" && "border-leaf/50 bg-leaf/10"
            )}
          >
            <h3 className="mb-1.5 flex items-center gap-2 text-xs font-extrabold text-white sm:text-sm">
              <Network className="h-4 w-4 text-leaf" />
              راهکارهای شبکه و فناوری اطلاعات
            </h3>
            {activeCard === "net" && (
              <ul className="space-y-1 text-[11px] leading-5 text-slate-300">
                <li>• طراحی و اجرای شبکه‌های کابلی و فیبر نوری</li>
                <li>• نصب و راه‌اندازی سیستم‌های چاپ مرکزی و تحت شبکه</li>
                <li>• پشتیبانی فنی و نرم‌افزاری برای چاپگرهای سازمانی</li>
              </ul>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveCard("eco")}
            className={cn(
              "service-card-glass glass rounded-xl p-3 text-right",
              activeCard === "eco" && "border-leaf/50 bg-leaf/10"
            )}
          >
            <h3 className="mb-1.5 flex items-center gap-2 text-xs font-extrabold text-white sm:text-sm">
              <Leaf className="h-4 w-4 text-leaf" />
              خدمات زیست‌محیطی و آموزشی
            </h3>
            {activeCard === "eco" && (
              <ul className="space-y-1 text-[11px] leading-5 text-slate-300">
                <li>• بازیافت کارتریج‌های مصرف‌شده و کاهش ضایعات</li>
                <li>• آموزش کاربران جهت استفادهٔ بهینه از چاپگرها</li>
                <li>• مشاوره برای بهینه‌سازی مصرف کاغذ و انرژی</li>
              </ul>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setActiveCard("cpp")}
          className={cn(
            "service-card-glass glass-strong w-full rounded-2xl border-leaf/40 p-3.5 text-right",
            activeCard === "cpp" && "bg-leaf/10"
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="rounded-full bg-leaf px-2.5 py-0.5 text-[10px] font-bold text-navy-950">
                قراردادهای خاص سازمانی
              </span>
              <h3 className="mt-1 text-sm font-black text-white sm:text-base">
                قرارداد Cost Per Page (هزینه به‌ازای هر برگ چاپ)
              </h3>
            </div>
            <span
              role="link"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                onOpenInquiry("پیشنهاد قرارداد Cost Per Page");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.stopPropagation();
                  onOpenInquiry("پیشنهاد قرارداد Cost Per Page");
                }
              }}
              className="rounded-lg bg-leaf px-3 py-1.5 text-[11px] font-bold text-navy-950 transition hover:bg-leaf-dim"
            >
              درخواست محاسبه تعرفه
            </span>
          </div>
          {activeCard === "cpp" && (
            <p className="mt-1.5 text-[11px] leading-6 text-slate-200 sm:text-xs">
              محاسبه هزینه بر اساس <strong className="text-leaf">تعداد چاپ واقعی</strong>{" "}
              با نرخ ثابت؛ شامل تأمین مواد مصرفی (تونر و کارتریج) و کلیه تعمیرات
              و سرویس‌های نگهداری بدون هزینه‌های پیش‌بینی‌نشده.
            </p>
          )}
        </button>
      </div>
    </InteriorPageFrame>
  );
}

function WarrantyPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const warrantyFeatures = [
    {
      title: "تست پیش از ترخیص",
      detail: "تست و بررسی کامل دستگاه پیش از ترخیص",
    },
    {
      title: "قطعات اصلی",
      detail: "استفاده از قطعات اصلی و درجه‌یک",
    },
    {
      title: "بیمه‌نامه معتبر",
      detail: "ارائه بیمه‌نامه معتبر برای تعمیرات",
    },
    {
      title: "دستگاه جایگزین",
      detail: "امکان دریافت دستگاه جایگزین در زمان سرویس",
    },
    {
      title: "پیگیری رضایت",
      detail: "پیگیری رضایت مشتری پس از اتمام خدمات",
    },
  ];

  const licenses = [
    "عضو رسمی اتحادیه فناوران رایانه تهران",
    "دارنده گواهینامه رسمی خدمات پس از فروش از برندهای معتبر داخلی",
    "دارای کد اقتصادی و مفاصاحساب مالیاتی معتبر",
  ];

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۶ | گارانتی و مجوزها">
      <div className="space-y-3">
        <div className="glass flex items-start justify-between gap-3 rounded-2xl p-3.5">
          <div className="space-y-0.5">
            <h2 className="text-base font-black text-white sm:text-lg">
              گارانتی سرو سبز | ضمانت کیفیت و اطمینان
            </h2>
            <p className="text-[11px] leading-5 text-slate-300">
              مطابق با استانداردهای اتحادیه فناوران رایانه تهران و دستورالعمل
              شرکت‌های سازنده جهانی
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-leaf/50 bg-leaf/15">
            <ShieldCheck className="h-5 w-5 text-leaf" />
          </div>
        </div>

        <div className="space-y-1.5">
          {warrantyFeatures.map((feat, idx) => {
            const open = openIdx === idx;
            return (
              <button
                key={feat.title}
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                className={cn(
                  "glass flex w-full items-start gap-2 rounded-xl px-2.5 py-2 text-right transition",
                  open && "border-leaf/40 bg-leaf/10"
                )}
              >
                <RefreshCw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf" />
                <span className="flex-1">
                  <span className="block text-[11px] font-bold text-white">
                    {feat.title}
                  </span>
                  {open && (
                    <span className="mt-0.5 block text-[11px] text-slate-300">
                      {feat.detail}
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={cn(
                    "mt-0.5 h-3.5 w-3.5 text-slate-400 transition",
                    open && "rotate-180 text-leaf"
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="glass rounded-xl p-3">
          <h3 className="mb-1.5 flex items-center gap-2 text-xs font-extrabold text-white sm:text-sm">
            <Award className="h-4 w-4 text-leaf" />
            گواهینامه‌ها و مجوزهای رسمی
          </h3>
          <ul className="space-y-1 text-[11px] leading-5 text-slate-300">
            {licenses.map((lic, i) => (
              <li key={i} className="flex items-center gap-2">
                <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-leaf" />
                <span>{lic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </InteriorPageFrame>
  );
}

function ClientsPage() {
  const [selectedSector, setSelectedSector] = useState<string>("همه");
  const [highlight, setHighlight] = useState<string | null>(null);

  const sectors = ["همه", ...CLIENT_GROUPS.map((g) => g.sector)];
  const visibleGroups =
    selectedSector === "همه"
      ? CLIENT_GROUPS
      : CLIENT_GROUPS.filter((g) => g.sector === selectedSector);

  const visibleCount = useMemo(
    () => visibleGroups.reduce((sum, g) => sum + g.items.length, 0),
    [visibleGroups]
  );

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۷ | مشتریان و شرکای سازمانی">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-black text-leaf sm:text-lg">
            مجموعه‌هایی که افتخار همکاری با آن‌ها را داشته‌ایم...
          </h2>
          <span className="glass rounded-full px-2.5 py-0.5 text-[11px] font-bold text-leaf">
            {visibleCount.toLocaleString("fa-IR")} سازمان در این نما
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {sectors.map((sector) => (
            <button
              key={sector}
              type="button"
              onClick={() => {
                setSelectedSector(sector);
                setHighlight(null);
              }}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition",
                selectedSector === sector
                  ? "bg-leaf text-navy-950 shadow-leaf"
                  : "glass text-slate-300 hover:border-leaf/40 hover:text-white"
              )}
            >
              {sector === "همه" ? "همه بخش‌ها" : sector.split("،")[0]}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visibleGroups.map((group) => (
            <div key={group.sector} className="space-y-1.5">
              <p className="text-[11px] font-bold text-slate-400">
                {group.sector}
              </p>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {group.items.map((client) => {
                  const active = highlight === client.name;
                  return (
                    <button
                      key={client.name}
                      type="button"
                      onClick={() =>
                        setHighlight(active ? null : client.name)
                      }
                      className={cn(
                        "service-card-glass glass flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-right",
                        active && "border-leaf/50 bg-leaf/15"
                      )}
                    >
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-leaf" />
                      <span className="truncate text-[11px] font-semibold text-slate-100">
                        {client.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {highlight && (
          <p className="glass rounded-lg px-3 py-2 text-[11px] text-slate-200">
            شریک سازمانی انتخاب‌شده:{" "}
            <strong className="text-leaf">{highlight}</strong>
          </p>
        )}
      </div>
    </InteriorPageFrame>
  );
}

function WhyEsarvPage({
  onOpenInquiry,
}: {
  onOpenInquiry: (topic?: string) => void;
}) {
  const [active, setActive] = useState(0);
  const reasons = [
    {
      title: "بیش از ۲۰ سال تجربه تخصصی",
      detail: "سابقه مستمر در فروش، تعمیر و نگهداری چاپگرهای سازمانی",
    },
    {
      title: "پوشش سازمان‌های کوچک تا هلدینگ‌های بزرگ",
      detail: "مدل‌های همکاری انعطاف‌پذیر متناسب با مقیاس سازمان شما",
    },
    {
      title: "تیم فنی و شبکه آموزش‌دیده",
      detail: "کارشناسان آموزش‌دیده روی برندهای اصلی بازار",
    },
    {
      title: "پاسخ‌گویی سریع و شفاف",
      detail: "گزارش‌دهی واضح هزینه، زمان و وضعیت سرویس",
    },
    {
      title: "یک نقطه تماس برای کل فرایند چاپ",
      detail: "تأمین، نگهداری، شبکه و مواد مصرفی در یک قرارداد",
    },
  ];

  return (
    <InteriorPageFrame internalPageLabel="صفحه ۸ | قول شفاف و مزایا">
      <div className="space-y-3">
        <div className="glass-strong rounded-2xl border-leaf/30 p-4 shadow-glass">
          <p className="text-[11px] font-bold text-leaf">قول ما ساده و شفاف است:</p>
          <p className="mt-1 text-sm font-black leading-relaxed text-white sm:text-base">
            «در مراجعه بعدی، فراموش می‌کنید دفعه قبل چقدر هزینه کرده‌اید.»
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-black text-leaf sm:text-base">
            چرا سازمان‌ها سرو سبز چاپگر را انتخاب می‌کنند؟
          </h2>
          <div className="grid gap-1.5">
            {reasons.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActive(idx)}
                className={cn(
                  "service-card-glass glass flex items-start gap-2.5 rounded-xl px-3 py-2 text-right",
                  active === idx && "border-leaf/50 bg-leaf/10"
                )}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf text-[11px] font-black text-navy-950">
                  {(idx + 1).toLocaleString("fa-IR")}
                </span>
                <span>
                  <span className="block text-xs font-semibold text-white">
                    {item.title}
                  </span>
                  {active === idx && (
                    <span className="mt-0.5 block text-[11px] text-slate-300">
                      {item.detail}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="glass flex items-center justify-between rounded-xl px-3.5 py-2.5">
          <span className="text-xs font-semibold text-slate-200">
            آماده شروع همکاری سازمانی هستید؟
          </span>
          <button
            type="button"
            onClick={() => onOpenInquiry("شروع همکاری سازمانی")}
            className="rounded-lg bg-leaf px-3 py-1 text-[11px] font-bold text-navy-950 transition hover:bg-leaf-dim"
          >
            درخواست جلسه / مشاوره
          </button>
        </div>
      </div>
    </InteriorPageFrame>
  );
}

function KeepCalmPage({ onGoToPage }: { onGoToPage: (p: number) => void }) {
  return (
    <div className="hero-bg relative flex h-full w-full flex-col items-center justify-between overflow-hidden p-6 text-center text-white sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(166,220,118,0.18),transparent_55%)]" />
      <div className="relative z-10 mt-2">
        <SarvLogoMark variant="white" className="h-12" />
      </div>

      <div
        dir="ltr"
        className="relative z-10 my-auto flex flex-col items-center gap-2 font-black tracking-tight drop-shadow-md"
      >
        <span className="text-4xl sm:text-5xl">KEEP</span>
        <span className="text-4xl sm:text-5xl">CALM</span>
        <span className="my-1 text-xl font-extrabold tracking-widest text-leaf">
          WE
        </span>
        <span className="text-5xl text-leaf sm:text-6xl">FIX</span>
        <span className="text-4xl sm:text-5xl">PRINTERS</span>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => onGoToPage(12)}
          className="service-card-glass glass rounded-full px-4 py-1.5 text-xs font-bold text-leaf"
        >
          مشاهده اطلاعات تماس ←
        </button>
        <p dir="ltr" className="text-xs font-medium text-slate-300">
          {COMPANY_INFO.domain}
        </p>
      </div>
    </div>
  );
}

function ContactBackCoverPage({
  onOpenInquiry,
}: {
  onOpenInquiry: (topic?: string) => void;
}) {
  const [pdfExporting, setPdfExporting] = useState(false);

  async function handleDownloadScrollPdf() {
    if (pdfExporting) return;
    setPdfExporting(true);
    try {
      const { exportScrollCatalogPdf } = await import(
        "@/lib/export-catalog-pdf"
      );
      await exportScrollCatalogPdf();
    } catch (err) {
      console.error(err);
      window.alert("ساخت PDF با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
    } finally {
      setPdfExporting(false);
    }
  }

  return (
    <div className="hero-bg relative flex h-full w-full flex-col justify-between overflow-hidden p-6 text-white sm:p-8">
      <div className="pointer-events-none absolute right-0 top-0 h-28 w-1 bg-leaf" />
      <div className="pointer-events-none absolute left-0 top-0 h-32 w-1 bg-leaf/70" />
      <NetworkGlobeGraphic className="absolute -left-12 -top-10 h-64 w-64 opacity-45" />

      <div className="relative z-10 flex items-start justify-between">
        <div dir="ltr">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            ESARV<span className="text-base font-bold text-leaf">.COM</span>
          </h2>
          <p className="mt-1 text-xs font-bold text-leaf">
            QUALITY IS NOT AN ACT — IT IS A HABIT
          </p>
        </div>
        <BrandLockup variant="white" compact />
      </div>

      <div className="glass-strong relative z-10 my-auto space-y-3 rounded-2xl p-5 shadow-glass">
        <h3 className="text-base font-black text-leaf">
          ارتباط با گروه سرو سبز چاپگر
        </h3>

        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
            <p className="leading-6 text-slate-200">{COMPANY_INFO.address}</p>
          </div>

          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="flex items-center gap-2.5 transition hover:text-leaf"
          >
            <Phone className="h-4 w-4 shrink-0 text-leaf" />
            <span>
              شماره تماس:{" "}
              <strong dir="ltr" className="font-bold">
                {COMPANY_INFO.phoneDisplay}
              </strong>
            </span>
          </a>

          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="flex items-center gap-2.5 transition hover:text-leaf"
          >
            <Mail className="h-4 w-4 shrink-0 text-leaf" />
            <span dir="ltr">{COMPANY_INFO.email}</span>
          </a>

          <a
            href={`https://${COMPANY_INFO.domain}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 transition hover:text-leaf"
          >
            <Globe className="h-4 w-4 shrink-0 text-leaf" />
            <span dir="ltr">{COMPANY_INFO.domain}</span>
          </a>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={() => onOpenInquiry("درخواست مشاوره و استعلام قیمت")}
            className="service-card-glass flex-1 rounded-xl bg-leaf px-4 py-2 text-xs font-bold text-navy-950 shadow-leaf"
          >
            درخواست مشاوره و پیش‌فاکتور
          </button>
          <button
            type="button"
            onClick={handleDownloadScrollPdf}
            disabled={pdfExporting}
            className="glass inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition hover:border-leaf/40 disabled:cursor-wait disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            {pdfExporting ? "در حال ساخت…" : "دانلود PDF"}
          </button>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400">
        <span>پشت جلد کاتالوگ</span>
        <span>فروش، تعمیر و پشتیبانی تخصصی چاپگر</span>
      </div>
    </div>
  );
}

export function CatalogPageRenderer({
  pageNumber,
  onGoToPage,
  onOpenInquiry,
}: PageRenderProps) {
  switch (pageNumber) {
    case 1:
      return <CoverPage onGoToPage={onGoToPage} />;
    case 2:
      return <BrandQuotePage onGoToPage={onGoToPage} />;
    case 3:
      return <AboutPage />;
    case 4:
      return <MissionVisionPage />;
    case 5:
      return <ResourcesPage />;
    case 6:
      return <ServicesCorePage onOpenInquiry={onOpenInquiry} />;
    case 7:
      return <ServicesItCppPage onOpenInquiry={onOpenInquiry} />;
    case 8:
      return <WarrantyPage />;
    case 9:
      return <ClientsPage />;
    case 10:
      return <WhyEsarvPage onOpenInquiry={onOpenInquiry} />;
    case 11:
      return <KeepCalmPage onGoToPage={onGoToPage} />;
    case 12:
    default:
      return <ContactBackCoverPage onOpenInquiry={onOpenInquiry} />;
  }
}
